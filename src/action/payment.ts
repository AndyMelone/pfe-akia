import { CheckoutFormData } from "@/app/(state)/checkout/_folders/utils/schema";
import { getRegion } from "@/data/regions";
import { sdk } from "@/lib/config";
import { ApiResponse } from "@/types/interfaces";

export const workflowPaystackPayment = async ({
  data,
}: {
  data: CheckoutFormData;
}): Promise<ApiResponse<{ accessCode?: string; cartId?: string }>> => {
  try {
    if (!data.items || data.items.length === 0) {
      return {
        success: false,
        data: null,
        error:
          "Le panier est vide. Veuillez ajouter des articles avant de procéder au paiement.",
      };
    }

    const region = await getRegion(data.region || "ci");

    const { cart } = await sdk.store.cart.create({
      email: data.userEmail,
      billing_address: {
        first_name: data.fullName,
        last_name: data.fullName,
        city: data.city,
        address_1: data.country,
        province: data.state,
        country_code: region?.countries?.[0]?.iso_2 ?? "ci",
        phone: data.phone,
        postal_code: data.country,
      },
      shipping_address: {
        first_name: data.fullName,
        last_name: data.fullName,
        city: data.city,
        address_1: data.country,
        province: data.state,
        country_code: region?.countries?.[0]?.iso_2 ?? "ci",
        phone: data.phone,
        postal_code: data.country,
      },
      region_id: region?.id,
      items: data.items,
    });

    if (!cart) {
      return {
        success: false,
        data: null,
        error: "Échec de la création de la commande.",
      };
    }

    const { shipping_options } = await sdk.store.fulfillment.listCartOptions({
      cart_id: cart.id,
    });

    const expressDelivery = shipping_options?.find(
      (option) => option.name === "Yango Delivery"
    );

    if (!expressDelivery) {
      return {
        success: false,
        data: null,
        error: "Aucune option de livraison express disponible.",
      };
    }

    const addShippingToCart = await sdk.store.cart.addShippingMethod(cart.id, {
      option_id: expressDelivery.id,
    });

    if (!addShippingToCart) {
      return {
        success: false,
        data: null,
        error: "Échec de l'ajout de la méthode de livraison.",
      };
    }

    const initiatePayment = await sdk.store.payment.initiatePaymentSession(
      cart,
      {
        provider_id: "pp_paystack",
        data: {
          number: cart.email!.split("@")[0],
          order: cart.id,
        },
      }
    );

    if (!initiatePayment) {
      return {
        success: false,
        data: null,
        error: "Échec de l'initiation du paiement.",
      };
    }

    return {
      success: true,
      data: {
        accessCode: initiatePayment.payment_collection.payment_sessions?.[0]
          ?.data?.access_code as string,
        cartId: cart.id,
      },
      error: null,
    };
  } catch (error) {
    return {
      success: false,
      data: null,
      error:
        error instanceof Error
          ? error.message
          : "Une erreur inattendue s'est produite lors du traitement du paiement.",
    };
  }
};
