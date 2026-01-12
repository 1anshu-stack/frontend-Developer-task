export type TreeNodeType = {
  id: string;
  name: string;
  children?: TreeNodeType[];
  // For lazy loading
  childrenLoaded?: boolean;
  isLoading?: boolean;
};
  