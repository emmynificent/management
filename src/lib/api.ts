const API_BASE_URL = "http://localhost:5270/api"; // Update with your .NET API URL

interface ApiError {
  message: string;
  errors?: Record<string, string[]>;
}

class ApiClient {
  private getAuthHeader(): HeadersInit {
    const token = localStorage.getItem("token");
    return token ? { Authorization: `Bearer ${token}` } : {};
  }

  private async handleResponse<T>(response: Response): Promise<T> {
    if (!response.ok) {
      const error: ApiError = await response.json().catch(() => ({
        message: "An error occurred",
      }));
      throw new Error(error.message || `HTTP error! status: ${response.status}`);
    }
    return response.json();
  }

  async get<T>(endpoint: string): Promise<T> {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        ...this.getAuthHeader(),
      },
    });
    return this.handleResponse<T>(response);
  }

  async post<T>(endpoint: string, data: any): Promise<T> {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...this.getAuthHeader(),
      },
      body: JSON.stringify(data),
    });
    return this.handleResponse<T>(response);
  }

  async put<T>(endpoint: string, data: any): Promise<T> {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        ...this.getAuthHeader(),
      },
      body: JSON.stringify(data),
    });
    return this.handleResponse<T>(response);
  }

  async delete<T>(endpoint: string): Promise<T> {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: "DELETE",
      headers: {
        ...this.getAuthHeader(),
      },
    });
    return this.handleResponse<T>(response);
  }
}

export const api = new ApiClient();

// Auth API
export const authApi = {
  login: (email: string, password: string) =>
    api.post<{ token: string }>("/Auth/login", { email, password }),
  
  register: (username: string, email: string, password: string) =>
    api.post<{ message: string }>("/Auth/register", { username, email, password }),
  
  logout: () => {
    localStorage.removeItem("token");
  },
};

// Projects API
export interface Project {
  id: string;
  name: string;
  description: string;
  createdAt: string;
  status: string;
}

export const projectsApi = {
  getAll: () => api.get<Project[]>("/Project"),
  getById: (id: string) => api.get<Project>(`/Project/${id}`),
  create: (data: Omit<Project, "id" | "createdAt">) => api.post<Project>("/Project", data),
  update: (id: string, data: Partial<Project>) => api.put<Project>(`/Project/${id}`, data),
  delete: (id: string) => api.delete(`/Project/${id}`),
};

// Work Items API
export interface WorkItem {
  id: string;
  title: string;
  description: string;
  status: string;
  priority: string;
  projectId: string;
  assignedTo?: string;
  dueDate?: string;
  createdAt: string;
}

export const workItemsApi = {
  getAll: () => api.get<WorkItem[]>("/WorkItem"),
  getById: (id: string) => api.get<WorkItem>(`/WorkItem/${id}`),
  getByProject: (projectId: string) => api.get<WorkItem[]>(`/WorkItem/project/${projectId}`),
  create: (data: Omit<WorkItem, "id" | "createdAt">) => api.post<WorkItem>("/WorkItem", data),
  update: (id: string, data: Partial<WorkItem>) => api.put<WorkItem>(`/WorkItem/${id}`, data),
  delete: (id: string) => api.delete(`/WorkItem/${id}`),
};

// User API
export interface User {
  id: string;
  username: string;
  email: string;
}

export const userApi = {
  getCurrentUser: () => api.get<User>("/User/me"),
  updateProfile: (data: Partial<User>) => api.put<User>("/User/profile", data),
};
