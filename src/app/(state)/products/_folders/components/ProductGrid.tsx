"use client";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useCategoryStore } from "@/stores/categoryStore";
import { useProductStore } from "@/stores/productsStore";
import { AnimatePresence, motion } from "framer-motion";
import React, { useState } from "react";
import ProductCard from "./ProductCard";
import ProductCardSkeleton from "./ProductCardSkeleton";
import ProductQuickView from "./ProductQuickView";

const ProductGrid = ({ length = 4 }: { length?: number }) => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [visibleCount, setVisibleCount] = useState(length);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);

  const { products, loading } = useProductStore();
  const { categories, loading: loadingCategories } = useCategoryStore();

  const filteredProducts =
    selectedCategory === "all"
      ? products
      : selectedCategory === "autre"
      ? products.filter(
          (product) => !product.categories || product.categories.length === 0
        )
      : products.filter((product) =>
          product.categories?.some((cat) => cat.id === selectedCategory)
        );

  const displayedProducts = filteredProducts.slice(0, visibleCount);

  const handleQuickView = (product: any) => {
    setSelectedProduct(product);
    setIsQuickViewOpen(true);
  };

  const handleShowMore = () => {
    setVisibleCount((prev) => prev + 4);
  };

  const handleShowLess = () => {
    setVisibleCount(length);
  };

  React.useEffect(() => {
    setVisibleCount(length);
  }, [selectedCategory, length]);

  const hasMoreProducts = visibleCount < filteredProducts.length;
  const isShowingMore = visibleCount > length;

  return (
    <>
      <section id="product" className="px-4 my-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl luxyna font-bold mb-4">
              Vêtements Vedettes
            </h2>
            <p className="text-lg text-muted-foreground">
              Découvrez notre sélection de pièces incontournables
            </p>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {Array.from({ length: 4 }).map((_, index) => (
                <ProductCardSkeleton key={index} />
              ))}
            </div>
          ) : (
            <>
              <Tabs
                value={selectedCategory}
                onValueChange={setSelectedCategory}
                className="mb-8"
              >
                <TabsList className="flex w-full max-w-4xl mx-auto overflow-x-auto scrollbar-hide space-x-2 p-1 bg-muted/50 h-10">
                  <TabsTrigger
                    value="all"
                    className="text-xs md:text-sm whitespace-nowrap data-[state=active]:bg-background data-[state=active]:text-foreground px-3 py-1 rounded-md hover:bg-muted transition-colors"
                  >
                    Tout voir
                    <span className="ml-1 text-xs text-muted-foreground">
                      ({products.length})
                    </span>
                  </TabsTrigger>

                  {loadingCategories ? (
                    <TabsTrigger
                      value="loading"
                      className="text-xs md:text-sm whitespace-nowrap"
                    >
                      <Skeleton className="h-4 w-24 bg-gray-200 animate-pulse rounded-lg" />
                    </TabsTrigger>
                  ) : (
                    categories.length > 0 &&
                    categories.map((category) => {
                      const count = products.filter((product) =>
                        product.categories?.some(
                          (cat) => cat.id === category.id
                        )
                      ).length;

                      return (
                        <TabsTrigger
                          key={category.id}
                          value={category.id}
                          className="text-xs md:text-sm whitespace-nowrap data-[state=active]:bg-background data-[state=active]:text-foreground px-3 py-1 rounded-md hover:bg-muted transition-colors"
                        >
                          {category.name}
                          <span className="ml-1 text-xs text-muted-foreground">
                            ({count})
                          </span>
                        </TabsTrigger>
                      );
                    })
                  )}
                </TabsList>

                <TabsContent value={selectedCategory} className="mt-8">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    <AnimatePresence>
                      {displayedProducts.length === 0 ? (
                        <div className="col-span-1 sm:col-span-2 lg:col-span-3 xl:col-span-4 text-center text-muted-foreground">
                          Aucun produit trouvé
                        </div>
                      ) : (
                        displayedProducts.map((product, index) => (
                          <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ delay: index * 0.1 }}
                          >
                            <ProductCard
                              product={product}
                              onQuickView={handleQuickView}
                            />
                          </motion.div>
                        ))
                      )}
                    </AnimatePresence>
                  </div>

                  {filteredProducts.length > length && (
                    <div className="text-center mt-6 text-sm text-muted-foreground">
                      Affichage de{" "}
                      {Math.min(visibleCount, filteredProducts.length)} sur{" "}
                      {filteredProducts.length} produits
                    </div>
                  )}
                </TabsContent>
              </Tabs>

              <div className="text-center mt-12 flex justify-center space-x-4">
                {hasMoreProducts && (
                  <Button
                    variant="outline"
                    size="lg"
                    className="px-8 py-3 text-lg hover-lift bg-transparent"
                    onClick={handleShowMore}
                  >
                    Voir 4 produits de plus
                  </Button>
                )}

                {isShowingMore && (
                  <Button
                    variant="default"
                    size="lg"
                    className="px-8 py-3 text-lg hover-lift"
                    onClick={handleShowLess}
                  >
                    Voir moins
                  </Button>
                )}
              </div>
            </>
          )}
        </div>
      </section>

      <ProductQuickView
        product={selectedProduct}
        isOpen={isQuickViewOpen}
        onClose={() => setIsQuickViewOpen(false)}
      />
    </>
  );
};

export default ProductGrid;
