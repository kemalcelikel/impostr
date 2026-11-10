import "@testing-library/jest-dom/vitest";
import { useState } from "react";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  createCanvasState,
  moveCanvasCard,
  selectCanvasCard,
  updateCanvasBoard,
} from "./canvasState";
import { useCanvasLayouts, type CanvasLayout } from "./useCanvasLayouts";

const layout = (key: string, version = 1): CanvasLayout => ({
  board_key: key,
  schema_version: 1,
  version,
  positions:
    key === "dataflow" ? { ingest: { x: 500, y: 200 }, validate: { x: 1200, y: 400 } } : {},
  viewport: { x: 10, y: 20, zoom: 0.8 },
});
const response = (payload: unknown, status = 200) =>
  ({ ok: status < 400, status, json: async () => payload }) as Response;
function Harness() {
  const [state, setState] = useState(() => ({ ...createCanvasState(), activeBoardId: "dataflow" }));
  const persistence = useCanvasLayouts("project-one", "csrf", state, setState);
  return (
    <>
      <output aria-label="Position">{state.boards.dataflow.nodes[0].position.x}</output>
      <output aria-label="Untouched position">{state.boards.dataflow.nodes[1].position.x}</output>
      <button
        disabled={!persistence.isHydrated("dataflow")}
        onClick={() => {
          setState((current) =>
            updateCanvasBoard(current, "dataflow", (board) =>
              moveCanvasCard(selectCanvasCard(board, "ingest"), 20, 0),
            ),
          );
          persistence.movement("dataflow");
        }}
      >
        Move
      </button>
      {persistence.error ? (
        <>
          <p role="alert">{persistence.error}</p>
          <button onClick={persistence.retry}>Retry layout</button>
        </>
      ) : null}
    </>
  );
}
afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("separate canvas layout persistence", () => {
  it("restores coordinates without an initial write, then saves only layout data at completion", async () => {
    const fetchMock = vi.fn((input: RequestInfo | URL, init?: RequestInit) =>
      Promise.resolve(
        response(layout(String(input).split("/").at(-1)!, init?.method === "PUT" ? 2 : 1)),
      ),
    );
    vi.stubGlobal("fetch", fetchMock);
    render(<Harness />);
    await waitFor(() => expect(screen.getByLabelText("Position")).toHaveTextContent("500"));
    expect(fetchMock.mock.calls.filter(([, init]) => init?.method === "PUT")).toHaveLength(0);
    vi.useFakeTimers();
    fireEvent.click(screen.getByRole("button", { name: "Move" }));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(500);
    });
    const write = fetchMock.mock.calls.find(([, init]) => init?.method === "PUT")!;
    const payload = JSON.parse(String(write[1]?.body));
    expect(payload).toMatchObject({
      schema_version: 1,
      expected_version: 1,
      positions: { ingest: { x: 520, y: 200 } },
      viewport: { x: 10, y: 20, zoom: 0.8 },
    });
    expect(Object.keys(payload).sort()).toEqual([
      "expected_version",
      "positions",
      "schema_version",
      "viewport",
    ]);
  });

  it("waits for a delayed layout before movement, preserves untouched coordinates, and retains input on CAS failure", async () => {
    let resolveLoad!: (value: Response) => void;
    let first = true;
    let conflict = true;
    const fetchMock = vi.fn((input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
      const key = String(input).split("/").at(-1)!;
      if (key === "dataflow" && init?.method !== "PUT" && first) {
        first = false;
        return new Promise((resolve) => {
          resolveLoad = resolve;
        });
      }
      if (init?.method === "PUT" && conflict) {
        conflict = false;
        return Promise.resolve(response({ detail: "Layout changed" }, 409));
      }
      return Promise.resolve(response(layout(key, 2)));
    });
    vi.stubGlobal("fetch", fetchMock);
    render(<Harness />);
    expect(screen.getByRole("button", { name: "Move" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Move" }));
    expect(screen.getByLabelText("Position")).toHaveTextContent("0");
    vi.useFakeTimers();
    await act(async () => {
      resolveLoad(response(layout("dataflow", 1)));
    });
    expect(screen.getByLabelText("Position")).toHaveTextContent("500");
    expect(screen.getByLabelText("Untouched position")).toHaveTextContent("1200");
    expect(fetchMock.mock.calls.filter(([, init]) => init?.method === "PUT")).toHaveLength(0);
    fireEvent.click(screen.getByRole("button", { name: "Move" }));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(500);
    });
    expect(screen.getByRole("alert")).toHaveTextContent("Another tab changed this layout");
    expect(screen.getByLabelText("Position")).toHaveTextContent("520");
    fireEvent.click(screen.getByRole("button", { name: "Retry layout" }));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(1);
    });
    const writes = fetchMock.mock.calls.filter(([, init]) => init?.method === "PUT");
    expect(writes).toHaveLength(2);
    expect(JSON.parse(String(writes[0][1]?.body))).toMatchObject({
      expected_version: 1,
      positions: { ingest: { x: 520, y: 200 }, validate: { x: 1200, y: 400 } },
    });
    expect(JSON.parse(String(writes[1][1]?.body))).toMatchObject({
      expected_version: 2,
      positions: { ingest: { x: 520, y: 200 }, validate: { x: 1200, y: 400 } },
    });
  });

  it("keeps movement disabled after an initial load failure until Retry restores the saved board", async () => {
    let failLoad = true;
    const fetchMock = vi.fn((input: RequestInfo | URL, init?: RequestInit) => {
      const key = String(input).split("/").at(-1)!;
      if (key === "dataflow" && failLoad)
        return Promise.resolve(response({ detail: "Unavailable" }, 503));
      return Promise.resolve(response(layout(key, init?.method === "PUT" ? 2 : 1)));
    });
    vi.stubGlobal("fetch", fetchMock);
    render(<Harness />);
    await screen.findByRole("alert");
    expect(screen.getByRole("button", { name: "Move" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Move" }));
    expect(fetchMock.mock.calls.filter(([, init]) => init?.method === "PUT")).toHaveLength(0);
    failLoad = false;
    fireEvent.click(screen.getByRole("button", { name: "Retry layout" }));
    await waitFor(() => expect(screen.getByRole("button", { name: "Move" })).toBeEnabled());
    expect(screen.getByLabelText("Position")).toHaveTextContent("500");
    expect(screen.getByLabelText("Untouched position")).toHaveTextContent("1200");
    expect(fetchMock.mock.calls.filter(([, init]) => init?.method === "PUT")).toHaveLength(0);
  });
});
