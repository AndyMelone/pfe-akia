"use client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useFormattedPrice } from "@/hooks/formatPrice";
import { HttpTypes } from "@medusajs/types";
import { Eye, Heart, ShoppingBag } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

interface ProductCardProps {
  product: HttpTypes.StoreProduct;
  onQuickView?: (product: HttpTypes.StoreProduct) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onQuickView }) => {
  const router = useRouter();
  const [isHovered, setIsHovered] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const { format } = useFormattedPrice();
  const sizes =
    product.options
      ?.find((opt) => opt.title?.toLowerCase().includes("size"))
      ?.values?.map((size) => size.value) ?? [];

  const colors =
    product.options
      ?.find((opt) => opt.title?.toLowerCase().includes("color"))
      ?.values?.map((val) => `#${val.value}`) ?? [];

  return (
    <Card
      className="group rounded-none relative overflow-hidden bg-card hover-lift cursor-pointer transition-all duration-500 p-0"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => router.push(`/products/${product.handle}#product`)}
    >
      <div className="absolute top-3 left-3 z-20 flex flex-col gap-1">
        {product.created_at &&
          new Date(product.created_at) >
            new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) && (
            <span className="bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full font-medium">
              Nouveau
            </span>
          )}
      </div>

      <Button
        variant="ghost"
        size="icon"
        className={`absolute top-3 right-3 z-20 h-8 w-8 rounded-full bg-background/80 backdrop-blur transition-all duration-300 ${
          isHovered ? "opacity-100" : "opacity-0"
        }`}
        onClick={(e) => {
          e.stopPropagation();
          setIsFavorite(!isFavorite);
        }}
      >
        <Heart
          className={`h-4 w-4 transition-colors ${
            isFavorite ? "fill-red-500 text-red-500" : "text-foreground/70"
          }`}
        />
      </Button>

      <div className="relative aspect-[3/4] overflow-hidden">
        <Image
          src={product.thumbnail || "/images/akia/akia6.webp"}
          alt={product.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          width={300}
          height={400}
          priority
        />

        {product.images && product.images.length > 1 && (
          <div className="absolute bottom-3 left-1/2 transform  -translate-x-1/2 flex space-x-1 flex-shrink-0">
            {product.images &&
              product.images.map((_, index) => (
                <button
                  key={index}
                  className={`w-2 h-2 rounded-full transition-all ${
                    selectedImage === index ? "bg-white" : "bg-white/50"
                  }`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedImage(index);
                  }}
                />
              ))}
          </div>
        )}

        <div
          className={`absolute inset-0 bg-black/20 flex items-center justify-center gap-2 transition-opacity duration-300 ${
            isHovered ? "opacity-100" : "opacity-0"
          }`}
        >
          <Button
            size="sm"
            variant="secondary"
            className="bg-background/90 backdrop-blur"
            onClick={(e) => {
              e.stopPropagation();
              router.push(`/products/${product.handle}#product`);
            }}
          >
            <Eye className="h-4 w-4 mr-1" />
            Aperçu
          </Button>
          <Button
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              onQuickView?.(product);
            }}
          >
            <ShoppingBag className="h-4 w-4 mr-1" />
            Ajouter
          </Button>
        </div>
      </div>

      <div className="p-4">
        <h3 className="luxyna line-clamp-1 font-medium text-lg mb-2 group-hover:text-primary transition-colors">
          {product.title}
        </h3>

        <p className="text-sm text-muted-foreground mb-3 line-clamp-2 h-10 ">
          {product.description || "Aucune description"}
        </p>
        <div className="flex items-center gap-1 mb-3 h-4 min-h-[16px]">
          {colors.slice(0, 5).map((color, index) => (
            <div
              key={index}
              className="w-4 h-4 rounded-full border border-border flex-shrink-0"
              style={{ backgroundColor: color }}
              title={color}
            />
          ))}
          {colors.length > 5 && (
            <span className="text-xs text-muted-foreground ml-1">
              +{colors.length - 5}
            </span>
          )}
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-medium text-lg">
              {(product.variants!.at(0) as any)!.prices.length > 0 ? (
                format({
                  amount: (product!.variants!.at(0) as any)!.prices.at(0)
                    .amount,
                })
              ) : (
                <span className="font-light text-sm">
                  Aucun prix disponible
                </span>
              )}
            </span>
          </div>

          <div className="text-xs text-muted-foreground">
            {sizes.join(", ")}
          </div>
        </div>
      </div>
    </Card>
  );
};

export default ProductCard;
