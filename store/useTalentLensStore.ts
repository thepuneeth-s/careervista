import { create } from "zustand";

type TalentLensState = {
  resumeText: string;
  setResumeText: (value: string) => void;
};

export const useTalentLensStore = create<TalentLensState>((set) => ({
  resumeText: "",
  setResumeText: (value) => set({ resumeText: value }),
}));