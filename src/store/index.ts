import { create } from 'zustand';

export interface SubtitleInterval {
  id: string;
  startTime: number;
  endTime: number;
  enText: string;
  esText: string;
}

export interface VideoItem {
  id: string;
  youtubeId: string;
  title: string;
  image: string;
  duration: string;
  date: string;
  progress: number;
  intervals: SubtitleInterval[];
}

export interface SavedPhrase {
  id: string;
  videoId: string;
  videoTitle: string;
  intervalId: string;
  phrase: string;
  translation: string;
  startTime: number;
  endTime: number;
  notes: string;
  grammar: string;
  examples: string;
  status: 'pending' | 'learned';
  isFavorite: boolean;
  nextReview: number;
}

interface AppState {
  videos: VideoItem[];
  savedPhrases: SavedPhrase[];
  addVideo: (video: Omit<VideoItem, 'id'>) => void;
  removeVideo: (id: string) => void;
  addSavedPhrase: (phrase: Omit<SavedPhrase, 'id'>) => void;
  updateSavedPhrase: (id: string, updates: Partial<SavedPhrase>) => void;
  removeSavedPhrase: (id: string) => void;
}

const generateId = () => Math.random().toString(36).substring(2, 9);

export const useAppStore = create<AppState>((set) => ({
  videos: [],
  savedPhrases: [],
  addVideo: (video) => set((state) => ({
    videos: [{ ...video, id: generateId() }, ...state.videos]
  })),
  removeVideo: (id) => set((state) => ({
    videos: state.videos.filter((v) => v.id !== id)
  })),
  addSavedPhrase: (phrase) => set((state) => ({
    savedPhrases: [{ ...phrase, id: generateId() }, ...state.savedPhrases]
  })),
  updateSavedPhrase: (id, updates) => set((state) => ({
    savedPhrases: state.savedPhrases.map(p => p.id === id ? { ...p, ...updates } : p)
  })),
  removeSavedPhrase: (id) => set((state) => ({
    savedPhrases: state.savedPhrases.filter((p) => p.id !== id)
  }))
}));
