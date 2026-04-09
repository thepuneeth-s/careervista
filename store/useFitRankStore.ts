import { create } from "zustand";

type FitRankState = {
  jobDescription: string;
  setJobDescription: (value: string) => void;
};

export const useFitRankStore = create<FitRankState>((set) => ({
  jobDescription: "",
  setJobDescription: (value) => set({ jobDescription: value }),
}));