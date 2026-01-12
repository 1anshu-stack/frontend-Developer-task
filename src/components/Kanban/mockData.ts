import type { ColumnType } from "./types";

export const initialData: ColumnType[] = [
  {
    id: "todo",
    title: "Todo",
    cards: [
      { id: "c1", title: "Understand requirements" },
      { id: "c2", title: "Design data models" }
    ]
  },
  {
    id: "in-progress",
    title: "In Progress",
    cards: [
      { id: "c3", title: "Build Kanban board UI" }
    ]
  },
  {
    id: "done",
    title: "Done",
    cards: [
      { id: "c4", title: "Project setup" }
    ]
  }
];
