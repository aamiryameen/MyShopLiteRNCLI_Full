import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { persist, createJSONStorage } from 'zustand/middleware';

export const useFavorites = create(persist((set, get) => ({
  ids: [],
  toggle: (id) => {
    const setIds = new Set(get().ids);
    setIds.has(id) ? setIds.delete(id) : setIds.add(id);
    set({ ids: Array.from(setIds) });
  },
  has: (id) => get().ids.includes(id),
  clear: () => set({ ids: [] })
}), {
  name: 'msl-favorites',
  storage: createJSONStorage(() => AsyncStorage)
}));
