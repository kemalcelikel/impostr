import { useCallback, useEffect, useRef, useState } from "react";
import { ApiError, apiRequest } from "./api";
import { sampleBoards } from "./canvasSeeds";
import type { CanvasState, CanvasUpdate } from "./canvasState";

export type CanvasLayout = {
  board_key: string;
  schema_version: 1;
  version: number;
  positions: Record<string, { x: number; y: number }>;
  viewport: { x: number; y: number; zoom: number };
};

function parseLayout(value: CanvasLayout, key: string): CanvasLayout {
  if (
    value.board_key !== key ||
    value.schema_version !== 1 ||
    !Number.isSafeInteger(value.version) ||
    value.version < 0 ||
    !value.positions ||
    !value.viewport ||
    ![value.viewport.x, value.viewport.y, value.viewport.zoom].every(Number.isFinite) ||
    value.viewport.zoom <= 0 ||
    !Object.values(value.positions).every(
      (point) => Number.isFinite(point.x) && Number.isFinite(point.y),
    )
  )
    throw new Error("The saved layout response was incomplete.");
  return value;
}

// Independent coordinate CAS. Initial graph projection/measurement/selection never
// writes a layout. Interactions wait for hydration; retained dirty layouts continue
// to use their original version rather than silently adopting a newer saved head.
export function useCanvasLayouts(
  projectId: string | undefined,
  csrfToken: string | undefined,
  state: CanvasState,
  onChange: (update: CanvasUpdate) => void,
  onSessionExpired?: () => void,
) {
  const stateRef = useRef(state);
  const changeRef = useRef(onChange);
  const expiryRef = useRef(onSessionExpired);
  const versions = useRef<Record<string, number>>(
    Object.fromEntries(
      Object.entries(state.boards)
        .filter(([, board]) => board.layoutDirty && board.layoutVersion !== undefined)
        .map(([key, board]) => [key, board.layoutVersion!]),
    ),
  );
  const movements = useRef<Record<string, number>>({});
  const dirty = useRef(
    new Set(
      Object.entries(state.boards)
        .filter(([, board]) => board.layoutDirty)
        .map(([key]) => key),
    ),
  );
  const busy = useRef(new Set<string>());
  const interacting = useRef(new Set<string>());
  const failed = useRef(
    new Set(
      Object.entries(state.boards)
        .filter(([, board]) => board.layoutError)
        .map(([key]) => key),
    ),
  );
  const alive = useRef(false);
  const hydrated = useRef(new Set(projectId ? [] : sampleBoards.map((board) => board.id)));
  const [hydratedBoards, setHydratedBoards] = useState<Record<string, boolean>>({});
  const [serial, setSerial] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>(() =>
    Object.fromEntries(
      Object.entries(state.boards)
        .filter(([, board]) => board.layoutError)
        .map(([key, board]) => [key, board.layoutError!]),
    ),
  );
  useEffect(() => {
    stateRef.current = state;
    changeRef.current = onChange;
    expiryRef.current = onSessionExpired;
  });
  const path = (key: string) =>
    `/api/projects/${encodeURIComponent(projectId ?? "")}/canvas/layouts/${key}`;
  function reportError(key: string, message: string): void {
    failed.current.add(key);
    setErrors((current) => ({ ...current, [key]: message }));
    changeRef.current((current) => ({
      ...current,
      boards: { ...current.boards, [key]: { ...current.boards[key], layoutError: message } },
    }));
  }

  useEffect(() => {
    if (!projectId) return;
    alive.current = true;
    const controller = new AbortController();
    for (const { id } of sampleBoards) {
      const movementAtStart = movements.current[id] ?? 0;
      void apiRequest<CanvasLayout>(path(id), { signal: controller.signal })
        .then((payload) => {
          if (controller.signal.aborted) return;
          const layout = parseLayout(payload, id);
          const retainedVersion = versions.current[id];
          if (
            dirty.current.has(id) &&
            retainedVersion !== undefined &&
            retainedVersion !== layout.version
          ) {
            hydrated.current.add(id);
            setHydratedBoards((current) => ({ ...current, [id]: true }));
            reportError(
              id,
              "Another tab changed this layout. Local positions are retained. Retry explicitly reapplies your layout to the latest version.",
            );
            return;
          }
          versions.current[id] = layout.version;
          if (!dirty.current.has(id) && (movements.current[id] ?? 0) === movementAtStart) {
            changeRef.current((current) => ({
              ...current,
              boards: {
                ...current.boards,
                [id]: {
                  ...current.boards[id],
                  layoutVersion: layout.version,
                  positions: layout.positions,
                  nodes: current.boards[id].nodes.map((node) => ({
                    ...node,
                    position: layout.positions[node.id] ?? node.position,
                  })),
                  viewport: layout.version > 0 ? layout.viewport : current.boards[id].viewport,
                },
              },
            }));
          } else {
            changeRef.current((current) => ({
              ...current,
              boards: {
                ...current.boards,
                [id]: { ...current.boards[id], layoutVersion: layout.version },
              },
            }));
          }
          hydrated.current.add(id);
          setHydratedBoards((current) => ({ ...current, [id]: true }));
          if (dirty.current.has(id)) setSerial((value) => value + 1);
        })
        .catch((failure: unknown) => {
          if (controller.signal.aborted) return;
          if (failure instanceof ApiError && failure.status === 401) expiryRef.current?.();
          reportError(id, "Layout could not load. Local movement is retained.");
        });
    }
    return () => {
      alive.current = false;
      controller.abort();
    };
    // This owner is keyed by project; callbacks/state must not restart loading.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectId]);

  async function save(key: string): Promise<void> {
    if (
      !projectId ||
      !csrfToken ||
      !hydrated.current.has(key) ||
      busy.current.has(key) ||
      interacting.current.has(key) ||
      versions.current[key] === undefined
    )
      return;
    const board = stateRef.current.boards[key];
    const movement = movements.current[key] ?? 0;
    busy.current.add(key);
    try {
      const saved = parseLayout(
        await apiRequest<CanvasLayout>(path(key), {
          method: "PUT",
          csrfToken,
          body: {
            schema_version: 1,
            expected_version: versions.current[key],
            positions: Object.fromEntries(board.nodes.map((node) => [node.id, node.position])),
            viewport: board.viewport,
          },
        }),
        key,
      );
      if (!alive.current) return;
      versions.current[key] = saved.version;
      setErrors((current) => {
        const next = { ...current };
        delete next[key];
        return next;
      });
      failed.current.delete(key);
      const unchanged = (movements.current[key] ?? 0) === movement;
      changeRef.current((current) => ({
        ...current,
        boards: {
          ...current.boards,
          [key]: {
            ...current.boards[key],
            layoutVersion: saved.version,
            layoutDirty: !unchanged,
            layoutError: undefined,
          },
        },
      }));
      if (unchanged) dirty.current.delete(key);
      else setSerial((value) => value + 1);
    } catch (failure) {
      if (!alive.current) return;
      if (failure instanceof ApiError && failure.status === 401) expiryRef.current?.();
      reportError(
        key,
        failure instanceof ApiError && failure.status === 409
          ? "Another tab changed this layout. Local positions are retained. Retry explicitly reapplies your layout to the latest version."
          : "Layout was not saved. Tasks remain saved; local positions are retained.",
      );
    } finally {
      busy.current.delete(key);
    }
  }

  useEffect(() => {
    if (!serial) return;
    const timer = window.setTimeout(() => {
      for (const key of dirty.current) if (!failed.current.has(key)) void save(key);
    }, 450);
    return () => window.clearTimeout(timer);
    // Completed interactions drive writes, never frames or measurements.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [serial]);

  const movement = useCallback((key: string, complete = true): void => {
    // Never mutate/save an unknown saved layout. The canvas disables position and
    // viewport interactions until the first successful GET (including retry).
    if (!hydrated.current.has(key)) return;
    movements.current[key] = (movements.current[key] ?? 0) + 1;
    dirty.current.add(key);
    changeRef.current((current) => ({
      ...current,
      boards: { ...current.boards, [key]: { ...current.boards[key], layoutDirty: true } },
    }));
    if (complete) {
      interacting.current.delete(key);
      setSerial((value) => value + 1);
    } else interacting.current.add(key);
  }, []);
  async function retry(key: string): Promise<void> {
    if (!projectId || busy.current.has(key)) return;
    try {
      const movementAtStart = movements.current[key] ?? 0;
      const latest = parseLayout(await apiRequest<CanvasLayout>(path(key)), key);
      if (!alive.current) return;
      versions.current[key] = latest.version;
      if (dirty.current.has(key)) {
        hydrated.current.add(key);
        setHydratedBoards((current) => ({ ...current, [key]: true }));
        await save(key);
      } else {
        if ((movements.current[key] ?? 0) === movementAtStart)
          changeRef.current((current) => ({
            ...current,
            boards: {
              ...current.boards,
              [key]: {
                ...current.boards[key],
                layoutError: undefined,
                layoutVersion: latest.version,
                positions: latest.positions,
                nodes: current.boards[key].nodes.map((node) => ({
                  ...node,
                  position: latest.positions[node.id] ?? node.position,
                })),
                viewport: latest.version > 0 ? latest.viewport : current.boards[key].viewport,
              },
            },
          }));
        hydrated.current.add(key);
        setHydratedBoards((current) => ({ ...current, [key]: true }));
        failed.current.delete(key);
        setErrors((current) => {
          const next = { ...current };
          delete next[key];
          return next;
        });
      }
    } catch (failure) {
      if (failure instanceof ApiError && failure.status === 401) expiryRef.current?.();
      if (alive.current) reportError(key, "Layout retry failed. Local positions are retained.");
    }
  }
  return {
    movement,
    isHydrated: (key: string) => !projectId || hydratedBoards[key] === true,
    error: errors[state.activeBoardId],
    retry: () => void retry(state.activeBoardId),
  };
}
