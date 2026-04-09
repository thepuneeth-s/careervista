import { create } from "zustand";

type AppMode = "fitrank" | "talentlens";

type AppState = {
  mode: AppMode;
  setMode: (mode: AppMode) => void;
};

export const useAppStore = create<AppState>((set) => ({
  mode: "fitrank",
  setMode: (mode) => set({ mode }),
}));