// Fixed, read-only examples; none of this content describes the selected project.
export type SampleCardContent = { id: string; title: string; body: string; footer: string };
export const sampleCards: Record<string, SampleCardContent> = Object.fromEntries(
  [
    [
      "ingest",
      "Ingest orders",
      "Receive daily CSV exports and webhook events.",
      "Source · sales systems",
    ],
    [
      "validate",
      "Validate & normalize",
      "Check required fields, deduplicate order IDs and normalize timestamps.",
      "Transformation · invalid rows quarantined",
    ],
    [
      "warehouse",
      "Store curated orders",
      "Load the validated dataset into a reporting warehouse.",
      "Storage · curated tables",
    ],
    [
      "report",
      "Refresh reports",
      "Publish the daily revenue and fulfilment views.",
      "Consumer · reporting",
    ],
    ["request", "Request received", "A customer submits a return request.", "Start"],
    [
      "review",
      "Eligible for return?",
      "Check the purchase date and item condition.",
      "Decision · yes / no",
    ],
    [
      "approve",
      "Approve & issue label",
      "Send return instructions and reserve the refund.",
      "Yes branch",
    ],
    [
      "decline",
      "Explain alternative",
      "Send the reason and offer support or an exchange.",
      "No branch",
    ],
    ["close", "Close request", "Record the outcome and notify the customer.", "End"],
  ].map(([id, title, body, footer]) => [id, { id, title, body, footer }]),
);

export const sampleBoards = [
  { id: "backlog", title: "Backlog", cardIds: [] as string[] },
  {
    id: "dataflow",
    title: "Data Flow / ETL",
    cardIds: ["ingest", "validate", "warehouse", "report"],
  },
  {
    id: "activity",
    title: "Activity / Flowchart",
    cardIds: ["request", "review", "approve", "decline", "close"],
  },
];
export type SampleRelation = { parent: string; child: string };
export const sampleHierarchy: Record<string, SampleRelation[]> = {
  dataflow: [
    { parent: "ingest", child: "validate" },
    { parent: "validate", child: "warehouse" },
    { parent: "warehouse", child: "report" },
  ],
  activity: [
    { parent: "request", child: "review" },
    { parent: "review", child: "approve" },
    { parent: "review", child: "decline" },
    { parent: "approve", child: "close" },
    { parent: "decline", child: "close" },
  ],
};
export const sampleLayouts: Record<
  string,
  {
    positions: Record<string, { x: number; y: number }>;
    viewport: { x: number; y: number; zoom: number };
  }
> = {
  backlog: { positions: {}, viewport: { x: 40, y: 40, zoom: 0.8 } },
  dataflow: {
    positions: {
      ingest: { x: 0, y: 0 },
      validate: { x: 380, y: 0 },
      warehouse: { x: 760, y: 0 },
      report: { x: 1140, y: 0 },
    },
    viewport: { x: 40, y: 80, zoom: 0.7 },
  },
  activity: {
    positions: {
      request: { x: 0, y: 130 },
      review: { x: 380, y: 130 },
      approve: { x: 760, y: 0 },
      decline: { x: 760, y: 260 },
      close: { x: 1140, y: 130 },
    },
    viewport: { x: 40, y: 40, zoom: 0.7 },
  },
};
