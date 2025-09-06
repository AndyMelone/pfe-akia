import { create } from "zustand";
import { persist } from "zustand/middleware";
import { HttpTypes } from "@medusajs/types";
import {
  listCategories,
  getCategoriesList,
  getCategoryByHandle,
} from "@/data/categories";

interface CategoryState {
  categories: HttpTypes.StoreProductCategory[];
  categoryMap: Record<string, HttpTypes.StoreProductCategory>;
  loading: boolean;
  error: string | null;

  fetchAllCategories: () => Promise<void>;
  fetchCategoriesList: (limit?: number, offset?: number) => Promise<void>;
  fetchCategoryByHandle: (handles: string[]) => Promise<void>;
}

export const useCategoryStore = create<CategoryState>()(
  persist(
    (set) => ({
      categories: [],
      categoryMap: {},
      loading: false,
      error: null,

      fetchAllCategories: async () => {
        set({ loading: true, error: null });
        try {
          const categories = await listCategories();
          const map = Object.fromEntries(
            categories.map((c) => [c.handle || c.id, c])
          );
          set({ categories, categoryMap: map, loading: false });
        } catch (error) {
          console.error("fetchAllCategories error", error);
          set({
            error: "Erreur lors du chargement des catégories",
            loading: false,
          });
        }
      },

      fetchCategoriesList: async (limit = 100, offset = 0) => {
        set({ loading: true, error: null });
        try {
          const { product_categories } = await getCategoriesList(offset, limit);
          const map = Object.fromEntries(
            product_categories.map((c) => [c.handle || c.id, c])
          );
          set((state) => ({
            categories: [...state.categories, ...product_categories],
            categoryMap: { ...state.categoryMap, ...map },
            loading: false,
          }));
        } catch (error) {
          console.error("fetchCategoriesList error", error);
          set({
            error: "Erreur lors de la pagination des catégories",
            loading: false,
          });
        }
      },

      fetchCategoryByHandle: async (handles) => {
        set({ loading: true, error: null });
        try {
          const { product_categories } = await getCategoryByHandle(handles);
          const map = Object.fromEntries(
            product_categories.map((c) => [c.handle || c.id, c])
          );
          set((state) => ({
            categoryMap: { ...state.categoryMap, ...map },
            loading: false,
          }));
        } catch (error) {
          console.error("fetchCategoryByHandle error", error);
          set({ error: "Catégorie non trouvée", loading: false });
        }
      },
    }),
    {
      name: "category-store",
      partialize: (state) => ({
        categories: state.categories,
        categoryMap: state.categoryMap,
      }),
    }
  )
);
