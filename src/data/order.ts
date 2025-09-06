import { sdk } from "@/lib/config";
import type { HttpTypes } from "@medusajs/types";

export async function getCustomerOrders(): Promise<HttpTypes.StoreOrderListResponse> {
  const orders = await sdk.store.order.list({ limit: 20, offset: 0 });
  return orders;
}
