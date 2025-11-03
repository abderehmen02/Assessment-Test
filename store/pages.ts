import { create } from "zustand";

interface SelectedPagesStore {
  selectedPages: string[];
  setSelectedPages: (pages: string[]) => void;
}

export const useSelectedPages = create<SelectedPagesStore>((set) => ({
  selectedPages: [],
  setSelectedPages: (pages) => set({ selectedPages: pages }),
}));
