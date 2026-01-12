import { useState, useEffect } from "react";
import type { CardType } from "./kanban.types";

type Props = {
  card: CardType;
  columnId: string;
  onDelete: () => void;
  onUpdateTitle: (newTitle: string) => void;
};

const Card = ({ card, columnId, onDelete, onUpdateTitle }: Props) => {
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(card.title);

  // Update text when card title changes externally
  useEffect(() => {
    setText(card.title);
  }, [card.title]);

  const handleSave = () => {
    const trimmedTitle = text.trim();
    if (trimmedTitle && trimmedTitle !== card.title) {
      onUpdateTitle(trimmedTitle);
    } else if (!trimmedTitle) {
      setText(card.title); // Reset if empty
    }
    setEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSave();
    } else if (e.key === "Escape") {
      setText(card.title);
      setEditing(false);
    }
  };

  const handleDragStart = (e: React.DragEvent) => {
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData(
      "card",
      JSON.stringify({ cardId: card.id, fromColumnId: columnId })
    );
    e.currentTarget.classList.add("dragging");
  };

  const handleDragEnd = (e: React.DragEvent) => {
    e.currentTarget.classList.remove("dragging");
  };

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      className="card"
    >
      <div className="card-content">
        {editing ? (
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onBlur={handleSave}
            onKeyDown={handleKeyDown}
            className="card-input"
            autoFocus
          />
        ) : (
          <span 
            onDoubleClick={() => setEditing(true)}
            className="card-title"
            title="Double-click to edit"
          >
            {card.title}
          </span>
        )}
      </div>
      <button 
        onClick={onDelete} 
        className="delete-button"
        title="Delete card"
        aria-label="Delete card"
      >
        🗑
      </button>
    </div>
  );
};

export default Card;
