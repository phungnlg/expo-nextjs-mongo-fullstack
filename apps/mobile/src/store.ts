import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { AuthSession, Note } from '@core/core';

const AUTH_KEY = '@fullstack/auth';

type State = {
  auth: AuthSession | null;
  notes: Note[];
  hydrated: boolean;
  hydrate: () => Promise<void>;
  setAuth: (s: AuthSession | null) => Promise<void>;
  setNotes: (n: Note[]) => void;
};

export const useStore = create<State>((set) => ({
  auth: null,
  notes: [],
  hydrated: false,

  hydrate: async () => {
    const raw = await AsyncStorage.getItem(AUTH_KEY);
    set({ auth: raw ? JSON.parse(raw) : null, hydrated: true });
  },

  setAuth: async (s) => {
    if (s) await AsyncStorage.setItem(AUTH_KEY, JSON.stringify(s));
    else await AsyncStorage.removeItem(AUTH_KEY);
    set({ auth: s });
  },

  setNotes: (notes) => set({ notes }),
}));
