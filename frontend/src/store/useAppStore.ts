import { create } from 'zustand';

interface AppState {
  currentModelId: string | null;
  uploadedImages: File[];
  progressPercent: number;
  statusText: string;
  setModelId: (id: string) => void;
  setImages: (images: File[]) => void;
  setProgress: (percent: number, text: string) => void;
  reset: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  currentModelId: null,
  uploadedImages: [],
  progressPercent: 0,
  statusText: 'Waiting for upload...',
  
  setModelId: (id) => set({ currentModelId: id }),
  setImages: (images) => set({ uploadedImages: images }),
  setProgress: (percent, text) => set({ progressPercent: percent, statusText: text }),
  reset: () => set({ currentModelId: null, uploadedImages: [], progressPercent: 0, statusText: 'Waiting for upload...' }),
}));
