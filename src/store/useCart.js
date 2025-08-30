import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { persist, createJSONStorage } from 'zustand/middleware';

export const useCart = create(persist((set, get) => ({
  items: [],
  add: (product) => set({ items: [...get().items, { ...product, qty: 1 }] }),
  remove: (id) => set({ items: get().items.filter(i => i.id !== id) }),
  clear: () => set({ items: [] }),
  total: () => get().items.reduce((s, i) => s + i.price * (i.qty ?? 1), 0)
}), {
  name: 'msl-cart',
  storage: createJSONStorage(() => AsyncStorage)
}));
