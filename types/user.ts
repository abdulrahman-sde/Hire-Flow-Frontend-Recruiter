export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  company: string;
  role: string;
  createdAt: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  loading: boolean;
}
