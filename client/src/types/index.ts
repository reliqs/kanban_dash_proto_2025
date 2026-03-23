// Types are now defined locally in components that need them


// Workspace types
export interface WorkspaceMember {
  userId: string;
  workspaceId: string;
  role: 'OWNER' | 'MEMBER';
  createdAt: string;
  user: User;
}

export interface Workspace {
  id: string;
  name: string;
  description?: string;
  ownerId: string;
  createdAt: string;
  updatedAt: string;
  owner: User;
  members: WorkspaceMember[];
  boards?: Board[];
  _count: {
    boards: number;
    members: number;
  };
}

// Board types
export interface Board {
  id: string;
  name: string;
  description?: string;
  workspaceId: string;
  createdAt: string;
  updatedAt: string;
  workspace?: {
    id: string;
    name: string;
  };
  columns?: Column[];
  _count?: {
    columns: number;
  };
}

// Column types
export interface Column {
  id: string;
  name: string;
  boardId: string;
  position: number;
  createdAt: string;
  updatedAt: string;
  cards: Card[];
}

// Card types
export interface Card {
  id: string;
  title: string;
  description?: string;
  columnId: string;
  position: number;
  assigneeId?: string;
  createdAt: string;
  updatedAt: string;
  assignee?: User;
}

// API Response types
export interface ApiResponse<T = any> {
  message?: string;
  error?: string;
  details?: any;
  data?: T;
}


export interface WorkspacesResponse {
  workspaces: Workspace[];
}

export interface WorkspaceResponse {
  workspace: Workspace;
}

export interface BoardsResponse {
  boards: Board[];
}

export interface BoardResponse {
  board: Board;
}


export interface CreateWorkspaceFormData {
  name: string;
  description?: string;
}

export interface CreateBoardFormData {
  name: string;
  description?: string;
}

// UI Component types
export interface LoadingState {
  isLoading: boolean;
  error: string | null;
}

export interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}