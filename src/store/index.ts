import { create } from 'zustand';
import { UserRole } from '@/types';

interface AuthState {
  user: {
    id: string;
    email: string;
    name: string;
    role: UserRole;
    avatar?: string;
  } | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (token: string, user: AuthState['user']) => void;
  logout: () => void;
  setUser: (user: AuthState['user']) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,

  login: (token: string, user: AuthState['user']) => {
    set({
      token,
      user,
      isAuthenticated: true,
    });
    if (typeof window !== 'undefined') {
      localStorage.setItem('authToken', token);
    }
  },

  logout: () => {
    set({
      token: null,
      user: null,
      isAuthenticated: false,
    });
    if (typeof window !== 'undefined') {
      localStorage.removeItem('authToken');
      localStorage.removeItem('userRole');
    }
  },

  setUser: (user: AuthState['user']) => {
    set({ user });
  },
}));

/**
 * Dashboard state management
 */
interface DashboardState {
  sidebarOpen: boolean;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
}

export const useDashboardStore = create<DashboardState>((set) => ({
  sidebarOpen: true,
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setSidebarOpen: (open: boolean) => set({ sidebarOpen: open }),
}));
