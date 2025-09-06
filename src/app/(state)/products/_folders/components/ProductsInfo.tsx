"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useFormattedPrice } from "@/hooks/formatPrice";
import { useCartStore } from "@/stores/cartStore";
import { HttpTypes } from "@medusajs/types";
import { Heart, Minus, Plus, Share2, ShoppingBag } from "lucide-react";
import { useState } from "react";

const ArticleInfo = ({ product }: { product: HttpTypes.StoreProduct }) => {
  const { format } = useFormattedPrice();

  const colors =
    product?.options
      ?.find((opt) => opt?.title?.toLowerCase() === "color")
      ?.values?.map((val) => `#${val.value}`) ?? [];

  const sizes =
    product?.options
      ?.find((opt) => opt?.title?.toLowerCase() === "size")
      ?.values?.map((v) => v.value) ?? [];

  const [selectedColor, setSelectedColor] = useState(colors[0]);
  const [selectedSize, setSelectedSize] = useState(sizes[0]);
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);
  const { addToCart } = useCartStore();

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.title,
      price:
        (product.variants?.at(0) as any)?.prices?.at(0)?.amount ||
        (product.variants?.at(0)?.calculated_price
          ?.calculated_amount as number),
      size: selectedSize,
      handle: product.handle,
      color: selectedColor,
      image: product.thumbnail || "",
      quantity: quantity || 1,
      variantId: product.variants?.at(0)?.id || "",
    });
    setQuantity(1);
  };

  if (!product) {
    return <div>Chargement...</div>;
  }

  const increaseQuantity = () => {
    setQuantity(quantity + 1);
  };

  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  return (
    <div className="space-y-6 mt-6">
      <div>
        <div className="flex items-start justify-between mb-3">
          <div className="flex gap-2">
            {product.created_at &&
              new Date(product.created_at) >
                new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) && (
                <Badge variant="default" className="bg-primary">
                  Nouveau
                </Badge>
              )}
          </div>
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsFavorite(!isFavorite)}
              className="hover:bg-red-50 hover:text-red-500"
            >
              <Heart
                className={`h-5 w-5 ${
                  isFavorite ? "fill-red-500 text-red-500" : ""
                }`}
              />
            </Button>
            <Button variant="ghost" size="icon">
              <Share2 className="h-5 w-5" />
            </Button>
          </div>
        </div>

        <h1 className="text-3xl font-bold mb-2">{product.title}</h1>

        <div className="flex items-center gap-3 mb-4">
          {format({
            amount:
              (product.variants?.at(0) as any)?.prices?.at(0)?.amount ||
              (product.variants?.at(0)?.calculated_price
                ?.calculated_amount as number),
          })}
        </div>

        <p className="text-muted-foreground leading-relaxed">
          {product.description || "Aucune description"}
        </p>
      </div>

      <Separator />

      {colors.length > 0 && (
        <div>
          <h3 className="font-semibold mb-3">
            Couleur:
            <em
              className="ml-2 p-1 font-normal rounded-lg "
              style={{ backgroundColor: selectedColor }}
            >
              {selectedColor}
            </em>
          </h3>
          <div className="flex gap-2">
            {colors.map((color) => (
              <Button
                key={color}
                className={`w-10 h-10 rounded-full border-2 transition-all ${
                  selectedColor === color
                    ? "border-primary shadow-md scale-110"
                    : "border-border hover:border-primary/50"
                }`}
                style={{ backgroundColor: color }}
                onClick={() => setSelectedColor(color)}
                title={color}
              />
            ))}
          </div>
        </div>
      )}

      {sizes.length > 0 && (
        <div>
          <h3 className="font-semibold mb-3">Taille: {selectedSize}</h3>
          <div className="flex gap-2 flex-wrap">
            {sizes.map((size) => (
              <Button
                key={size}
                variant={selectedSize === size ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedSize(size)}
                className="min-w-[3rem]"
              >
                {size}
              </Button>
            ))}
          </div>
        </div>
      )}

      <div>
        <h3 className="font-semibold mb-3">Quantité</h3>
        <div className="flex items-center gap-3">
          <div className="flex items-center border rounded-lg">
            <Button
              variant="ghost"
              size="icon"
              onClick={decreaseQuantity}
              disabled={quantity <= 1}
              className="h-10 w-10"
            >
              <Minus className="h-4 w-4" />
            </Button>
            <span className="px-4 py-2 min-w-[3rem] text-center font-medium">
              {quantity}
            </span>
            <Button
              variant="ghost"
              size="icon"
              onClick={increaseQuantity}
              className="h-10 w-10"
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <Button
          onClick={handleAddToCart}
          size="lg"
          className="w-full h-12 text-lg"
        >
          <ShoppingBag className="h-5 w-5 mr-2" />
          Ajouter au panier
        </Button>
        <Button variant="outline" size="lg" className="w-full h-12">
          Acheter maintenant
        </Button>
      </div>

      <Separator />

      <Card className="p-4">
        <h3 className="font-semibold mb-3">Caractéristiques</h3>
        {product.description || "Aucune description"}
      </Card>
    </div>
  );
};

export default ArticleInfo;
