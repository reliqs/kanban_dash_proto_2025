import axios from 'axios';

// All types defined directly in this file to avoid import issues

// User types
export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: string;
  updatedAt?: string;
}

// Workspace types
interface WorkspaceMember {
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
interface Column {
  id: string;
  name: string;
  boardId: string;
  position: number;
  createdAt: string;
  updatedAt: string;
  cards: Card[];
}

// Card types
interface Card {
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
interface WorkspacesResponse {
  workspaces: Workspace[];
}

interface WorkspaceResponse {
  workspace: Workspace;
}

interface BoardsResponse {
  boards: Board[];
}

interface BoardResponse {
  board: Board;
}

// Form types
interface CreateWorkspaceFormData {
  name: string;
  description?: string;
}

interface CreateBoardFormData {
  name: string;
  description?: string;
}

// Auth types

interface AuthResponse {
  message: string;
  user: User;
  accessToken: string;
}

interface LoginCredentials {
  email: string;
  password: string;
}

interface RegisterData {
  email: string;
  name: string;
  password: string;
}

// Form types are now defined locally in components that need them


class ApiClient {
  private client: any;
  private accessToken: string | null = null;
  private refreshPromise: Promise<void> | null = null;

  constructor() {
    this.client = axios.create({
      baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3001/api',
      withCredentials: true, // Important for refresh token cookies
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.setupInterceptors();
    this.loadStoredToken();
  }

  private loadStoredToken() {
    const token = localStorage.getItem('accessToken');
    if (token) {
      this.setToken(token);
    }
  }

  private setupInterceptors() {
    // Request interceptor to add auth token
    this.client.interceptors.request.use(
      (config: any) => {
        if (this.accessToken) {
          config.headers.Authorization = `Bearer ${this.accessToken}`;
        }
        return config;
      },
      (error: any) => Promise.reject(error)
    );

    // Response interceptor to handle token refresh
    this.client.interceptors.response.use(
      (response: any) => response,
      async (error: any) => {
        const originalRequest = error.config as any;

        if (error.response?.status === 401 && !originalRequest._retry) {
          originalRequest._retry = true;

          try {
            // Try to refresh the token
            if (!this.refreshPromise) {
              this.refreshPromise = this.refreshToken();
            }
            await this.refreshPromise;
            this.refreshPromise = null;

            // Retry the original request
            return this.client(originalRequest);
          } catch (refreshError) {
            // Refresh failed, redirect to login
            this.clearToken();
            window.location.href = '/login';
            return Promise.reject(refreshError);
          }
        }

        return Promise.reject(error);
      }
    );
  }

  setToken(token: string) {
    this.accessToken = token;
    localStorage.setItem('accessToken', token);
  }

  clearToken() {
    this.accessToken = null;
    localStorage.removeItem('accessToken');
  }

  // Auth endpoints
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const response = await this.client.post('/auth/login', credentials);
    this.setToken(response.data.accessToken);
    return response.data;
  }

  async register(data: RegisterData): Promise<AuthResponse> {
    const response = await this.client.post('/auth/register', data);
    this.setToken(response.data.accessToken);
    return response.data;
  }

  async logout(): Promise<void> {
    try {
      await this.client.post('/auth/logout');
    } finally {
      this.clearToken();
    }
  }

  async refreshToken(): Promise<void> {
    const response = await this.client.post('/auth/refresh');
    this.setToken(response.data.accessToken);
  }

  async getCurrentUser(): Promise<User> {
    const response = await this.client.get('/auth/me');
    return response.data.user;
  }

  async updateProfile(data: Partial<User>): Promise<User> {
    const response = await this.client.put('/auth/me', data);
    return response.data.user;
  }

  // Workspace endpoints
  async getWorkspaces(): Promise<WorkspacesResponse> {
    const response = await this.client.get('/workspaces');
    return response.data;
  }

  async getWorkspace(id: string): Promise<WorkspaceResponse> {
    const response = await this.client.get(`/workspaces/${id}`);
    return response.data;
  }

  async createWorkspace(data: CreateWorkspaceFormData): Promise<WorkspaceResponse> {
    const response = await this.client.post('/workspaces', data);
    return response.data;
  }

  async updateWorkspace(id: string, data: Partial<CreateWorkspaceFormData>): Promise<WorkspaceResponse> {
    const response = await this.client.put(`/workspaces/${id}`, data);
    return response.data;
  }

  async deleteWorkspace(id: string): Promise<void> {
    await this.client.delete(`/workspaces/${id}`);
  }

  async addWorkspaceMember(workspaceId: string, email: string): Promise<void> {
    await this.client.post(`/workspaces/${workspaceId}/members`, { email });
  }

  // Board endpoints
  async getBoards(workspaceId: string): Promise<BoardsResponse> {
    const response = await this.client.get(`/workspaces/${workspaceId}/boards`);
    return response.data;
  }

  async getBoard(id: string): Promise<BoardResponse> {
    const response = await this.client.get(`/boards/${id}`);
    return response.data;
  }

  async createBoard(workspaceId: string, data: CreateBoardFormData): Promise<BoardResponse> {
    const response = await this.client.post(`/workspaces/${workspaceId}/boards`, data);
    return response.data;
  }

  async updateBoard(id: string, data: Partial<CreateBoardFormData>): Promise<BoardResponse> {
    const response = await this.client.put(`/boards/${id}`, data);
    return response.data;
  }

  async deleteBoard(id: string): Promise<void> {
    await this.client.delete(`/boards/${id}`);
  }

  // Health check
  async healthCheck(): Promise<{ status: string; message: string }> {
    const response = await this.client.get('/health');
    return response.data;
  }
}

// Create a singleton instance
const apiClient = new ApiClient();
export default apiClient;