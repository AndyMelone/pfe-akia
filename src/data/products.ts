import { unstable_noStore as noStore } from "next/cache";

import { HttpTypes } from "@medusajs/types";

import { sdk } from "@/lib/config";
import { getRegion } from "./regions";

export const getProductsById = async function ({
  ids,
  regionId,
}: {
  ids: string[];
  regionId: string;
}) {
  return sdk.store.product
    .list(
      {
        id: ids,
        region_id: regionId,
        fields:
          "*variants.calculated_price,+variants.inventory_quantity,*variants,*variants.prices,*categories,+metadata",
      },
      { next: { tags: ["products"] } }
    )
    .then(({ products }) => products);
};

export const getProductByHandle = async function (
  handle: string,
  regionId: string
) {
  return sdk.store.product
    .list(
      {
        handle,
        region_id: regionId,
        fields:
          "*variants.calculated_price,+variants.inventory_quantity,*variants,*variants.prices,*categories,+metadata",
      },
      { next: { tags: ["products"] } }
    )
    .then(({ products }) => products[0]);
};

export const productsList = async function ({
  pageParam = 1,
  queryParams,
  countryCode,
}: {
  pageParam?: number;
  queryParams?: HttpTypes.FindParams &
    HttpTypes.StoreProductParams &
    HttpTypes.StoreProductParams;
  countryCode: string;
}): Promise<{
  response: { products: HttpTypes.StoreProduct[]; count: number };
  nextPage: number | null;
  queryParams?: HttpTypes.FindParams & HttpTypes.StoreProductParams;
}> {
  noStore();

  const limit = queryParams?.limit || 12;
  const offset = Math.max(0, (pageParam - 1) * limit);
  const region = await getRegion(countryCode);

  if (!region) {
    return {
      response: { products: [], count: 0 },
      nextPage: null,
    };
  }
  return sdk.store.product
    .list(
      {
        limit,
        offset,
        region_id: region.id,
        fields:
          "*variants.calculated_price,*variants.inventory_quantity,*variants,*variants.prices,*variants.calculated_price,*categories",
        ...queryParams,
      },
      { next: { tags: ["products"] } }
    )
    .then(({ products }) => {
      const filteredCount = products.length;
      const nextPage = filteredCount > offset + limit ? pageParam + 1 : null;

      return {
        response: {
          products: products,
          count: filteredCount,
        },
        nextPage: nextPage,
        queryParams,
      };
    });
};

export const getProductsListByCollectionId = async function ({
  collectionId,
  countryCode,
  excludeProductId,
  limit = 12,
  offset = 0,
}: {
  collectionId: string;
  countryCode: string;
  excludeProductId?: string;
  limit?: number;
  offset?: number;
}): Promise<{
  response: { products: HttpTypes.StoreProduct[]; count: number };
  nextPage: number | null;
}> {
  const region = await getRegion(countryCode);
  if (!region) {
    return {
      response: { products: [], count: 0 },
      nextPage: null,
    };
  }

  return sdk.store.product
    .list(
      {
        limit,
        offset,
        collection_id: [collectionId],
        region_id: region.id,
        fields:
          "*variants.calculated_price,+variants.inventory_quantity,*variants,*variants.prices",
      },
      { next: { tags: ["products"] } }
    )
    .then(({ products, count }) => {
      if (excludeProductId) {
        products = products.filter(
          (product) => product.id !== excludeProductId
        );
      }

      const nextPage = count > offset + limit ? offset + limit : null;

      return {
        response: {
          products,
          count,
        },
        nextPage,
      };
    });
};
