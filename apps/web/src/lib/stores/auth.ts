import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export type UserRole = 'SE' | 'SO' | 'ASM' | 'RSM' | 'HEAD' | 'ADMIN';

export interface AppUser {
  id: string;
  phone: string;
  full_name: string;
  role: UserRole;
  avatar_url?: string;
  manager_id?: string;
  base_city?: string;
  auth_user_id?: string;
}

interface AuthState {
  user: AppUser | null;
  isLoading: boolean;
  isOnline: boolean;
  setUser: (user: AppUser | null) => void;
  setLoading: (loading: boolean) => void;
  setOnline: (online: boolean) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isLoading: true,
      isOnline: typeof navigator !== 'undefined' ? navigator.onLine : true,
      setUser: (user) => set({ user, isLoading: false }),
      setLoading: (isLoading) => set({ isLoading }),
      setOnline: (isOnline) => set({ isOnline }),
      logout: () => set({ user: null, isLoading: false }),
    }),
    {
      name: 'adalaj-auth',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ user: state.user }),
    }
  )
);
