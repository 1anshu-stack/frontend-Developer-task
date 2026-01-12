import type { ColumnType } from "./kanban.types";

export const mockColumns: ColumnType[] = [
  { id: "todo", title: "Todo", cards: [] },
  { id: "progress", title: "In Progress", cards: [] },
  { id: "done", title: "Done", cards: [] }
];
