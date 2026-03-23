import React, { createContext, useContext, useEffect, useState } from 'react';
import apiClient from '../lib/api';
import { useAuth } from './AuthContext';

// Define all types directly in this file to avoid import issues
interface User {
  id: string;
  email: string;
  name: string;
  createdAt: string;
  updatedAt?: string;
}

interface WorkspaceMember {
  userId: string;
  workspaceId: string;
  role: 'OWNER' | 'MEMBER';
  createdAt: string;
  user: User;
}

interface Workspace {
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

interface Board {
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
  columns?: any[];
  _count?: {
    columns: number;
  };
}

interface WorkspaceContextType {
  workspaces: Workspace[];
  boards: Board[];
  currentWorkspace: Workspace | null;
  currentBoard: Board | null;
  isLoading: boolean;
  error: string | null;
  fetchWorkspaces: () => Promise<void>;
  fetchBoards: (workspaceId: string) => Promise<void>;
  setCurrentWorkspace: (workspace: Workspace | null) => void;
  setCurrentBoard: (board: Board | null) => void;
  createWorkspace: (name: string, description?: string) => Promise<Workspace>;
  updateWorkspace: (id: string, data: { name: string }) => Promise<void>;
  deleteWorkspace: (id: string) => Promise<void>;
  createBoard: (workspaceId: string, name: string, description?: string) => Promise<Board>;
}

const WorkspaceContext = createContext<WorkspaceContextType | null>(null);

export const useWorkspace = () => {
  const context = useContext(WorkspaceContext);
  if (!context) {
    throw new Error('useWorkspace must be used within a WorkspaceProvider');
  }
  return context;
};

interface WorkspaceProviderProps {
  children: React.ReactNode;
}

export const WorkspaceProvider: React.FC<WorkspaceProviderProps> = ({ children }) => {
  const [workspaces, setWorkspaces] = useState<Workspace[]>([]);
  const [boards, setBoards] = useState<Board[]>([]);
  const [currentWorkspace, setCurrentWorkspaceState] = useState<Workspace | null>(null);
  const [currentBoard, setCurrentBoardState] = useState<Board | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { isAuthenticated } = useAuth();

  // Fetch workspaces when user is authenticated
  useEffect(() => {
    if (isAuthenticated) {
      fetchWorkspaces();
    } else {
      // Clear state when user logs out
      setWorkspaces([]);
      setBoards([]);
      setCurrentWorkspaceState(null);
      setCurrentBoardState(null);
    }
  }, [isAuthenticated]);

  // Fetch boards when current workspace changes
  useEffect(() => {
    if (currentWorkspace) {
      fetchBoards(currentWorkspace.id);
    } else {
      setBoards([]);
    }
  }, [currentWorkspace]);

  const fetchWorkspaces = async (): Promise<void> => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await apiClient.getWorkspaces();
      setWorkspaces(response.workspaces);

      // Set first workspace as current if none is selected
      if (!currentWorkspace && response.workspaces.length > 0) {
        setCurrentWorkspaceState(response.workspaces[0]);
      }
    } catch (err) {
      setError('Failed to fetch workspaces');
      console.error('Failed to fetch workspaces:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchBoards = async (workspaceId: string): Promise<void> => {
    try {
      setError(null);
      const response = await apiClient.getBoards(workspaceId);
      setBoards(response.boards);
    } catch (err) {
      setError('Failed to fetch boards');
      console.error('Failed to fetch boards:', err);
    }
  };

  const setCurrentWorkspace = (workspace: Workspace | null) => {
    setCurrentWorkspaceState(workspace);
    // Clear current board when switching workspaces
    setCurrentBoardState(null);
    
    // Store in localStorage for persistence
    if (workspace) {
      localStorage.setItem('currentWorkspaceId', workspace.id);
    } else {
      localStorage.removeItem('currentWorkspaceId');
    }
  };

  const setCurrentBoard = (board: Board | null) => {
    setCurrentBoardState(board);
    
    // Store in localStorage for persistence
    if (board) {
      localStorage.setItem('currentBoardId', board.id);
    } else {
      localStorage.removeItem('currentBoardId');
    }
  };

  const createWorkspace = async (name: string, description?: string): Promise<Workspace> => {
    try {
      setError(null);
      const response = await apiClient.createWorkspace({ name, description });
      const newWorkspace = response.workspace;
      
      setWorkspaces(prev => [...prev, newWorkspace]);
      setCurrentWorkspaceState(newWorkspace);
      
      return newWorkspace;
    } catch (err) {
      setError('Failed to create workspace');
      console.error('Failed to create workspace:', err);
      throw err;
    }
  };

  const updateWorkspace = async (id: string, data: { name: string }): Promise<void> => {
    try {
      setError(null);
      const response = await apiClient.updateWorkspace(id, data);
      const updatedWorkspace = response.workspace;
      
      setWorkspaces(prev =>
        prev.map(ws => (ws.id === id ? updatedWorkspace : ws))
      );
      
      if (currentWorkspace?.id === id) {
        setCurrentWorkspaceState(updatedWorkspace);
      }
    } catch (err) {
      setError('Failed to update workspace');
      console.error('Failed to update workspace:', err);
      throw err;
    }
  };

  const deleteWorkspace = async (id: string): Promise<void> => {
    try {
      setError(null);
      await apiClient.deleteWorkspace(id);
      
      setWorkspaces(prev => prev.filter(ws => ws.id !== id));
      
      if (currentWorkspace?.id === id) {
        // Set first remaining workspace as current
        const remainingWorkspaces = workspaces.filter(ws => ws.id !== id);
        setCurrentWorkspaceState(remainingWorkspaces[0] || null);
      }
    } catch (err) {
      setError('Failed to delete workspace');
      console.error('Failed to delete workspace:', err);
      throw err;
    }
  };

  const createBoard = async (workspaceId: string, name: string, description?: string): Promise<Board> => {
    try {
      setError(null);
      const response = await apiClient.createBoard(workspaceId, { name, description });
      const newBoard = response.board;
      
      // Add to boards list
      setBoards(prev => [...prev, newBoard]);
      
      // Update workspace boards count
      setWorkspaces(prev =>
        prev.map(ws =>
          ws.id === workspaceId
            ? { ...ws, _count: { ...ws._count, boards: ws._count.boards + 1 } }
            : ws
        )
      );
      
      return newBoard;
    } catch (err) {
      setError('Failed to create board');
      console.error('Failed to create board:', err);
      throw err;
    }
  };

  const value: WorkspaceContextType = {
    workspaces,
    boards,
    currentWorkspace,
    currentBoard,
    isLoading,
    error,
    fetchWorkspaces,
    fetchBoards,
    setCurrentWorkspace,
    setCurrentBoard,
    createWorkspace,
    updateWorkspace,
    deleteWorkspace,
    createBoard,
  };

  return <WorkspaceContext.Provider value={value}>{children}</WorkspaceContext.Provider>;
};