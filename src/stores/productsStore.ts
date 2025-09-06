import { create } from "zustand";
import { persist } from "zustand/middleware";
import { productsList } from "@/data/products"; // ta fonction
import { HttpTypes } from "@medusajs/types";

interface ProductState {
  products: HttpTypes.StoreProduct[];
  count: number;
  page: number;
  nextPage: number | null;
  loading: boolean;
  error: string | null;

  fetchProducts: (options: {
    countryCode: string;
    queryParams?: HttpTypes.FindParams & HttpTypes.StoreProductParams;
    reset?: boolean;
  }) => Promise<void>;
}

export const useProductStore = create<ProductState>()(
  persist(
    (set, get) => ({
      products: [],
      count: 0,
      page: 1,
      nextPage: null,
      loading: false,
      error: null,

      fetchProducts: async ({
        countryCode,
        queryParams = {},
        reset = false,
      }) => {
        const currentPage = reset ? 1 : get().page;
        const existingProducts = reset ? [] : get().products;

        set({ loading: true, error: null });

        try {
          const { response, nextPage } = await productsList({
            pageParam: currentPage,
            queryParams,
            countryCode,
          });

          set({
            products: [...existingProducts, ...response.products],
            count: response.count,
            nextPage,
            page: nextPage ?? currentPage,
            loading: false,
          });
        } catch (err) {
          console.error("fetchProducts error", err);
          set({
            error: "Erreur lors du chargement des produits",
            loading: false,
          });
        }
      },
    }),
    {
      name: "product-store",
      partialize: (state) => ({
        products: state.products,
        count: state.count,
      }),
    }
  )
);
