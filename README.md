# Frontend Assignment - Interactive Components

A modern React + TypeScript application featuring two fully interactive components: a **Tree View** with drag-and-drop and lazy loading, and a **Kanban Board** with card management and drag-and-drop functionality.

## 🚀 Features

### Tree View Component
- ✅ **Expand/Collapse Nodes** - Toggle parent nodes with smooth animations
- ✅ **Add New Node** - Add child nodes to any parent with input prompt
- ✅ **Remove Node** - Delete nodes and their entire subtree with confirmation
- ✅ **Drag & Drop Support** - Reorder nodes within the same level and move nodes across different parents
- ✅ **Lazy Loading** - Load child nodes only when parent is expanded (simulated API call)
- ✅ **Edit Node Name** - Inline editing on double-click with save/cancel functionality
- ✅ **Hierarchy Integrity** - Prevents dropping nodes on themselves or their descendants

### Kanban Board Component
- ✅ **Add/Delete Cards** - Add new cards to any column and delete existing cards
- ✅ **Move Cards Between Columns** - Drag and drop cards across lists with visual feedback
- ✅ **Preserve Card Order** - Maintains card order within each column
- ✅ **Editable Card Title** - Inline editing of card text on double-click
- ✅ **Responsive Layout** - Works smoothly on desktop and mobile (columns stack on small screens)

## 🛠️ Tech Stack

- **React 19.2.0** - UI library
- **TypeScript 5.9.3** - Type safety
- **Vite 7.2.4** - Build tool and dev server
- **HTML5 Drag & Drop API** - Native drag-and-drop (no external libraries)
- **CSS3** - Modern styling with CSS variables, gradients, and animations

## 📦 Installation

### Prerequisites
- Node.js 18+ and npm/yarn

### Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd frontend-test
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 🎯 Usage

### Tree View

1. **Expand/Collapse**: Click the expand icon (▶) next to parent nodes
2. **Add Child**: Click the ➕ button to add a child node
3. **Edit Name**: Double-click any node name to edit inline
4. **Delete Node**: Click the 🗑 button to delete a node and its subtree
5. **Drag & Drop**: 
   - Drag a node to reorder it within the same level
   - Drop before/after another node to insert as sibling
   - Drop on a parent node to move as child
6. **Lazy Loading**: Children load automatically when you expand a node (500ms simulated delay)

### Kanban Board

1. **Add Card**: Click the "+ Add Card" button in any column
2. **Edit Card**: Double-click a card title to edit inline
3. **Delete Card**: Click the 🗑 button on any card
4. **Move Card**: Drag and drop cards between columns
5. **Visual Feedback**: See drop indicators and hover effects during drag operations

## 📁 Project Structure

```
frontend-test/
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── Kanban/
│   │   │   ├── Card.tsx           # Card component with drag & drop
│   │   │   ├── Column.tsx        # Column component
│   │   │   ├── KanbanBoard.tsx   # Main Kanban board component
│   │   │   ├── kanban.mock.ts    # Mock data
│   │   │   ├── kanban.types.ts   # TypeScript types
│   │   │   ├── styles.css        # Kanban styles
│   │   │   └── types.ts          # Additional types
│   │   └── TreeView/
│   │       ├── TreeNode.tsx       # Tree node component
│   │       ├── TreeView.tsx       # Main tree view component
│   │       ├── tree.mock.ts      # Mock data with lazy loading
│   │       ├── tree.types.ts     # TypeScript types
│   │       └── styles.css        # Tree view styles
│   ├── App.tsx                    # Main app component
│   ├── index.css                 # Global styles
│   └── main.tsx                  # Entry point
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## 🎨 Design Features

- **Modern UI** - Clean, professional design with smooth animations
- **CSS Variables** - Consistent theming throughout the application
- **Responsive Design** - Mobile-first approach with breakpoints
- **Visual Feedback** - Hover states, transitions, and drag indicators
- **Accessibility** - Proper ARIA labels and keyboard navigation support

## 🧪 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Code Quality

- TypeScript for type safety
- ESLint for code quality
- Component-based architecture
- Immutable state updates
- Clean separation of concerns

## 📋 Requirements Checklist

### Tree View Requirements ✅
- [x] Expand/Collapse nodes with icon changes
- [x] Add new child nodes
- [x] Remove nodes with confirmation
- [x] Drag & drop for reordering and moving
- [x] Lazy loading with async simulation
- [x] Inline editing of node names
- [x] React + TypeScript
- [x] Clean component structure
- [x] Minimal external dependencies

### Kanban Board Requirements ✅
- [x] Add/Delete cards
- [x] Move cards between columns
- [x] Preserve card order
- [x] Editable card titles
- [x] Responsive layout
- [x] React + TypeScript
- [x] Clean state management
- [x] HTML5 Drag & Drop
- [x] Proper component structure (Board → Column → Card)

## 🚢 Build & Deploy

### Build for Production

```bash
npm run build
```

The build output will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

### Deploy

The `dist/` folder can be deployed to any static hosting service:
- Vercel
- Netlify
- GitHub Pages
- AWS S3
- Any static file server

## 🎯 Key Implementation Details

### State Management
- **Tree View**: Lifted state to `TreeView` component, passed down via props
- **Kanban Board**: Local state in `KanbanBoard` component with handlers
- Both use React hooks (`useState`) for state management

### Drag & Drop
- Implemented using native HTML5 Drag & Drop API
- No external libraries required
- Custom drop zone detection (before/after/inside)
- Visual feedback during drag operations

### Lazy Loading
- Simulated API call with 500ms delay
- Loading spinner during fetch
- Children only loaded when parent is expanded
- Async/await pattern for clean code

### Type Safety
- Full TypeScript coverage
- Proper type definitions for all data structures
- Type-safe event handlers and props

## 📝 Notes

- All components are fully reusable and self-contained
- Mock data is provided for both components
- The UI is designed to be modern and professional
- All interactions have smooth animations and transitions
- The codebase follows React best practices

## 👤 Author

Frontend Assignment - Interactive Components

## 📄 License

This project is private and for assignment purposes.

---

**Built with ❤️ using React, TypeScript, and Vite**
