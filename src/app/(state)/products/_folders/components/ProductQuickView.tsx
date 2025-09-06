"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useFormattedPrice } from "@/hooks/formatPrice";
import { useCartStore } from "@/stores/cartStore";
import { HttpTypes } from "@medusajs/types";
import { motion } from "framer-motion";
import { Heart, Minus, Plus, ShoppingBag } from "lucide-react";
import Image from "next/image";
import React, { useEffect, useState } from "react";

interface ProductQuickViewProps {
  product: HttpTypes.StoreProduct | null;
  isOpen: boolean;
  onClose: () => void;
}

const ProductQuickView: React.FC<ProductQuickViewProps> = ({
  product,
  isOpen,
  onClose,
}) => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);
  const { addToCart } = useCartStore();
  const { format } = useFormattedPrice();

  useEffect(() => {
    if (isOpen) {
      setSelectedImage(0);
      setSelectedSize(
        product?.options?.find((opt) =>
          opt.title?.toLowerCase().includes("size")
        )?.values?.[0]?.value || ""
      );
      setSelectedColor(
        product?.options?.find((opt) =>
          opt.title?.toLowerCase().includes("color")
        )?.values?.[0]?.value || ""
      );
      setQuantity(1);
      setIsFavorite(false);
    }
  }, [isOpen, product]);

  if (!product) return null;

  const sizes =
    product.options
      ?.find((opt) => opt.title?.toLowerCase().includes("size"))
      ?.values?.map((size) => size.value) ?? [];

  const colors =
    product.options
      ?.find((opt) => opt.title?.toLowerCase().includes("color"))
      ?.values?.map((size) => size.value) ?? [];

  const isButtonDisabled =
    (sizes.length > 0 && !selectedSize) ||
    (colors.length > 0 && !selectedColor);

  const handleAddToCart = () => {
    if (isButtonDisabled) return;

    addToCart({
      id: product.id,
      name: product.title,
      price:
        (product.variants?.at(0) as any)?.prices?.at(0)?.amount ||
        (product.variants?.at(0)?.calculated_price
          ?.calculated_amount as number),
      handle: product.handle,
      size: selectedSize,
      color: selectedColor,
      image: product.thumbnail || "",
      quantity: quantity || 1,
      variantId: product.variants?.at(0)?.id || "",
    });
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Aperçu rapide</DialogTitle>
        </DialogHeader>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <motion.div
              className="aspect-[3/4] overflow-hidden rounded-lg"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <Image
                src={
                  product.images?.[selectedImage]?.url ||
                  "/images/akia/akia2.webp"
                }
                alt={product.title}
                className="w-full h-full object-cover"
                width={600}
                height={800}
                priority
                loading="eager"
              />
            </motion.div>

            {product.images && product.images.length > 1 && (
              <div className="flex gap-2">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    className={`w-16 h-20 rounded overflow-hidden border-2 ${
                      selectedImage === index
                        ? "border-primary"
                        : "border-transparent"
                    }`}
                    onClick={() => setSelectedImage(index)}
                  >
                    <Image
                      width={160}
                      height={200}
                      src={image.url || "/images/akia/akia2.webp"}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-4">
            <div className="flex gap-2">
              {product.created_at &&
                new Date(product.created_at) >
                  new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) && (
                  <Badge variant="default">Nouveau</Badge>
                )}
            </div>

            <h1 className="text-2xl font-serif font-bold">{product.title}</h1>

            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold">
                {format({
                  amount: (product!.variants!.at(0) as any)!.prices.at(0)
                    .amount,
                })}
              </span>
            </div>

            <p className="text-muted-foreground">
              {product.description || "Aucune description"}
            </p>

            {sizes.length > 0 && (
              <div>
                <label className="block text-sm font-medium mb-2">Taille</label>
                <div className="flex gap-2 flex-wrap">
                  {sizes.map((size) => (
                    <Button
                      key={size}
                      variant={selectedSize === size ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedSize(size)}
                    >
                      {size}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {colors.length > 0 && (
              <div>
                <label className="block text-sm font-medium mb-2">
                  Couleur
                </label>
                <div className="flex gap-2 flex-wrap">
                  {colors.map((color, index) => (
                    <Button
                      key={index}
                      className={`w-8 h-8 rounded-full border-2 ${
                        selectedColor === color
                          ? "border-foreground"
                          : "border-border"
                      }`}
                      style={{ backgroundColor: color }}
                      onClick={() => setSelectedColor(color)}
                      title={color}
                    />
                  ))}
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium mb-2">Quantité</label>
              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="w-12 text-center font-medium">{quantity}</span>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <Button
                className="flex-1"
                onClick={handleAddToCart}
                disabled={isButtonDisabled}
              >
                <ShoppingBag className="mr-2 h-4 w-4" />
                Ajouter au panier
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={() => setIsFavorite(!isFavorite)}
              >
                <Heart
                  className={`h-4 w-4 ${
                    isFavorite ? "fill-red-500 text-red-500" : ""
                  }`}
                />
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ProductQuickView;
