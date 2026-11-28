import {
  applyNodeChanges,
  MarkerType,
  type Edge,
  type Node,
  type NodeChange,
  type Viewport,
} from "@xyflow/react";
import { sampleBoards, sampleCards, sampleHierarchy, sampleLayouts } from "./canvasSeeds";
import type { SampleCardContent } from "./canvasSeeds";
import type { BacklogTask } from "./BacklogPlanning";

export const MIN_CANVAS_ZOOM = 0.25;
export const MAX_CANVAS_ZOOM = 1.5;
export const CARD_MOVE_STEP = 20;
export type CanvasNode = Node<
  { content: SampleCardContent; task?: BacklogTask; editable?: boolean },
  "sampleCard" | "taskCard"
>;
export type CanvasBoardState = {
  nodes: CanvasNode[];
  viewport: Viewport;
  positions?: Record<string, { x: number; y: number }>;
  // Session-only recovery, never included in the layout API payload.
  layoutDirty?: boolean;
  layoutError?: string;
  layoutVersion?: number;
};
export type CanvasState = { activeBoardId: string; boards: Record<string, CanvasBoardState> };
export type CanvasUpdate = (current: CanvasState) => CanvasState;

export function createCanvasState(): CanvasState {
  return {
    activeBoardId: sampleBoards[0].id,
    boards: Object.fromEntries(
      sampleBoards.map((board) => [
        board.id,
        {
          nodes: board.cardIds.map((id) => ({
            id,
            type: "sampleCard" as const,
            data: { content: sampleCards[id] },
            position: { ...sampleLayouts[board.id].positions[id] },
            dragHandle: ".canvas-card-header",
            deletable: false,
            connectable: false,
            focusable: false,
            selected: false,
          })),
          viewport: { ...sampleLayouts[board.id].viewport },
        },
      ]),
    ),
  };
}

export function canvasEdges(boardId: string): Edge[] {
  return (sampleHierarchy[boardId] ?? []).map(({ parent, child }) => ({
    id: `${parent}:${child}`,
    source: parent,
    target: child,
    label:
      boardId === "activity" && parent === "review"
        ? child === "approve"
          ? "Yes"
          : "No"
        : undefined,
    labelStyle: { fill: "var(--theme-copy-muted)" },
    labelBgStyle: { fill: "var(--theme-surface)" },
    type: "smoothstep",
    deletable: false,
    selectable: false,
    reconnectable: false,
    focusable: false,
    markerEnd: { type: MarkerType.ArrowClosed, color: "#8ee2aa" },
    style: { stroke: "#8ee2aa", strokeWidth: 1.5 },
  }));
}

export function backlogEdges(tasks: BacklogTask[]): Edge[] {
  const canonicalIds = new Map(tasks.map((task) => [task.id.toLowerCase(), task.id]));
  return tasks.flatMap((task) =>
    task.dependencies.map((dependency) => ({
      id: `${canonicalIds.get(dependency.toLowerCase()) ?? dependency}:${task.id}`,
      source: canonicalIds.get(dependency.toLowerCase()) ?? dependency,
      target: task.id,
      type: "smoothstep",
      deletable: false,
      selectable: true,
      reconnectable: task.status === "-" || task.status === " ",
      markerEnd: { type: MarkerType.ArrowClosed, color: "var(--theme-copy-muted)" },
      style: { stroke: "var(--theme-copy-muted)", strokeWidth: 1.5 },
    })),
  );
}

export function dependencyPositions(
  tasks: BacklogTask[],
): Record<string, { x: number; y: number }> {
  const byId = new Map(tasks.map((task) => [task.id.toLowerCase(), task]));
  const depths = new Map<string, number>();
  const visiting = new Set<string>();
  const depth = (id: string): number => {
    id = id.toLowerCase();
    if (depths.has(id)) return depths.get(id)!;
    if (visiting.has(id)) return 0; // Invalid snapshots are never authored here.
    visiting.add(id);
    const deps = byId.get(id)?.dependencies ?? [];
    const value = deps.length ? Math.max(...deps.map((dep) => depth(dep) + 1)) : 0;
    visiting.delete(id);
    depths.set(id, value);
    return value;
  };
  const rows = new Map<number, number>();
  return Object.fromEntries(
    tasks.map((task) => {
      const column = depth(task.id);
      const row = rows.get(column) ?? 0;
      rows.set(column, row + 1);
      return [task.id, { x: column * 340, y: row * 160 }];
    }),
  );
}

// Saved tasks own topology/content; layout owns only coordinates. Never reposition
// existing nodes when dependencies or status change.
export function projectBacklogBoard(
  board: CanvasBoardState,
  tasks: BacklogTask[],
  selectedId: string | null,
  editable: boolean,
  createdIds: readonly string[] = [],
): CanvasBoardState {
  const initial = dependencyPositions(tasks);
  const previous = new Map(board.nodes.map((node) => [node.id, node]));
  const occupied = board.nodes.map((node) => node.position);
  const placed = new Map(board.nodes.map((node) => [node.id.toLowerCase(), node.position]));
  const byId = new Map(tasks.map((task) => [task.id.toLowerCase(), task.id]));
  const nodes = tasks.map((task): CanvasNode => {
    const old = previous.get(task.id);
    let position = old?.position ?? board.positions?.[task.id] ?? initial[task.id];
    if (!old && !board.positions?.[task.id] && (previous.size || createdIds.includes(task.id))) {
      const prerequisite = task.dependencies
        .map(
          (id) =>
            placed.get(id.toLowerCase()) ?? board.positions?.[byId.get(id.toLowerCase()) ?? id],
        )
        .find(Boolean);
      position = prerequisite
        ? { x: prerequisite.x + 340, y: prerequisite.y }
        : {
            x: -board.viewport.x / board.viewport.zoom + 60,
            y: -board.viewport.y / board.viewport.zoom + 60,
          };
      while (
        occupied.some(
          (point) => Math.abs(point.x - position.x) < 300 && Math.abs(point.y - position.y) < 140,
        )
      )
        position = { ...position, y: position.y + 160 };
    }
    occupied.push(position);
    placed.set(task.id.toLowerCase(), position);
    return {
      ...old,
      id: task.id,
      type: "taskCard",
      position,
      data: { task, editable, content: { id: task.id, title: task.title, body: "", footer: "" } },
      selected: selectedId === task.id,
      dragHandle: ".canvas-card-header",
      deletable: false,
      connectable: editable,
      focusable: false,
    };
  });
  return { ...board, nodes };
}

export function switchCanvasBoard(state: CanvasState, boardId: string): CanvasState {
  return state.boards[boardId] && boardId !== state.activeBoardId
    ? { ...state, activeBoardId: boardId }
    : state;
}

export function updateCanvasBoard(
  state: CanvasState,
  boardId: string,
  update: (board: CanvasBoardState) => CanvasBoardState,
): CanvasState {
  const board = state.boards[boardId];
  if (!board) return state;
  const next = update(board);
  return next === board ? state : { ...state, boards: { ...state.boards, [boardId]: next } };
}

// React Flow owns measurement, drag and selection events, but never topology or
// content. Ignore remove/add/replace even if a library callback supplies them.
export function changeCanvasNodes(
  board: CanvasBoardState,
  changes: NodeChange<CanvasNode>[],
): CanvasBoardState {
  const allowed = changes.filter(
    (change) =>
      (change.type === "position" &&
        (!change.position ||
          (Number.isFinite(change.position.x) && Number.isFinite(change.position.y)))) ||
      change.type === "select" ||
      (change.type === "dimensions" &&
        (!change.dimensions ||
          (Number.isFinite(change.dimensions.width) &&
            Number.isFinite(change.dimensions.height) &&
            change.dimensions.width > 0 &&
            change.dimensions.height > 0))),
  );
  if (!allowed.length) return board;
  const nodes = applyNodeChanges(allowed, board.nodes);
  // Only one selected card, including events generated by modified clicks.
  const selected = allowed
    .filter((change) => change.type === "select")
    .reverse()
    .find((change) => change.selected && nodes.some((node) => node.id === change.id));
  return {
    ...board,
    nodes: selected ? nodes.map((node) => ({ ...node, selected: node.id === selected.id })) : nodes,
  };
}

export function selectCanvasCard(board: CanvasBoardState, cardId: string): CanvasBoardState {
  if (cardId && !board.nodes.some((node) => node.id === cardId)) return board;
  return {
    ...board,
    nodes: board.nodes.map((node) => ({ ...node, selected: node.id === cardId })),
  };
}

export function moveCanvasCard(board: CanvasBoardState, dx: number, dy: number): CanvasBoardState {
  const selected = board.nodes.find((node) => node.selected);
  if (!selected || !Number.isFinite(dx) || !Number.isFinite(dy)) return board;
  return changeCanvasNodes(board, [
    {
      type: "position",
      id: selected.id,
      position: { x: selected.position.x + dx, y: selected.position.y + dy },
    },
  ]);
}

export function changeCanvasViewport(
  board: CanvasBoardState,
  viewport: Viewport,
): CanvasBoardState {
  if (![viewport.x, viewport.y, viewport.zoom].every(Number.isFinite)) return board;
  const next = {
    ...viewport,
    zoom: Math.min(MAX_CANVAS_ZOOM, Math.max(MIN_CANVAS_ZOOM, viewport.zoom)),
  };
  return next.x === board.viewport.x &&
    next.y === board.viewport.y &&
    next.zoom === board.viewport.zoom
    ? board
    : { ...board, viewport: next };
}
