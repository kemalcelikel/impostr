import "@testing-library/jest-dom/vitest";
import { useState } from "react";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { ReactFlowInstance, ReactFlowProps } from "@xyflow/react";
import CardCanvas from "./CardCanvas";
import { createCanvasState, type CanvasNode } from "./canvasState";
import type { BacklogCanvasController, BacklogTaskDocument } from "./BacklogPlanning";
import { initializeTheme } from "./theme";
import type { CanvasLayout } from "./useCanvasLayouts";

const flowMock = vi.hoisted(() => ({
  props: null as ReactFlowProps<CanvasNode> | null,
  zoomIn: vi.fn(async () => true),
  zoomOut: vi.fn(async () => true),
  fitView: vi.fn(async () => true),
  setCenter: vi.fn(async () => true),
}));
vi.mock("@xyflow/react", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@xyflow/react")>();
  const { useEffect } = await import("react");
  return {
    ...actual,
    Background: () => null,
    ReactFlow: function MockFlow(props: ReactFlowProps<CanvasNode>) {
      flowMock.props = props;
      const { onInit } = props;
      useEffect(() => {
        onInit?.(flowMock as unknown as ReactFlowInstance<CanvasNode>);
      }, [onInit]);
      return <div data-testid="mock-flow" />;
    },
  };
});

const tasks = [
  {
    id: "T-001",
    title: "Prepare source",
    status: "-" as const,
    dependencies: [],
    body: "",
    acceptance: null,
    verification: null,
    ready: false,
    eligible: false,
    waiting_on: [],
  },
  {
    id: "T-002",
    title: "Publish output",
    status: "-" as const,
    dependencies: ["T-001"],
    body: "",
    acceptance: null,
    verification: null,
    ready: false,
    eligible: false,
    waiting_on: ["T-001"],
  },
];
const snapshot: BacklogTaskDocument = {
  revision_number: 1,
  content_sha256: "hash",
  content: "backlog",
  tasks,
  summary: { draft_count: 2, ready_count: 0, eligible_count: 0, waiting_count: 0 },
};
function renderCanvas() {
  const controller: BacklogCanvasController = {
    snapshot,
    loadState: "ready",
    selectedTaskId: "T-001",
    semanticEditsAllowed: true,
    pending: false,
    selectTask: vi.fn(),
    createTask: vi.fn(),
    editDependencies: vi.fn(),
    openMarkdown: vi.fn(),
  };
  function Harness() {
    const [state, setState] = useState(createCanvasState);
    return <CardCanvas state={state} onChange={setState} backlog={controller} />;
  }
  render(<Harness />);
  return controller;
}
afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.clearAllMocks();
  flowMock.props = null;
});

const createdTask = { ...tasks[1], id: "T-003", title: "New dependent" };
const createdSnapshot = { ...snapshot, revision_number: 2, tasks: [...tasks, createdTask] };
function PlacementHarness({ restored = false }: { restored?: boolean }) {
  const [state, setState] = useState(createCanvasState);
  const [saved, setSaved] = useState(restored ? createdSnapshot : snapshot);
  const [createdTaskIds, setCreatedTaskIds] = useState<string[]>([]);
  const controller: BacklogCanvasController = {
    snapshot: saved,
    createdTaskIds,
    loadState: "ready",
    selectedTaskId: saved === createdSnapshot ? "T-003" : "T-001",
    semanticEditsAllowed: true,
    pending: false,
    selectTask: vi.fn(),
    createTask: vi.fn(),
    editDependencies: vi.fn(),
    openMarkdown: vi.fn(),
  };
  return (
    <>
      <button onClick={() => setSaved(createdSnapshot)}>Observe newer saved head</button>
      <button
        onClick={() => {
          setSaved(createdSnapshot);
          setCreatedTaskIds([createdTask.id]);
        }}
      >
        Finish saved creation
      </button>
      <CardCanvas
        state={state}
        onChange={setState}
        backlog={controller}
        projectId="project-one"
        csrfToken="csrf"
      />
    </>
  );
}

const arrangedLayout = (): CanvasLayout => ({
  board_key: "backlog",
  schema_version: 1,
  version: 1,
  positions: { "T-001": { x: 800, y: 600 }, "T-002": { x: 1500, y: 200 } },
  viewport: { x: 0, y: 0, zoom: 1 },
});
const jsonResponse = (payload: unknown, status = 200) =>
  ({ ok: status < 400, status, json: async () => payload }) as Response;

describe("CardCanvas shared authoring", () => {
  it("selects/reveals real tasks and sends connect/remove to the shared dependency writer", () => {
    const controller = renderCanvas();
    fireEvent.change(screen.getByRole("textbox", { name: "Find task by title or ID" }), {
      target: { value: "output" },
    });
    fireEvent.click(screen.getByRole("button", { name: "T-002 · Publish output" }));
    expect(controller.selectTask).toHaveBeenCalledWith(tasks[1]);
    expect(flowMock.setCenter).toHaveBeenCalled();
    act(() =>
      flowMock.props!.onConnect!({
        source: "T-002",
        target: "T-001",
        sourceHandle: null,
        targetHandle: null,
      }),
    );
    expect(controller.editDependencies).toHaveBeenCalledWith("T-001", ["T-002"]);
    act(() => flowMock.props!.onEdgeClick!({} as never, flowMock.props!.edges![0]));
    fireEvent.click(screen.getByRole("button", { name: "Remove connection" }));
    expect(controller.editDependencies).toHaveBeenCalledWith("T-002", []);
    expect(flowMock.props!.deleteKeyCode).toBeNull();
    expect(flowMock.fitView).not.toHaveBeenCalled();
  });

  it("creates standalone/dependent tasks through the owner and isolates read-only examples", () => {
    const controller = renderCanvas();
    fireEvent.click(screen.getByRole("button", { name: "New task" }));
    fireEvent.click(screen.getByRole("button", { name: "Add dependent" }));
    expect(controller.createTask).toHaveBeenNthCalledWith(1);
    expect(controller.createTask).toHaveBeenNthCalledWith(2, "T-001");
    fireEvent.click(screen.getByRole("tab", { name: "Data Flow / ETL" }));
    expect(screen.getByText(/Read-only example, not this project's system/)).toBeVisible();
    expect(screen.queryByRole("button", { name: "New task" })).not.toBeInTheDocument();
    expect(flowMock.props!.nodesConnectable).toBe(false);
    expect(flowMock.props!.edgesReconnectable).toBe(false);
    fireEvent.change(screen.getByRole("combobox"), { target: { value: "ingest" } });
    fireEvent.click(screen.getByRole("button", { name: "Move selected card right" }));
    expect(flowMock.props!.nodes![0].position).toEqual({ x: 20, y: 0 });
    fireEvent.click(screen.getByRole("tab", { name: "Activity / Flowchart" }));
    fireEvent.click(screen.getByRole("tab", { name: "Data Flow / ETL" }));
    expect(flowMock.props!.nodes![0].position).toEqual({ x: 20, y: 0 });
  });

  it("uses explicit zoom/Fit controls and retains a board's viewport without automatic fitting", () => {
    renderCanvas();
    fireEvent.click(screen.getByRole("button", { name: "Zoom in" }));
    fireEvent.click(screen.getByRole("button", { name: "Zoom out" }));
    fireEvent.click(screen.getByRole("button", { name: "Fit view" }));
    expect(flowMock.zoomIn).toHaveBeenCalledOnce();
    expect(flowMock.zoomOut).toHaveBeenCalledOnce();
    expect(flowMock.fitView).toHaveBeenCalledWith({ padding: 0.15, minZoom: 0.25, maxZoom: 1.5 });
    act(() => flowMock.props!.onViewportChange!({ x: -100, y: 50, zoom: 1.5 }));
    expect(screen.getByRole("button", { name: "Zoom in" })).toBeDisabled();
    fireEvent.click(screen.getByRole("tab", { name: "Data Flow / ETL" }));
    fireEvent.click(screen.getByRole("tab", { name: "Backlog" }));
    expect(flowMock.props!.viewport).toEqual({ x: -100, y: 50, zoom: 1.5 });
    expect(flowMock.fitView).toHaveBeenCalledOnce();
  });

  it("retains scoped keyboard pan/movement and neutral theme paint without remount or automatic fit", () => {
    renderCanvas();
    const firstTab = screen.getByRole("tab", { name: "Backlog" });
    fireEvent.keyDown(firstTab, { key: "End" });
    expect(screen.getByRole("tab", { name: "Activity / Flowchart" })).toHaveFocus();
    fireEvent.change(screen.getByRole("combobox"), { target: { value: "request" } });
    const move = screen.getByRole("group", { name: "Move selected card with arrow keys" });
    move.focus();
    fireEvent.keyDown(move, { key: "ArrowDown" });
    expect(flowMock.props!.nodes![0].position).toEqual({ x: 0, y: 150 });
    fireEvent.keyDown(screen.getByRole("combobox"), { key: "ArrowDown" });
    expect(flowMock.props!.nodes![0].position).toEqual({ x: 0, y: 150 });
    const viewport = screen.getByRole("group", { name: "Canvas viewport" });
    fireEvent.keyDown(viewport, { key: " " });
    expect(flowMock.props!.nodesDraggable).toBe(false);
    fireEvent(window, new Event("blur"));
    expect(flowMock.props!.nodesDraggable).toBe(true);
    const renderer = screen.getByTestId("mock-flow");
    const theme = initializeTheme();
    const previous = theme.getSnapshot();
    try {
      act(() => theme.setTheme(previous === "dark" ? "light" : "dark"));
      expect(screen.getByTestId("mock-flow")).toBe(renderer);
      expect(
        flowMock.props!.edges!.every((edge) => edge.style?.stroke === "var(--theme-copy-muted)"),
      ).toBe(true);
    } finally {
      act(() => theme.setTheme(previous));
    }
    expect(flowMock.fitView).not.toHaveBeenCalled();
  });

  it("saves a newly created dependent's placement near its arranged prerequisite and restores it after refresh", async () => {
    let savedLayout = arrangedLayout();
    const fetchMock = vi.fn((input: RequestInfo | URL, init?: RequestInit) => {
      const key = String(input).split("/").at(-1)!;
      if (init?.method === "PUT") {
        const body = JSON.parse(String(init.body)) as {
          expected_version: number;
          positions: CanvasLayout["positions"];
          viewport: CanvasLayout["viewport"];
        };
        savedLayout = {
          ...savedLayout,
          version: body.expected_version + 1,
          positions: body.positions,
          viewport: body.viewport,
        };
      }
      return Promise.resolve(
        jsonResponse(
          key === "backlog"
            ? savedLayout
            : { ...arrangedLayout(), board_key: key, version: 0, positions: {} },
        ),
      );
    });
    vi.stubGlobal("fetch", fetchMock);
    const view = render(<PlacementHarness />);
    await waitFor(() =>
      expect(flowMock.props!.nodes!.find((node) => node.id === "T-001")?.position).toEqual({
        x: 800,
        y: 600,
      }),
    );
    expect(fetchMock.mock.calls.filter(([, init]) => init?.method === "PUT")).toHaveLength(0);
    vi.useFakeTimers();
    // A background head can reveal the task before its POST acknowledgement.
    // Import projection itself must not write; the creation receipt must still
    // schedule persistence even though the node now exists.
    fireEvent.click(screen.getByRole("button", { name: "Observe newer saved head" }));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(500);
    });
    expect(fetchMock.mock.calls.filter(([, init]) => init?.method === "PUT")).toHaveLength(0);
    fireEvent.click(screen.getByRole("button", { name: "Finish saved creation" }));
    expect(flowMock.props!.nodes!.find((node) => node.id === "T-003")?.position).toEqual({
      x: 1140,
      y: 600,
    });
    await act(async () => {
      await vi.advanceTimersByTimeAsync(500);
    });
    const writes = fetchMock.mock.calls.filter(([, init]) => init?.method === "PUT");
    expect(writes).toHaveLength(1);
    expect(JSON.parse(String(writes[0][1]?.body))).toMatchObject({
      expected_version: 1,
      positions: {
        "T-001": { x: 800, y: 600 },
        "T-002": { x: 1500, y: 200 },
        "T-003": { x: 1140, y: 600 },
      },
    });
    view.unmount();
    render(<PlacementHarness restored />);
    await act(async () => {
      await vi.advanceTimersByTimeAsync(500);
    });
    expect(flowMock.props!.nodes!.find((node) => node.id === "T-003")?.position).toEqual({
      x: 1140,
      y: 600,
    });
    expect(fetchMock.mock.calls.filter(([, init]) => init?.method === "PUT")).toHaveLength(1);
  });

  it("keeps a creation during an outstanding layout PUT dirty and retains the saved task if its follow-up layout save fails", async () => {
    let finishFirstPut!: (response: Response) => void;
    let firstBody!: {
      expected_version: number;
      positions: CanvasLayout["positions"];
      viewport: CanvasLayout["viewport"];
    };
    let writeCount = 0;
    const fetchMock = vi.fn((input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
      const key = String(input).split("/").at(-1)!;
      if (init?.method === "PUT") {
        writeCount += 1;
        if (writeCount === 1) {
          firstBody = JSON.parse(String(init.body));
          return new Promise((resolve) => {
            finishFirstPut = resolve;
          });
        }
        return Promise.resolve(jsonResponse({ detail: "Layout unavailable" }, 503));
      }
      return Promise.resolve(
        jsonResponse(
          key === "backlog"
            ? arrangedLayout()
            : { ...arrangedLayout(), board_key: key, version: 0, positions: {} },
        ),
      );
    });
    vi.stubGlobal("fetch", fetchMock);
    render(<PlacementHarness />);
    await waitFor(() =>
      expect(screen.getByRole("button", { name: "Move selected card right" })).toBeEnabled(),
    );
    vi.useFakeTimers();
    fireEvent.click(screen.getByRole("button", { name: "Move selected card right" }));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(500);
    });
    expect(writeCount).toBe(1);
    fireEvent.click(screen.getByRole("button", { name: "Finish saved creation" }));
    await act(async () => {
      await vi.advanceTimersByTimeAsync(500);
    });
    expect(writeCount).toBe(1);
    await act(async () => {
      finishFirstPut(
        jsonResponse({
          ...arrangedLayout(),
          version: 2,
          positions: firstBody.positions,
          viewport: firstBody.viewport,
        }),
      );
    });
    await act(async () => {
      await vi.advanceTimersByTimeAsync(500);
    });
    const writes = fetchMock.mock.calls.filter(([, init]) => init?.method === "PUT");
    expect(writes).toHaveLength(2);
    expect(JSON.parse(String(writes[1][1]?.body))).toMatchObject({
      expected_version: 2,
      positions: { "T-001": { x: 820, y: 600 }, "T-003": { x: 1160, y: 600 } },
    });
    expect(screen.getByRole("alert")).toHaveTextContent("Tasks remain saved");
    expect(screen.getByRole("button", { name: "Retry layout" })).toBeInTheDocument();
    expect(flowMock.props!.nodes!.find((node) => node.id === "T-003")?.position).toEqual({
      x: 1160,
      y: 600,
    });
  });
});
