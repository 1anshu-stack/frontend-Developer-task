import { useState } from "react";
import type { TreeNodeType } from "./tree.types";
import { mockTreeData } from "./tree.mock";
import TreeNode from "./TreeNode";
import "./styles.css";

const TreeView = () => {
  const [treeData, setTreeData] = useState<TreeNodeType[]>(mockTreeData);

  return (
    <div className="tree-view">
      {treeData.map((node) => (
        <TreeNode
          key={node.id}
          node={node}
          treeData={treeData}
          setTreeData={setTreeData}
        />
      ))}
    </div>
  );
};

export default TreeView;
