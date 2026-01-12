import { createContext, useContext, useState } from "react";
import type{ ColumnType } from "./types";
import { initialData } from "./mockData";

type KanbanContextType = {
  columns: ColumnType[];
  addCard: (columnId: string, title: string) => void;
  deleteCard: (columnId: string, cardId: string) => void;
  moveCard: (
    fromColumn: string,
    toColumn: string,
    cardId: string
  ) => void;
  updateCardTitle: (
    columnId: string,
    cardId: string,
    title: string
  ) => void;
};

const KanbanContext = createContext<KanbanContextType | null>(null);

export const KanbanProvider = ({ children }: { children: React.ReactNode }) => {
  const [columns, setColumns] = useState(initialData);

  const addCard = (columnId: string, title: string) => {
    setColumns(cols =>
      cols.map(col =>
        col.id === columnId
          ? { ...col, cards: [...col.cards, { id: crypto.randomUUID(), title }] }
          : col
      )
    );
  };

  const deleteCard = (columnId: string, cardId: string) => {
    setColumns(cols =>
      cols.map(col =>
        col.id === columnId
          ? { ...col, cards: col.cards.filter(c => c.id !== cardId) }
          : col
      )
    );
  };

  const updateCardTitle = (columnId: string, cardId: string, title: string) => {
    setColumns(cols =>
      cols.map(col =>
        col.id === columnId
          ? {
              ...col,
              cards: col.cards.map(c =>
                c.id === cardId ? { ...c, title } : c
              )
            }
          : col
      )
    );
  };

  const moveCard = (from: string, to: string, cardId: string) => {
    let movedCard: any;

    setColumns(cols =>
      cols.map(col => {
        if (col.id === from) {
          movedCard = col.cards.find(c => c.id === cardId);
          return { ...col, cards: col.cards.filter(c => c.id !== cardId) };
        }
        if (col.id === to && movedCard) {
          return { ...col, cards: [...col.cards, movedCard] };
        }
        return col;
      })
    );
  };

  return (
    <KanbanContext.Provider value={{ columns, addCard, deleteCard, moveCard, updateCardTitle }}>
      {children}
    </KanbanContext.Provider>
  );
};

export const useKanban = () => useContext(KanbanContext)!;
