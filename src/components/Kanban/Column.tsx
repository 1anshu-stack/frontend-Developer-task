import Card from "./Card";
import type { ColumnType } from "./kanban.types";

type Props = {
  column: ColumnType;
  onAddCard: () => void;
  onDeleteCard: (cardId: string) => void;
  onMoveCard: (fromColumnId: string, cardId: string) => void;
  onUpdateCardTitle: (cardId: string, newTitle: string) => void;
};

const Column = ({ column, onAddCard, onDeleteCard, onMoveCard, onUpdateCardTitle }: Props) => {
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.currentTarget.classList.add("drag-over");
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.currentTarget.classList.remove("drag-over");
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.currentTarget.classList.remove("drag-over");
    
    try {
      const data = JSON.parse(e.dataTransfer.getData("card"));
      const { cardId, fromColumnId } = data;
      
      if (fromColumnId !== column.id) {
        onMoveCard(fromColumnId, cardId);
      }
    } catch (error) {
      console.error("Error parsing drag data:", error);
    }
  };

  return (
    <div
      className="column"
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <h3>{column.title}</h3>
      <button onClick={onAddCard} className="add-button">
        + Add Card
      </button>

      <div className="cards-container">
        {column.cards.map(card => (
          <Card 
            key={card.id} 
            card={card} 
            columnId={column.id}
            onDelete={() => onDeleteCard(card.id)}
            onUpdateTitle={(newTitle) => onUpdateCardTitle(card.id, newTitle)}
          />
        ))}
      </div>
    </div>
  );
};

export default Column;
