import { cache } from "react";
import { HttpTypes } from "@medusajs/types";
import { sdk } from "@/lib/config";

export const retrieveCollection = cache(async function (id: string) {
  return sdk.store.collection
    .retrieve(id, {}, { next: { tags: ["collections"] } })
    .then(({ collection }) => collection);
});

export const getCollectionsList = cache(async function (
  offset: number = 0,
  limit: number = 100,
  fields?: (keyof HttpTypes.StoreCollection)[]
): Promise<{
  collections: (HttpTypes.StoreCollection & {
    products: HttpTypes.StoreProduct[];
  })[];
  count: number;
}> {
  const { collections, count } = await sdk.store.collection.list(
    { limit, offset, fields: fields ? fields.join(",") : undefined },
    { next: { tags: ["collections"] } }
  );

  const collectionsWithProducts = await Promise.all(
    collections.map(async (collection) => {
      const { products } = await sdk.store.product.list({
        collection_id: collection.id,
      });
      return { ...collection, products };
    })
  );

  return { collections: collectionsWithProducts, count };
});

export const getCollectionByHandle = cache(async function (
  handle: string,
  fields?: (keyof HttpTypes.StoreCollection)[]
): Promise<HttpTypes.StoreCollection> {
  return sdk.store.collection
    .list(
      { handle, fields: fields ? fields.join(",") : undefined, limit: 1 },
      { next: { tags: ["collections"] } }
    )
    .then(({ collections }) => collections[0]);
});
