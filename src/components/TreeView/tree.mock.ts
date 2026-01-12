import type { TreeNodeType } from "./tree.types";

// Simulate lazy loading - children are not loaded initially
export const mockTreeData: TreeNodeType[] = [
  {
    id: "1",
    name: "Root",
    childrenLoaded: false,
    children: undefined
  }
];

// Simulated API function for lazy loading
export const loadChildren = async (nodeId: string): Promise<TreeNodeType[]> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  // Return mock children based on node ID
  const childrenMap: Record<string, TreeNodeType[]> = {
    "1": [
      {
        id: "2",
        name: "Child 1",
        childrenLoaded: false,
        children: undefined
      },
      {
        id: "4",
        name: "Child 2",
        childrenLoaded: false,
        children: undefined
      },
      {
        id: "5",
        name: "Child 3",
        childrenLoaded: false,
        children: undefined
      }
    ],
    "2": [
      {
        id: "3",
        name: "Grand Child 1",
        childrenLoaded: false,
        children: undefined
      },
      {
        id: "6",
        name: "Grand Child 2",
        childrenLoaded: false,
        children: undefined
      }
    ],
    "4": [
      {
        id: "7",
        name: "Grand Child 3",
        childrenLoaded: false,
        children: undefined
      }
    ]
  };

  return childrenMap[nodeId] || [];
};

