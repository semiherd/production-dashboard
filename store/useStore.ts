import { create } from "zustand";

export type Role = "operator" | "engineer" | "manager" | "admin";

type User = { id: string; name: string; role: Role } | null;

type State = {
  user: User;
  token: string | null;
  sidebarOpen: boolean;
  setUser: (u: User) => void;
  setToken: (t: string | null) => void;
  toggleSidebar: () => void;
};

export const useStore = create<State>((set) => ({
  user: null,
  token: null,
  sidebarOpen: true,
  setUser: (user) => set({ user }),
  setToken: (token) => set({ token }),
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
}));
