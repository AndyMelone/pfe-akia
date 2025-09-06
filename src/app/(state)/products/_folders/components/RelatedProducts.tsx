"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useFormattedPrice } from "@/hooks/formatPrice";
import { useProductStore } from "@/stores/productsStore";
import { Eye, Heart } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";

const RelatedArticles = ({ handle }: { handle: string }) => {
  const router = useRouter();
  const { products } = useProductStore();
  const { format } = useFormattedPrice();

  const product = products.find((p) => p.handle == handle);
  const categories = product?.categories || [];

  const relatedProducts = products.filter((p) => {
    if (p.handle === handle) return false;
    return p.categories?.some((cat) => categories.some((c) => c.id === cat.id));
  });

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">products similaires</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {relatedProducts.length === 0 ? (
          <div className="col-span-1 sm:col-span-2 lg:col-span-4 text-center">
            <p className="text-muted-foreground">
              Aucun produit similaire trouvé.
            </p>
          </div>
        ) : (
          relatedProducts.map((product) => (
            <Card
              key={product.id}
              className="group overflow-hidden hover:shadow-lg transition-all duration-300 py-0"
            >
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={product.thumbnail || "/images/akia/akia2.webp"}
                  alt={product.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  width={500}
                  height={500}
                />

                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
                  <Button
                    size="sm"
                    variant="secondary"
                    className="bg-background/90 backdrop-blur"
                    onClick={(e) => {
                      e.stopPropagation();
                      router.push(`/products/${product.handle}#product`);
                    }}
                  >
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="secondary"
                    className="bg-background/90 backdrop-blur"
                  >
                    <Heart className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="p-4">
                <h3 className="font-medium mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                  {product.title}
                </h3>
                {format({
                  amount:
                    (product.variants?.at(0) as any)?.prices?.at(0)?.amount ||
                    (product.variants?.at(0)?.calculated_price
                      ?.calculated_amount as number),
                })}
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
};

export default RelatedArticles;
