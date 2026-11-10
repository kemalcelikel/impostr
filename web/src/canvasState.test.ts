import { describe, expect, it } from "vitest";
import {
  backlogEdges,
  canvasEdges,
  changeCanvasNodes,
  changeCanvasViewport,
  createCanvasState,
  dependencyPositions,
  moveCanvasCard,
  projectBacklogBoard,
  selectCanvasCard,
  switchCanvasBoard,
  updateCanvasBoard,
  MAX_CANVAS_ZOOM,
} from "./canvasState";
import type { BacklogTask } from "./BacklogPlanning";

function task(
  id: string,
  dependencies: string[] = [],
  status: BacklogTask["status"] = "-",
): BacklogTask {
  return {
    id,
    dependencies,
    status,
    title: `Title ${id}`,
    body: "**Depends on:** None\n",
    acceptance: null,
    verification: null,
    ready: status === " ",
    eligible: status === " " && !dependencies.length,
    waiting_on: dependencies,
  };
}

describe("project canvas state", () => {
  it("projects all multiple, isolated and protected tasks with prerequisite → dependent edges", () => {
    const tasks = [
      task("T-001"),
      task("T-002"),
      task("T-003", ["t-001", "T-002"]),
      task("T-004", [], "x"),
    ];
    const board = projectBacklogBoard(createCanvasState().boards.backlog, tasks, "T-003", true);
    expect(board.nodes.map((node) => node.id)).toEqual(tasks.map((item) => item.id));
    expect(backlogEdges(tasks).map(({ source, target }) => [source, target])).toEqual([
      ["T-001", "T-003"],
      ["T-002", "T-003"],
    ]);
    expect(board.nodes.filter((node) => node.selected).map((node) => node.id)).toEqual(["T-003"]);
    const positions = dependencyPositions(tasks);
    expect(positions["T-003"].x).toBeGreaterThan(positions["T-001"].x);
    expect(dependencyPositions(tasks)).toEqual(positions);
  });

  it("preserves manual positions on refresh and adds a new dependent without rearranging", () => {
    const initial = projectBacklogBoard(
      createCanvasState().boards.backlog,
      [task("T-001"), task("T-002")],
      "T-001",
      true,
    );
    const moved = moveCanvasCard(initial, 80, -40);
    const next = projectBacklogBoard(
      moved,
      [task("T-001", [], " "), task("T-002", ["T-001"]), task("T-003", ["T-001"])],
      "T-003",
      true,
    );
    expect(next.nodes[0].position).toEqual(moved.nodes[0].position);
    expect(next.nodes[1].position).toEqual(moved.nodes[1].position);
    expect(next.nodes[2].position.x).toBe(moved.nodes[0].position.x + 340);
    expect(next.nodes[0].data.task?.status).toBe(" ");
  });

  it("ignores topology replacement/deletion and moves only coordinates, including protected tasks", () => {
    const original = projectBacklogBoard(
      createCanvasState().boards.backlog,
      [task("T-001", [], "x")],
      "T-001",
      false,
    );
    const moved = moveCanvasCard(original, 20, -20);
    expect(
      changeCanvasNodes(moved, [
        { type: "remove", id: "T-001" },
        { type: "replace", id: "T-001", item: { ...original.nodes[0], id: "other" } },
      ]),
    ).toBe(moved);
    expect(moved.nodes[0].data).toBe(original.nodes[0].data);
    expect(moved.nodes[0].position).toEqual({ x: 20, y: -20 });
    expect(
      changeCanvasNodes(moved, [{ type: "position", id: "T-001", position: { x: NaN, y: 1 } }]),
    ).toBe(moved);
    expect(changeCanvasViewport(moved, { x: Infinity, y: 0, zoom: 1 })).toBe(moved);
    expect(changeCanvasViewport(moved, { x: 0, y: 0, zoom: 500 }).viewport.zoom).toBe(
      MAX_CANVAS_ZOOM,
    );
  });

  it("keeps example layouts, single selection and viewport independent across tabs", () => {
    const original = createCanvasState();
    const state = updateCanvasBoard(original, "dataflow", (board) =>
      changeCanvasViewport(moveCanvasCard(selectCanvasCard(board, "ingest"), 40, 20), {
        x: -155,
        y: 82,
        zoom: 0.9,
      }),
    );
    const switched = switchCanvasBoard(switchCanvasBoard(state, "activity"), "dataflow");
    expect(switched.boards.dataflow).toBe(state.boards.dataflow);
    expect(switched.boards.activity).toBe(original.boards.activity);
    expect(switched.boards.dataflow.nodes[0].position).toEqual({ x: 40, y: 20 });
    const selected = changeCanvasNodes(original.boards.activity, [
      { type: "select", id: "request", selected: true },
      { type: "select", id: "approve", selected: true },
    ]);
    expect(selected.nodes.filter((node) => node.selected).map((node) => node.id)).toEqual([
      "approve",
    ]);
    expect(selectCanvasCard(selected, "missing")).toBe(selected);
    expect(
      moveCanvasCard(selectCanvasCard(selected, ""), 20, 0).nodes.some((node) => node.selected),
    ).toBe(false);
    expect(canvasEdges("activity").map(({ source, target }) => [source, target])).toEqual([
      ["request", "review"],
      ["review", "approve"],
      ["review", "decline"],
      ["approve", "close"],
      ["decline", "close"],
    ]);
  });
});
