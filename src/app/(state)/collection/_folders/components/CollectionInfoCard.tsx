"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useCollectionStore } from "@/stores/collectionStore";
import { motion } from "framer-motion";
import { ArrowLeft, Grid3X3, List } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function CollectionInfoCard({ handle }: { handle: string }) {
  const router = useRouter();
  const decodedHandle = decodeURIComponent(handle);
  const { collections, loading } = useCollectionStore();

  const collection = collections?.find((c) => {
    return (
      c.handle === handle ||
      c.handle === decodedHandle ||
      encodeURIComponent(c.handle) === handle ||
      c.handle.replace(/&/g, "%26") === handle ||
      c.handle.replace(/%26/g, "&") === decodedHandle
    );
  });
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const [showMore, setShowMore] = useState(false);

  const filteredProducts = collection?.products || [];
  const displayedProducts = showMore
    ? filteredProducts
    : filteredProducts.slice(0, 6);

  return (
    <div id="collection">
      <div className="mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              onClick={() => router.back()}
              className="flex items-center gap-2 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              Retour
            </Button>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Collection{" "}
              <span className="text-gray-700 dark:text-gray-300 font-semibold">
                {collection?.title || ""}
              </span>
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant={viewMode === "grid" ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode("grid")}
            >
              <Grid3X3 className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === "list" ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode("list")}
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <p className="text-gray-500">Chargement des produits...</p>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center text-gray-500">
            Aucun produit trouvé dans cette collection.
          </div>
        ) : (
          <div
            className={`grid gap-6 mb-8 ${
              viewMode === "grid"
                ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
                : "grid-cols-1"
            }`}
          >
            {displayedProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="group overflow-hidden hover:shadow-xl transition-all duration-300   py-0">
                  <Link href={`/products/${product.handle}#product`}>
                    <div className="relative aspect-square overflow-hidden">
                      <Image
                        src={
                          product.images
                            ? product.images[0]?.url
                            : "/placeholder.png"
                        }
                        alt={product.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        width={300}
                        height={300}
                        priority
                      />
                    </div>

                    <CardContent className="p-6">
                      <h3 className="font-semibold text-lg mb-2 line-clamp-2">
                        {product.title}
                      </h3>

                      <p className="text-gray-600 dark:text-gray-300 text-sm mb-3 line-clamp-2">
                        {product.description || "Aucune description"}
                      </p>

                      <div className="flex gap-2 mb-4">
                        {product.options
                          ?.find((opt) =>
                            opt.title?.toLowerCase().includes("color")
                          )
                          ?.values?.map((color) => (
                            <Badge
                              key={color.value}
                              className="bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-gray-200"
                            >
                              {color.value}
                            </Badge>
                          ))}

                        {product.options
                          ?.find((opt) =>
                            opt.title?.toLowerCase().includes("size")
                          )
                          ?.values?.map((size) => (
                            <Badge
                              key={size.value}
                              className="bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-gray-200"
                            >
                              {size.value}
                            </Badge>
                          ))}
                      </div>
                    </CardContent>
                  </Link>
                </Card>
              </motion.div>
            ))}
          </div>
        )}

        {!showMore && filteredProducts.length > 6 && (
          <div className="text-center">
            <Button
              onClick={() => setShowMore(true)}
              variant="outline"
              size="lg"
              className="border-rose-500 text-rose-500 hover:bg-rose-50"
            >
              Voir plus de produits ({filteredProducts.length - 6} restants)
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
