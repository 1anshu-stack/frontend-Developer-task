import { useState, useEffect } from "react";
import type { TreeNodeType } from "./tree.types";
import { loadChildren } from "./tree.mock";
import "./styles.css";

type Props = {
  node: TreeNodeType;
  treeData: TreeNodeType[];
  setTreeData: React.Dispatch<React.SetStateAction<TreeNodeType[]>>;
  parentPath?: string[];
  depth?: number;
};

const TreeNode = ({ 
  node, 
  treeData, 
  setTreeData, 
  parentPath = [],
  depth = 0 
}: Props) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [nodeName, setNodeName] = useState(node.name);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [dropPosition, setDropPosition] = useState<"before" | "after" | "inside" | null>(null);

  const currentPath = [...parentPath, node.id];
  const hasChildren = node.children && node.children.length > 0;
  const canHaveChildren = node.childrenLoaded !== false; // undefined means can have children

  // Update nodeName when node.name changes externally
  useEffect(() => {
    setNodeName(node.name);
  }, [node.name]);

  // Load children lazily when expanded
  const handleExpand = async () => {
    if (!isExpanded && !node.childrenLoaded && canHaveChildren) {
      // Mark as loading
      updateNodeInTree((n) => 
        n.id === node.id ? { ...n, isLoading: true } : n
      );

      try {
        const children = await loadChildren(node.id);
        updateNodeInTree((n) =>
          n.id === node.id
            ? {
                ...n,
                children,
                childrenLoaded: true,
                isLoading: false
              }
            : n
        );
      } catch (error) {
        console.error("Error loading children:", error);
        updateNodeInTree((n) =>
          n.id === node.id ? { ...n, isLoading: false } : n
        );
      }
    }
    setIsExpanded(!isExpanded);
  };

  // Helper to update node in tree immutably
  const updateNodeInTree = (
    updater: (node: TreeNodeType) => TreeNodeType
  ) => {
    const updateRecursive = (nodes: TreeNodeType[]): TreeNodeType[] =>
      nodes.map((n) => {
        const updated = updater(n);
        return updated.children
          ? { ...updated, children: updateRecursive(updated.children) }
          : updated;
      });

    setTreeData(updateRecursive(treeData));
  };

  // Update node name
  const handleSaveEdit = () => {
    const trimmedName = nodeName.trim();
    if (trimmedName && trimmedName !== node.name) {
      updateNodeInTree((n) =>
        n.id === node.id ? { ...n, name: trimmedName } : n
      );
    } else {
      setNodeName(node.name);
    }
    setIsEditing(false);
  };

  // Add child node
  const handleAddChild = () => {
    const childName = prompt("Enter child name");
    if (!childName || !childName.trim()) return;

    const newChild: TreeNodeType = {
      id: Date.now().toString(),
      name: childName.trim(),
      childrenLoaded: false,
      children: undefined
    };

    updateNodeInTree((n) => {
      if (n.id === node.id) {
        return {
          ...n,
          children: [...(n.children || []), newChild],
          childrenLoaded: true
        };
      }
      return n;
    });

    if (!isExpanded) {
      setIsExpanded(true);
    }
  };

  // Delete node and its subtree
  const handleDeleteNode = () => {
    if (!window.confirm(`Delete "${node.name}" and all its children?`)) return;

    const removeNode = (nodes: TreeNodeType[]): TreeNodeType[] =>
      nodes
        .filter((n) => n.id !== node.id)
        .map((n) =>
          n.children ? { ...n, children: removeNode(n.children) } : n
        );

    setTreeData(removeNode(treeData));
  };

  // Drag handlers
  const handleDragStart = (e: React.DragEvent) => {
    setIsDragging(true);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData(
      "application/json",
      JSON.stringify({
        nodeId: node.id,
        nodeName: node.name,
        path: currentPath
      })
    );
  };

  const handleDragEnd = () => {
    setIsDragging(false);
    setDragOver(false);
    setDropPosition(null);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    e.dataTransfer.dropEffect = "move";

    setDragOver(true);

    // Determine drop position
    const rect = e.currentTarget.getBoundingClientRect();
    const y = e.clientY - rect.top;
    const height = rect.height;
    
    if (y < height / 3) {
      setDropPosition("before");
    } else if (y > (height * 2) / 3) {
      setDropPosition("after");
    } else {
      setDropPosition("inside");
    }
  };

  const handleDragLeave = (e: React.DragEvent) => {
    // Only clear if we're leaving the node entirely
    const relatedTarget = e.relatedTarget as HTMLElement;
    if (!e.currentTarget.contains(relatedTarget)) {
      setDragOver(false);
      setDropPosition(null);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Calculate drop position based on current mouse position
    const rect = e.currentTarget.getBoundingClientRect();
    const y = e.clientY - rect.top;
    const height = rect.height;
    let currentDropPosition: "before" | "after" | "inside" = "inside";
    
    if (y < height / 3) {
      currentDropPosition = "before";
    } else if (y > (height * 2) / 3) {
      currentDropPosition = "after";
    }
    
    setDragOver(false);
    setDropPosition(null);

    try {
      const data = JSON.parse(e.dataTransfer.getData("application/json"));
      const { nodeId: draggedNodeId, path: draggedPath } = data;

      // Don't allow dropping on itself or its descendants
      if (draggedPath.includes(node.id)) {
        return;
      }

      // Find the dragged node
      const findNode = (nodes: TreeNodeType[], id: string): TreeNodeType | null => {
        for (const n of nodes) {
          if (n.id === id) return n;
          if (n.children) {
            const found = findNode(n.children, id);
            if (found) return found;
          }
        }
        return null;
      };

      const draggedNode = findNode(treeData, draggedNodeId);
      if (!draggedNode) return;

      // Remove dragged node from its current position
      const removeNode = (nodes: TreeNodeType[]): TreeNodeType[] =>
        nodes
          .filter((n) => n.id !== draggedNodeId)
          .map((n) =>
            n.children ? { ...n, children: removeNode(n.children) } : n
          );

      let updatedTree = removeNode(treeData);

      // Insert based on drop position
      if (currentDropPosition === "before" || currentDropPosition === "after") {
        // Insert as sibling
        const insertSibling = (nodes: TreeNodeType[]): TreeNodeType[] => {
          const result: TreeNodeType[] = [];
          for (const n of nodes) {
            if (n.id === node.id) {
              if (currentDropPosition === "before") {
                result.push(draggedNode, n);
              } else {
                result.push(n, draggedNode);
              }
            } else {
              result.push(
                n.children
                  ? { ...n, children: insertSibling(n.children) }
                  : n
              );
            }
          }
          return result;
        };
        updatedTree = insertSibling(updatedTree);
      } else {
        // Insert as child
        const insertChild = (nodes: TreeNodeType[]): TreeNodeType[] =>
          nodes.map((n) =>
            n.id === node.id
              ? {
                  ...n,
                  children: [
                    ...(n.children || []),
                    { ...draggedNode, children: undefined }
                  ],
                  childrenLoaded: true
                }
              : n.children
              ? { ...n, children: insertChild(n.children) }
              : n
          );
        updatedTree = insertChild(updatedTree);
        if (!isExpanded) {
          setIsExpanded(true);
        }
      }

      setTreeData(updatedTree);
    } catch (error) {
      console.error("Error handling drop:", error);
    }
  };

  return (
    <div className="tree-node">
      <div
        className={`tree-node-content ${isDragging ? "dragging" : ""} ${dragOver ? "drag-over" : ""}`}
        draggable
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {dropPosition === "before" && (
          <div className="drop-indicator" style={{ position: "absolute", top: 0, left: 0, right: 0 }} />
        )}

        {(hasChildren || canHaveChildren) && (
          <button
            className="expand-button"
            onClick={handleExpand}
            aria-label={isExpanded ? "Collapse" : "Expand"}
          >
            {node.isLoading ? (
              <span className="loading-spinner" />
            ) : (
              <span className={`expand-icon ${isExpanded ? "expanded" : ""}`}>
                ▶
              </span>
            )}
          </button>
        )}

        {!hasChildren && !canHaveChildren && (
          <span style={{ width: 24, display: "inline-block" }} />
        )}

        {isEditing ? (
          <input
            className="node-input"
            value={nodeName}
            onChange={(e) => setNodeName(e.target.value)}
            onBlur={handleSaveEdit}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSaveEdit();
              } else if (e.key === "Escape") {
                setNodeName(node.name);
                setIsEditing(false);
              }
            }}
            autoFocus
          />
        ) : (
          <span
            className="node-name editable"
            onDoubleClick={() => setIsEditing(true)}
            title="Double-click to edit"
          >
            {node.name}
          </span>
        )}

        <div className="tree-actions">
          <button
            className="tree-button add-button"
            onClick={handleAddChild}
            title="Add child"
            aria-label="Add child node"
          >
            ＋
          </button>
          <button
            className="tree-button delete-button"
            onClick={handleDeleteNode}
            title="Delete"
            aria-label="Delete node"
          >
            🗑
          </button>
        </div>

        {dropPosition === "after" && (
          <div className="drop-indicator" style={{ position: "absolute", bottom: 0, left: 0, right: 0 }} />
        )}
      </div>

      {isExpanded && hasChildren && (
        <div>
          {node.children?.map((child) => (
            <TreeNode
              key={child.id}
              node={child}
              treeData={treeData}
              setTreeData={setTreeData}
              parentPath={currentPath}
              depth={depth + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default TreeNode;
