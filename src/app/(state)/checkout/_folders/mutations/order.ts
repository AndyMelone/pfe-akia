import { sdk } from "@/lib/config";
import { APIResponse } from "@/types/uttils";
import { HttpTypes } from "@medusajs/types";

export const createOrder = async (
  data: HttpTypes.StoreCreateCart
): Promise<APIResponse<HttpTypes.StoreCart>> => {
  try {
    const { cart } = await sdk.store.cart.create({
      email: data.email,
      billing_address: data.billing_address,
      shipping_address: data.shipping_address,
      region_id: data.region_id,
      items: data.items,
    });
    return {
      ok: true,
      data: cart,
      metadata: null,
    };
  } catch (error) {
    return {
      ok: false,
      metadata: null,
      error: error,
    };
  }
};
