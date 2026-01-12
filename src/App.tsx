import TreeView from "./components/TreeView/TreeView";
import KanbanBoard from "./components/Kanban/KanbanBoard";
import "./index.css";

function App() {
  return (
    <div
      style={{
        maxWidth: "1400px",
        margin: "0 auto",
        padding: "40px 24px",
        minHeight: "100vh"
      }}
    >
      <header style={{ marginBottom: "48px", textAlign: "center" }}>
        <h1 style={{ 
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          marginBottom: "8px"
        }}>
          Frontend Assignment
        </h1>
        <p style={{ 
          color: "var(--text-secondary)", 
          fontSize: "16px",
          margin: 0
        }}>
          Interactive Tree View & Kanban Board
        </p>
      </header>

      <section
        style={{
          background: "var(--bg-primary)",
          padding: "32px",
          borderRadius: "var(--radius-lg)",
          marginBottom: "32px",
          boxShadow: "var(--shadow-lg)",
          border: "1px solid var(--border)"
        }}
      >
        <div style={{ 
          display: "flex", 
          alignItems: "center", 
          gap: "12px",
          marginBottom: "24px",
          paddingBottom: "16px",
          borderBottom: "2px solid var(--bg-tertiary)"
        }}>
          <div style={{
            width: "4px",
            height: "24px",
            background: "linear-gradient(180deg, var(--primary), var(--success))",
            borderRadius: "2px"
          }} />
          <h2 style={{ margin: 0 }}>Tree View</h2>
        </div>
        <TreeView />
      </section>

      <section
        style={{
          background: "var(--bg-primary)",
          padding: "32px",
          borderRadius: "var(--radius-lg)",
          boxShadow: "var(--shadow-lg)",
          border: "1px solid var(--border)"
        }}
      >
        <div style={{ 
          display: "flex", 
          alignItems: "center", 
          gap: "12px",
          marginBottom: "24px",
          paddingBottom: "16px",
          borderBottom: "2px solid var(--bg-tertiary)"
        }}>
          <div style={{
            width: "4px",
            height: "24px",
            background: "linear-gradient(180deg, var(--primary), var(--success))",
            borderRadius: "2px"
          }} />
          <h2 style={{ margin: 0 }}>Kanban Board</h2>
        </div>
        <KanbanBoard />
      </section>
    </div>
  );
}


export default App;
