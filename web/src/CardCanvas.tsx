import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import {
  Background,
  Handle,
  Position,
  ReactFlow,
  type NodeProps,
  type ReactFlowInstance,
  type Edge,
  type Connection,
} from "@xyflow/react";
import { sampleBoards } from "./canvasSeeds";
import { useTheme } from "./theme";
import { Badge, Button, Disclosure, IconButton, Input, Select, TabButton } from "./ui/controls";
import type { BacklogCanvasController } from "./BacklogPlanning";
import { taskStatusLabel } from "./backlogState";
import { useCanvasLayouts } from "./useCanvasLayouts";
import { Icon, type IconName } from "./ui/Icon";
import {
  CARD_MOVE_STEP,
  MAX_CANVAS_ZOOM,
  MIN_CANVAS_ZOOM,
  canvasEdges,
  backlogEdges,
  projectBacklogBoard,
  changeCanvasNodes,
  changeCanvasViewport,
  moveCanvasCard,
  selectCanvasCard,
  switchCanvasBoard,
  updateCanvasBoard,
  type CanvasNode,
  type CanvasState,
  type CanvasUpdate,
} from "./canvasState";

function SampleCard({ data, selected }: NodeProps<CanvasNode>) {
  return (
    <article
      aria-label={`${data.content.title}${selected ? ", selected" : ""}`}
      className="canvas-card w-[300px] overflow-hidden"
      data-selected={selected ? "true" : undefined}
    >
      <Handle isConnectable={false} position={Position.Left} type="target" />
      <header className="canvas-card-header cursor-grab select-none active:cursor-grabbing">
        <div className="flex items-center justify-between gap-2 text-xs text-copy-muted">
          <p>Read-only example</p>
          <Icon name="grip" />
        </div>
        <h4 className="mt-2 text-base font-semibold leading-6 text-foreground">
          {data.content.title}
        </h4>
      </header>
      <div className="canvas-text canvas-card-body nodrag cursor-text select-text">
        {data.content.body}
      </div>
      <footer className="canvas-text canvas-card-foot nodrag cursor-text select-text">
        {data.content.footer}
      </footer>
      <Handle isConnectable={false} position={Position.Right} type="source" />
    </article>
  );
}

function TaskCard({ data, selected }: NodeProps<CanvasNode>) {
  const task = data.task!;
  return (
    <article
      className="canvas-card canvas-task-card w-[260px]"
      aria-label={`${task.id}: ${task.title}, ${taskStatusLabel(task.status)}${selected ? ", selected" : ""}`}
      data-selected={selected || undefined}
    >
      <Handle
        isConnectable={data.editable && (task.status === "-" || task.status === " ")}
        position={Position.Left}
        type="target"
      />
      <header className="canvas-card-header cursor-grab select-none active:cursor-grabbing">
        <p className="flex justify-between gap-2 text-xs text-copy-muted">
          <span>{task.id}</span>
          <Icon name="grip" />
        </p>
        <h4 className="mt-1 text-sm font-semibold leading-5">{task.title}</h4>
      </header>
      <div className="canvas-card-foot nodrag">
        <p>{taskStatusLabel(task.status)}</p>
        <p className="mt-1 text-copy-muted">
          {task.waiting_on.length
            ? `Waiting on ${task.waiting_on.length} prerequisite${task.waiting_on.length === 1 ? "" : "s"}`
            : task.eligible
              ? "Dependency-eligible"
              : task.dependencies.length
                ? `${task.dependencies.length} prerequisite${task.dependencies.length === 1 ? "" : "s"}`
                : "No prerequisites"}
        </p>
      </div>
      <Handle isConnectable={data.editable} position={Position.Right} type="source" />
    </article>
  );
}

const nodeTypes = { sampleCard: SampleCard, taskCard: TaskCard };
const noCreationReceipts: readonly string[] = [];
const moves: { label: string; key: string; dx: number; dy: number; icon: IconName }[] = [
  { label: "left", key: "ArrowLeft", dx: -CARD_MOVE_STEP, dy: 0, icon: "arrowLeft" },
  { label: "up", key: "ArrowUp", dx: 0, dy: -CARD_MOVE_STEP, icon: "arrowUp" },
  { label: "down", key: "ArrowDown", dx: 0, dy: CARD_MOVE_STEP, icon: "arrowDown" },
  { label: "right", key: "ArrowRight", dx: CARD_MOVE_STEP, dy: 0, icon: "arrowRight" },
];

export default function CardCanvas({
  state,
  onChange,
  projectId,
  csrfToken,
  onSessionExpired,
  backlog,
}: {
  state: CanvasState;
  onChange: (update: CanvasUpdate) => void;
  projectId?: string;
  csrfToken?: string;
  onSessionExpired?: () => void;
  backlog?: BacklogCanvasController;
}) {
  const id = `canvas-${useId().replace(/[^A-Za-z0-9_-]/g, "")}`;
  const { theme } = useTheme();
  const boardId = state.activeBoardId;
  const board = state.boards[boardId];
  const selected = board.nodes.find((node) => node.selected);
  const live = boardId === "backlog";
  const layout = useCanvasLayouts(projectId, csrfToken, state, onChange, onSessionExpired);
  const layoutReady = layout.isHydrated(boardId);
  const backlogLayoutReady = layout.isHydrated("backlog");
  const markLayoutMovement = layout.movement;
  const [search, setSearch] = useState("");
  const [selectedEdgeId, setSelectedEdgeId] = useState<string | null>(null);
  const [edgeNotice, setEdgeNotice] = useState("");
  const handledCreationIds = useRef(new Set<string>());
  const snapshot = backlog?.snapshot;
  const selectedTaskId = backlog?.selectedTaskId ?? null;
  const semanticEditsAllowed = backlog?.semanticEditsAllowed ?? false;
  // Only successful task POSTs produce receipts. Hydration/imports/selection do
  // not dirty a layout, while a new saved placement participates in the same
  // generation counter as movement (including during an outstanding PUT).
  const creationReceipts = backlog?.createdTaskIds ?? noCreationReceipts;
  const savedBacklogPositions = state.boards.backlog.positions;
  useEffect(() => {
    if (!snapshot || !backlogLayoutReady) return;
    // Receipt handling is synchronization bookkeeping, not rendered state.
    // Read/update it only here; this also avoids an extra render per placement.
    const unhandledIds = creationReceipts.filter(
      (taskId) =>
        !handledCreationIds.current.has(taskId) &&
        snapshot.tasks.some((task) => task.id === taskId),
    );
    const createdIds = unhandledIds.filter((taskId) => !savedBacklogPositions?.[taskId]);
    for (const taskId of unhandledIds) handledCreationIds.current.add(taskId);
    onChange((current) =>
      updateCanvasBoard(current, "backlog", (value) =>
        projectBacklogBoard(
          value,
          snapshot.tasks,
          selectedTaskId,
          semanticEditsAllowed,
          createdIds,
        ),
      ),
    );
    if (createdIds.length) {
      markLayoutMovement("backlog");
    }
  }, [
    onChange,
    snapshot,
    selectedTaskId,
    semanticEditsAllowed,
    backlogLayoutReady,
    creationReceipts,
    savedBacklogPositions,
    markLayoutMovement,
  ]);
  // Override legacy seed paint here, not topology/state. SVG markers and paths
  // inherit the same neutral token, so a theme change needs no board remount.
  const edges = useMemo(
    () =>
      (live ? backlogEdges(snapshot?.tasks ?? []) : canvasEdges(boardId)).map((edge) => ({
        ...edge,
        style: {
          ...edge.style,
          stroke:
            live && edge.id === selectedEdgeId ? "var(--theme-accent)" : "var(--theme-copy-muted)",
          strokeWidth: live && edge.id === selectedEdgeId ? 2.5 : 1.5,
        },
        markerEnd:
          typeof edge.markerEnd === "object"
            ? { ...edge.markerEnd, color: "var(--theme-copy-muted)" }
            : edge.markerEnd,
        selected: live && edge.id === selectedEdgeId,
        reconnectable:
          live && semanticEditsAllowed && edge.reconnectable ? ("source" as const) : false,
      })),
    [boardId, live, snapshot, selectedEdgeId, semanticEditsAllowed],
  );
  const flow = useRef<ReactFlowInstance<CanvasNode> | null>(null);
  const selectedEdge = edges.find((edge) => edge.id === selectedEdgeId);
  const selectedEdgeTask = snapshot?.tasks.find((task) => task.id === selectedEdge?.target);
  const [spacePan, setSpacePan] = useState(false);

  useEffect(() => {
    const releasePan = () => setSpacePan(false);
    window.addEventListener("blur", releasePan);
    return () => window.removeEventListener("blur", releasePan);
  }, []);

  function switchBoard(nextId: string): void {
    setSpacePan(false);
    onChange((current) => switchCanvasBoard(current, nextId));
    setSearch("");
    setSelectedEdgeId(null);
  }

  function tabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number): void {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    let next: number;
    if (event.key === "ArrowRight") next = (index + 1) % sampleBoards.length;
    else if (event.key === "ArrowLeft")
      next = (index - 1 + sampleBoards.length) % sampleBoards.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = sampleBoards.length - 1;
    else return;
    event.preventDefault();
    switchBoard(sampleBoards[next].id);
    document.getElementById(`${id}-tab-${sampleBoards[next].id}`)?.focus();
  }

  function move(dx: number, dy: number): void {
    if (!layoutReady) return;
    onChange((current) =>
      updateCanvasBoard(current, boardId, (value) => moveCanvasCard(value, dx, dy)),
    );
    layout.movement(boardId);
  }

  function revealTask(taskId: string): void {
    const task = snapshot?.tasks.find((item) => item.id === taskId);
    const node = board.nodes.find((item) => item.id === taskId);
    if (task) backlog?.selectTask(task);
    if (node && layoutReady)
      void flow.current
        ?.setCenter(node.position.x + 130, node.position.y + 65, {
          zoom: Math.max(board.viewport.zoom, 0.7),
          duration: 200,
        })
        .then(() => layout.movement(boardId));
    setSearch("");
  }

  function connect(connection: Connection, previous?: Edge): void {
    if (!live || !backlog || !semanticEditsAllowed || !connection.source || !connection.target)
      return;
    if (previous && connection.target !== previous.target) {
      setEdgeNotice(
        "Reconnect the prerequisite end. To change the dependent, remove this connection and connect to the new task.",
      );
      return;
    }
    const task = snapshot?.tasks.find((item) => item.id === connection.target);
    if (!task) return;
    const dependencies = task.dependencies.filter(
      (dependency) => dependency.toLowerCase() !== previous?.source.toLowerCase(),
    );
    if (
      !dependencies.some(
        (dependency) => dependency.toLowerCase() === connection.source!.toLowerCase(),
      )
    )
      dependencies.push(connection.source);
    setEdgeNotice(
      `${task.id} depends on ${connection.source}. Saving through the shared task editor.`,
    );
    backlog.editDependencies(task.id, dependencies);
  }

  function removeConnection(): void {
    if (!selectedEdge || !selectedEdgeTask) return;
    backlog?.editDependencies(
      selectedEdgeTask.id,
      selectedEdgeTask.dependencies.filter(
        (dependency) => dependency.toLowerCase() !== selectedEdge.source.toLowerCase(),
      ),
    );
    setSelectedEdgeId(null);
  }

  return (
    <section aria-label="Project canvas" className="canvas-surface">
      <header className="workbench-section-heading">
        <h2>{live ? "Backlog canvas" : "Read-only example"}</h2>
        <Badge icon="canvas">{live ? "Project tasks" : "Fixed example"}</Badge>
      </header>
      <p className="canvas-demo-note">
        {live
          ? "Arrows run prerequisite → dependent. Select a task to edit; move cards without changing tasks."
          : "Read-only example, not this project's system. Pan, zoom and move are available; content and connections cannot be edited."}
      </p>
      {layout.error ? (
        <div role="alert" className="flex flex-wrap gap-2 text-sm">
          <p>{layout.error}</p>
          <Button onClick={layout.retry} type="button">
            Retry layout
          </Button>
        </div>
      ) : null}
      {!layoutReady ? (
        <p role="status" className="text-sm text-copy-muted">
          {layout.error
            ? "Load the saved layout with Retry before moving or changing the view."
            : "Loading saved layout… Movement and view controls will be available when it finishes."}
        </p>
      ) : null}
      <div className="workbench-panel canvas-panel">
        <div className="canvas-toolbar">
          <div
            aria-label="Canvas boards"
            className="workbench-tab-strip canvas-board-tabs"
            role="tablist"
          >
            {sampleBoards.map((sample, index) => (
              <TabButton
                aria-controls={`${id}-panel-${sample.id}`}
                selected={boardId === sample.id}
                className="workbench-tab"
                id={`${id}-tab-${sample.id}`}
                key={sample.id}
                onClick={() => switchBoard(sample.id)}
                onKeyDown={(event) => tabKeyDown(event, index)}
                type="button"
              >
                {sample.title}
              </TabButton>
            ))}
          </div>
          <div aria-label="Canvas view controls" className="canvas-view-controls" role="group">
            <IconButton
              label="Zoom out"
              className="workbench-quiet"
              variant="ghost"
              icon="zoomOut"
              disabled={!layoutReady || board.viewport.zoom <= MIN_CANVAS_ZOOM}
              onClick={() => {
                void flow.current?.zoomOut().then(() => layout.movement(boardId));
              }}
              type="button"
            />
            <output
              aria-label="Canvas zoom"
              className="min-w-14 text-center text-sm tabular-nums text-foreground"
            >
              {Math.round(board.viewport.zoom * 100)}%
            </output>
            <IconButton
              label="Zoom in"
              className="workbench-quiet"
              variant="ghost"
              icon="zoomIn"
              disabled={!layoutReady || board.viewport.zoom >= MAX_CANVAS_ZOOM}
              onClick={() => {
                void flow.current?.zoomIn().then(() => layout.movement(boardId));
              }}
              type="button"
            />
            <Button
              className="workbench-quiet"
              variant="ghost"
              icon="fitView"
              disabled={!layoutReady}
              onClick={() =>
                void flow.current
                  ?.fitView({
                    padding: 0.15,
                    minZoom: MIN_CANVAS_ZOOM,
                    maxZoom: MAX_CANVAS_ZOOM,
                  })
                  .then(() => layout.movement(boardId))
              }
              type="button"
            >
              Fit view
            </Button>
          </div>
        </div>
        {live ? (
          <div className="canvas-author-toolbar flex flex-wrap gap-2 p-3">
            <Button
              icon="plus"
              variant="primary"
              disabled={!semanticEditsAllowed}
              onClick={() => backlog?.createTask()}
              type="button"
            >
              New task
            </Button>
            <Button
              disabled={!semanticEditsAllowed || !selectedTaskId}
              onClick={() => backlog?.createTask(selectedTaskId ?? undefined)}
              type="button"
            >
              Add dependent
            </Button>
            <Input
              aria-label="Find task by title or ID"
              placeholder="Find task by title or ID"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
            {search.trim() ? (
              <ul className="w-full max-h-40 overflow-y-auto" aria-label="Task search results">
                {snapshot?.tasks
                  .filter((task) =>
                    `${task.id} ${task.title}`.toLowerCase().includes(search.toLowerCase()),
                  )
                  .map((task) => (
                    <li key={task.id}>
                      <Button onClick={() => revealTask(task.id)} type="button">
                        {task.id} · {task.title}
                      </Button>
                    </li>
                  ))}
              </ul>
            ) : null}
          </div>
        ) : null}
        {live && backlog?.loadState === "error" ? (
          <p role="alert" className="p-3">
            Saved backlog cannot be displayed.{" "}
            <Button onClick={backlog.openMarkdown} type="button">
              Repair backlog Markdown
            </Button>
          </p>
        ) : live && backlog?.loadState === "loading" ? (
          <p role="status" className="p-3">
            Loading saved backlog…
          </p>
        ) : live && snapshot?.tasks.length === 0 ? (
          <p role="status" className="p-3">
            No saved tasks yet. Create a Draft task to start.
          </p>
        ) : null}
        {live && selectedEdge ? (
          <div className="flex flex-wrap items-center gap-2 p-3">
            <p className="text-sm">
              {selectedEdge.target} depends on {selectedEdge.source}
            </p>
            <Button
              disabled={
                !semanticEditsAllowed ||
                !(selectedEdgeTask?.status === "-" || selectedEdgeTask?.status === " ")
              }
              onClick={removeConnection}
              type="button"
            >
              Remove connection
            </Button>
          </div>
        ) : null}
        {live && edgeNotice ? (
          <p role="status" className="p-3 text-sm text-copy-muted">
            {edgeNotice}
          </p>
        ) : null}
        <div className="canvas-selection-toolbar">
          <label className="canvas-card-picker" htmlFor={`${id}-selection`}>
            {live ? "Select a task" : "Select an example card"}
            <Select
              className="canvas-card-select"
              id={`${id}-selection`}
              onChange={(event) => {
                const cardId = event.target.value;
                if (live) {
                  if (cardId) revealTask(cardId);
                  return;
                }
                onChange((current) =>
                  updateCanvasBoard(current, boardId, (value) => selectCanvasCard(value, cardId)),
                );
              }}
              value={selected?.id ?? ""}
            >
              <option value="">No card selected</option>
              {board.nodes.map((node) => (
                <option key={node.id} value={node.id}>
                  {node.data.content.title}
                </option>
              ))}
            </Select>
          </label>
          <div
            aria-describedby={`${id}-move-help`}
            aria-label="Move selected card with arrow keys"
            className="flex flex-wrap gap-1 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            onKeyDown={(event) => {
              if (
                event.target !== event.currentTarget ||
                event.altKey ||
                event.ctrlKey ||
                event.metaKey ||
                event.shiftKey
              )
                return;
              const direction = moves.find((item) => item.key === event.key);
              if (!direction || !selected) return;
              event.preventDefault();
              move(direction.dx, direction.dy);
            }}
            role="group"
            tabIndex={0}
          >
            {moves.map((direction) => (
              <IconButton
                label={`Move selected card ${direction.label}`}
                className="workbench-quiet"
                variant="ghost"
                icon={direction.icon}
                disabled={!selected || !layoutReady}
                key={direction.key}
                onClick={() => move(direction.dx, direction.dy)}
                type="button"
              />
            ))}
          </div>
        </div>
        <div
          className="canvas-board-panel"
          aria-labelledby={`${id}-tab-${boardId}`}
          id={`${id}-panel-${boardId}`}
          role="tabpanel"
        >
          <div
            aria-describedby={`${id}-move-help`}
            aria-label="Canvas viewport"
            className="card-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            onBlur={() => setSpacePan(false)}
            onKeyDown={(event) => {
              // Scoped keys only: never swallow Space in selects/buttons/editors,
              // or subscribe to window-level shortcuts while other UI is active.
              if (
                event.target !== event.currentTarget ||
                event.key !== " " ||
                event.altKey ||
                event.ctrlKey ||
                event.metaKey ||
                event.shiftKey
              )
                return;
              event.preventDefault();
              setSpacePan(true);
            }}
            onKeyUp={(event) => {
              if (event.key === " " && event.target === event.currentTarget) {
                event.preventDefault();
                setSpacePan(false);
              }
            }}
            onPointerDown={(event) => {
              if (
                event.target instanceof Element &&
                !event.target.closest(".canvas-text, button, input, select, textarea, a")
              ) {
                event.currentTarget.focus({ preventScroll: true });
              }
            }}
            role="group"
            tabIndex={0}
          >
            <ReactFlow<CanvasNode>
              key={boardId}
              colorMode={theme}
              defaultViewport={board.viewport}
              deleteKeyCode={null}
              disableKeyboardA11y
              edges={live && backlog?.loadState !== "ready" ? [] : edges}
              edgesFocusable={live}
              edgesReconnectable={live && semanticEditsAllowed}
              maxZoom={MAX_CANVAS_ZOOM}
              minZoom={MIN_CANVAS_ZOOM}
              multiSelectionKeyCode={null}
              nodes={live && backlog?.loadState !== "ready" ? [] : board.nodes}
              nodesConnectable={live && semanticEditsAllowed}
              nodesDraggable={layoutReady && !spacePan}
              nodesFocusable={false}
              nodeTypes={nodeTypes}
              noPanClassName={spacePan ? "canvas-no-pan" : "canvas-text"}
              onInit={(instance) => {
                flow.current = instance;
              }}
              onConnect={(connection) => connect(connection)}
              onReconnect={(edge, connection) => connect(connection, edge)}
              onEdgeClick={(_, edge) => setSelectedEdgeId(edge.id)}
              onNodeClick={(_, node) => {
                if (live) {
                  const task = snapshot?.tasks.find((item) => item.id === node.id);
                  if (task) backlog?.selectTask(task);
                }
              }}
              onNodeDragStop={() => {
                if (layoutReady) layout.movement(boardId);
              }}
              onMoveStart={(event) => {
                if (event && layoutReady) layout.movement(boardId, false);
              }}
              onMoveEnd={(event) => {
                if (event && layoutReady) layout.movement(boardId);
              }}
              onNodesChange={(changes) => {
                const positions = changes.filter(
                  (change) => change.type === "position" && change.position,
                );
                if (positions.length && layoutReady)
                  layout.movement(
                    boardId,
                    positions.every(
                      (change) => change.type === "position" && change.dragging !== true,
                    ),
                  );
                onChange((current) =>
                  updateCanvasBoard(current, boardId, (value) =>
                    changeCanvasNodes(
                      value,
                      changes.filter(
                        (change) =>
                          (layoutReady || change.type !== "position") &&
                          (!live || change.type !== "select"),
                      ),
                    ),
                  ),
                );
              }}
              onViewportChange={(viewport) =>
                layoutReady &&
                onChange((current) =>
                  updateCanvasBoard(current, boardId, (value) =>
                    changeCanvasViewport(value, viewport),
                  ),
                )
              }
              panActivationKeyCode={null}
              panOnDrag={layoutReady ? [0, 1] : false}
              panOnScroll={layoutReady}
              selectionKeyCode={null}
              selectionOnDrag={false}
              viewport={board.viewport}
              zoomActivationKeyCode={null}
              zoomOnDoubleClick={false}
              zoomOnPinch={layoutReady}
              zoomOnScroll={false}
            >
              <Background gap={24} size={1} />
            </ReactFlow>
          </div>
        </div>
        {sampleBoards
          .filter((sample) => sample.id !== boardId)
          .map((sample) => (
            <div
              aria-labelledby={`${id}-tab-${sample.id}`}
              hidden
              id={`${id}-panel-${sample.id}`}
              key={sample.id}
              role="tabpanel"
            />
          ))}
        <footer className="canvas-foot">
          <Disclosure
            className="canvas-controls-details"
            icon="info"
            title="Canvas controls and shortcuts"
          >
            <p className="mt-2 text-xs leading-6 text-copy-muted" id={`${id}-move-help`}>
              Select a card, then use move buttons or focus the move group and press arrow keys (20
              canvas units). Header drag moves cards; body text stays selectable. Pan by background
              drag, middle mouse or scrolling. Focus the canvas and hold Space to pan over cards;
              pinch to zoom. Moving a card changes its position, not its relationships.
            </p>
            <p className="text-xs text-copy-muted">
              Positions and viewport save separately from BACKLOG.md; selection and unsaved text
              remain session-local.
            </p>
          </Disclosure>
        </footer>
      </div>
    </section>
  );
}
