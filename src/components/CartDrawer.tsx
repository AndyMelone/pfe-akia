import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useFormattedPrice } from "@/hooks/formatPrice";
import { useCartStore } from "@/stores/cartStore";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";

interface CartDrawerProps {
  children: React.ReactNode;
}

const CartDrawer: React.FC<CartDrawerProps> = ({ children }) => {
  const router = useRouter();
  const { cartItems, updateQuantity, removeFromCart } = useCartStore();
  const { format } = useFormattedPrice();

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <Sheet>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent className="w-full sm:max-w-lg px-4 ">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5" />
            Mon Panier ({cartItems.length})
          </SheetTitle>
        </SheetHeader>

        <div className="flex flex-col h-full">
          {cartItems.length === 0 ? (
            <div className="flex-1 flex items-center justify-center flex-col text-center py-8">
              <ShoppingBag className="h-16 w-16 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">
                Votre panier est vide
              </h3>
              <p className="text-muted-foreground mb-4">
                Découvrez notre collection de vêtements de luxe
              </p>
              <SheetClose asChild>
                <Button asChild>
                  <Link href="/products">Voir les produits</Link>
                </Button>
              </SheetClose>
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto py-4">
                <AnimatePresence>
                  {cartItems.map((item) => (
                    <motion.div
                      key={`${item.id}-${item.size}-${item.color}`}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="flex gap-3 p-3 border  mb-3"
                    >
                      <SheetClose asChild>
                        <Link href={`/products/${item.handle}#product`}>
                          <Image
                            src={item.image || "/images/akia/akia6.webp"}
                            alt={item.name}
                            className="w-16 h-20 object-cover "
                            width={64}
                            height={80}
                            loading="lazy"
                          />
                        </Link>
                      </SheetClose>
                      <div className="flex-1">
                        <SheetClose asChild>
                          <Link href={`/products/${item.handle}#product`}>
                            <h4 className="font-medium text-sm mb-1">
                              {item.name}
                            </h4>
                          </Link>
                        </SheetClose>
                        <div className="text-xs text-muted-foreground mb-2">
                          {item.size && <p>Taille: {item.size}</p>}
                          {item.color && <p>Couleur: {item.color}</p>}
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              className="h-6 w-6 p-0"
                              onClick={() =>
                                updateQuantity(
                                  item.id,
                                  item.size,
                                  item.color,
                                  item.quantity - 1
                                )
                              }
                            >
                              <Minus className="h-3 w-3" />
                            </Button>
                            <span className="text-sm font-medium">
                              {item.quantity}
                            </span>
                            <Button
                              size="sm"
                              variant="outline"
                              className="h-6 w-6 p-0"
                              onClick={() =>
                                updateQuantity(
                                  item.id,
                                  item.size,
                                  item.color,
                                  item.quantity + 1
                                )
                              }
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                          </div>
                          <div className="flex items-center gap-2">
                            <p className="text-sm font-semibold mt-1">
                              {format({
                                amount: item.price * item.quantity,
                              })}
                            </p>
                            <Button
                              size="sm"
                              variant="ghost"
                              className="h-6 w-6 p-0 text-destructive"
                              onClick={() =>
                                removeFromCart(item.id, item.size, item.color)
                              }
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              <div className="border-t pt-4 space-y-4 mb-10">
                <div className="flex justify-between items-center text-lg font-semibold">
                  <span>Total:</span>
                  <span>
                    {format({
                      amount: total,
                    })}
                  </span>
                </div>
                <SheetClose asChild>
                  <Button
                    onClick={() => router.push("/checkout")}
                    className="w-full"
                    size="lg"
                  >
                    <ArrowRight className="mr-2 h-4 w-4" />
                    Finaliser la commande
                  </Button>
                </SheetClose>
              </div>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default CartDrawer;
