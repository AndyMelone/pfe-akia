import { create } from "zustand";
import { HttpTypes } from "@medusajs/types";
import { listRegions, retrieveRegion, getRegion } from "@/data/regions"; // tes fonctions
import { persist } from "zustand/middleware";

interface RegionState {
  regions: HttpTypes.StoreRegion[] | null;
  regionMap: Record<string, HttpTypes.StoreRegion>;
  loading: boolean;

  fetchRegions: () => Promise<void>;
  fetchRegionById: (id: string) => Promise<void>;
  fetchRegionByCountryCode: (code: string) => Promise<void>;
}

export const useRegionStore = create<RegionState>()(
  persist(
    (set, get) => ({
      regions: null,
      regionMap: {},
      loading: false,

      fetchRegions: async () => {
        if (get().regions) return;
        set({ loading: true });
        try {
          const regions = await listRegions();
          set({ regions, loading: false });
        } catch (e) {
          console.error("fetchRegions error", e);
          set({ loading: false });
        }
      },

      fetchRegionById: async (id) => {
        set({ loading: true });
        try {
          const region = await retrieveRegion(id);
          set((state) => ({
            regionMap: { ...state.regionMap, [id]: region },
            loading: false,
          }));
        } catch (e) {
          console.error("fetchRegionById error", e);
          set({ loading: false });
        }
      },

      fetchRegionByCountryCode: async (code) => {
        const { regionMap } = get();
        if (regionMap[code]) return;

        set({ loading: true });
        try {
          const region = await getRegion(code);
          if (region) {
            set((state) => ({
              regionMap: { ...state.regionMap, [code]: region },
              loading: false,
            }));
          } else {
            set({ loading: false });
          }
        } catch (e) {
          console.error("fetchRegionByCountryCode error", e);
          set({ loading: false });
        }
      },
    }),
    {
      name: "region-store",
      partialize: (state) => ({
        regions: state.regions,
        regionMap: state.regionMap,
      }),
    }
  )
);
