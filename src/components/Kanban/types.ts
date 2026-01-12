// Represents a single task card
export type CardType = {
    id: string;
    title: string;
  };
  
  // Represents a column (Todo / In Progress / Done)
  export type ColumnType = {
    id: string;
    title: string;
    cards: CardType[];
  };
  