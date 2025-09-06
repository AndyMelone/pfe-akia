"use client";

import { useProductStore } from "@/stores/productsStore";
import { HttpTypes } from "@medusajs/types";
import ImageGallery from "./ImageGallery";
import ArticleInfo from "./ProductsInfo";

export default function ArticleInfoCard({ handle }: { handle: string }) {
  const { products, loading } = useProductStore();

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <p className="text-lg text-muted-foreground">Chargement...</p>
        </div>
      </div>
    );
  }

  const product = products.find((p) => p.handle === handle);

  const images =
    product && product.images ? product.images.map((img) => img.url) : [];

  return (
    <div>
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <div className="space-y-4">
            <ImageGallery images={images} alt={""} />
          </div>

          <div className="space-y-6">
            <ArticleInfo product={product as HttpTypes.StoreProduct} />
          </div>
        </div>
      </div>
    </div>
  );
}
