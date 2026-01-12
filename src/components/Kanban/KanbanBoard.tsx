import { useState } from "react";
import { mockColumns } from "./kanban.mock";
import type { ColumnType, CardType } from "./kanban.types";
import Column from "./Column";
import "./styles.css";

const KanbanBoard = () => {
  const [columns, setColumns] = useState<ColumnType[]>(mockColumns);

  const handleAddCard = (columnId: string) => {
    const title = window.prompt("Enter task name");
    if (!title || title.trim() === "") return;

    setColumns((prev) =>
      prev.map((col) =>
        col.id === columnId
          ? {
              ...col,
              cards: [
                ...col.cards,
                { id: Date.now().toString(), title: title.trim() }
              ]
            }
          : col
      )
    );
  };

  const handleDeleteCard = (columnId: string, cardId: string) => {
    setColumns((prev) =>
      prev.map((col) =>
        col.id === columnId
          ? {
              ...col,
              cards: col.cards.filter((c) => c.id !== cardId)
            }
          : col
      )
    );
  };

  const handleMoveCard = (fromColumnId: string, toColumnId: string, cardId: string) => {
    if (fromColumnId === toColumnId) return;

    setColumns((prev) => {
      let cardToMove: CardType | undefined;

      // Remove card from source column
      const updatedColumns = prev.map((col) => {
        if (col.id === fromColumnId) {
          const card = col.cards.find((c) => c.id === cardId);
          if (card) {
            cardToMove = card;
            return {
              ...col,
              cards: col.cards.filter((c) => c.id !== cardId)
            };
          }
        }
        return col;
      });

      // Add card to target column (preserving order)
      return updatedColumns.map((col) => {
        if (col.id === toColumnId && cardToMove) {
          return {
            ...col,
            cards: [...col.cards, cardToMove]
          };
        }
        return col;
      });
    });
  };

  const handleUpdateCardTitle = (columnId: string, cardId: string, newTitle: string) => {
    setColumns((prev) =>
      prev.map((col) =>
        col.id === columnId
          ? {
              ...col,
              cards: col.cards.map((card) =>
                card.id === cardId ? { ...card, title: newTitle } : card
              )
            }
          : col
      )
    );
  };

  return (
    <div className="board">
      {columns.map((column) => (
        <Column
          key={column.id}
          column={column}
          onAddCard={() => handleAddCard(column.id)}
          onDeleteCard={(cardId) => handleDeleteCard(column.id, cardId)}
          onMoveCard={(fromColumnId, cardId) =>
            handleMoveCard(fromColumnId, column.id, cardId)
          }
          onUpdateCardTitle={(cardId, newTitle) =>
            handleUpdateCardTitle(column.id, cardId, newTitle)
          }
        />
      ))}
    </div>
  );
};

export default KanbanBoard;

