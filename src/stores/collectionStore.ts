import { create } from "zustand";
import { persist } from "zustand/middleware";
import { HttpTypes } from "@medusajs/types";
import { getCollectionsList } from "@/data/collections";

interface CollectionState {
  collections: HttpTypes.StoreCollection[] | null;
  loading: boolean;
  error: string | null;

  fetchCollections: () => Promise<void>;
}

export const useCollectionStore = create<CollectionState>()(
  persist(
    (set) => ({
      collections: null,
      loading: false,
      error: null,

      fetchCollections: async () => {
        set({ loading: true, error: null });
        try {
          const { collections } = await getCollectionsList();
          set({ collections, loading: false });
        } catch (error) {
          console.error("fetchCollections error", error);
          set({
            collections: null,
            loading: false,
            error: "Erreur lors du chargement des collections.",
          });
        }
      },
    }),
    {
      name: "collection-store",
      partialize: (state) => ({
        collections: state.collections,
      }),
    }
  )
);
