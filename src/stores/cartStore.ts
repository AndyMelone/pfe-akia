import { toast } from "sonner";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface CartItem {
  id: string;
  name: string;
  handle: string;
  price: number;
  size: string;
  color: string;
  image: string;
  quantity: number;
  variantId?: string;
}

interface CartState {
  cartItems: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (
    id: string,
    size: string,
    color: string,
    name?: string
  ) => void;
  updateQuantity: (
    id: string,
    size: string,
    color: string,
    quantity: number
  ) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      cartItems: [],

      addToCart: (item) => {
        const { cartItems } = get();

        const existing = cartItems.find(
          (i) =>
            i.id === item.id && i.size === item.size && i.color === item.color
        );

        let updatedItems;
        if (existing) {
          updatedItems = cartItems.map((i) =>
            i.id === item.id && i.size === item.size && i.color === item.color
              ? { ...i, quantity: item.quantity }
              : i
          );
          toast.success(
            `${item.name} (${item.size}, ${item.color}) a été mis à jour dans le panier.`,
            {
              duration: 3000,
              position: "top-center",
            }
          );
        } else {
          updatedItems = [...cartItems, { ...item }];
          toast.success(
            `${item.name} (${item.size}, ${item.color}) a été ajouté au panier.`,
            {
              duration: 3000,
              position: "top-center",
            }
          );
        }

        set({ cartItems: updatedItems });
      },

      removeFromCart: (id, size, color, name) => {
        const filtered = get().cartItems.filter(
          (item) =>
            !(item.id === id && item.size === size && item.color === color)
        );

        if (name) {
          toast.success(`${name} (${size}, ${color}) a été retiré du panier.`, {
            duration: 3000,
            position: "top-center",
          });
        } else {
          toast.success(`L'article a été retiré du panier.`, {
            duration: 3000,
            position: "top-center",
          });
        }

        set({ cartItems: filtered });
      },

      updateQuantity: (id, size, color, quantity) => {
        if (quantity <= 0) {
          get().removeFromCart(id, size, color);
          return;
        }

        const updated = get().cartItems.map((item) =>
          item.id === id && item.size === size && item.color === color
            ? { ...item, quantity }
            : item
        );

        set({ cartItems: updated });
      },

      clearCart: () => {
        toast.success("Le panier a été vidé.", {
          duration: 3000,
          position: "top-center",
        });
        set({ cartItems: [] });
      },
    }),
    {
      name: "cart-storage",
    }
  )
);
