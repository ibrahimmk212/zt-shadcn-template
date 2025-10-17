import { create } from "zustand";

interface UIState {
  darkMode: boolean;
  sidebarOpen: boolean; // desktop sidebar
  mobileSidebarOpen: boolean; // mobile sidebar
  toggleDarkMode: () => void;
  toggleSidebar: () => void;
  toggleMobileSidebar: () => void;
  closeMobileSidebar: () => void;
}

const getInitialDarkMode = (): boolean => {
  if (typeof window === "undefined") return false;
  const stored = localStorage.getItem("darkMode");
  return stored ? JSON.parse(stored) : false;
};

export const useUIStore = create<UIState>((set) => ({
  darkMode: getInitialDarkMode(),
  sidebarOpen: true,
  mobileSidebarOpen: false,
  toggleDarkMode: () =>
    set((state) => {
      const newDarkMode = !state.darkMode;
      localStorage.setItem("darkMode", JSON.stringify(newDarkMode));
      return { darkMode: newDarkMode };
    }),
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  toggleMobileSidebar: () =>
    set((s) => ({ mobileSidebarOpen: !s.mobileSidebarOpen })),
  closeMobileSidebar: () => set({ mobileSidebarOpen: false }),
}));
