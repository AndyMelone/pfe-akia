import { create } from "zustand";
import { persist } from "zustand/middleware";

interface AppState {
  searchQuery: string;
  isSearchOpen: boolean;
  selectedCategory: string;
  isUpdating: boolean;
  setIsUpdating: (value: boolean) => void;
  setSearchQuery: (query: string) => void;
  setIsSearchOpen: (isOpen: boolean) => void;
  setSelectedCategory: (category: string) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      searchQuery: "",
      isSearchOpen: false,
      selectedCategory: "all",
      isUpdating: false,
      setIsUpdating: (value) => set({ isUpdating: value }),
      setSearchQuery: (query: string) => set({ searchQuery: query }),
      setIsSearchOpen: (isOpen: boolean) => set({ isSearchOpen: isOpen }),
      setSelectedCategory: (category: string) =>
        set({ selectedCategory: category }),
    }),
    {
      name: "app-store",
    }
  )
);
