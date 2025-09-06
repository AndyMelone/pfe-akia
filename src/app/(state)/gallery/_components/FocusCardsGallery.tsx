"use client";

import { useProductStore } from "@/stores/productsStore";
import { useState } from "react";
import { Card } from "../../../../components/ui/focus-cards";
import CardSkeleton from "./CardSkeleton";

type Card = {
  title: string;
  src: string;
  handle: string;
  images: string[];
};

export function FocusCardsGallery() {
  const [hovered, setHovered] = useState<number | null>(null);
  const { products, loading } = useProductStore();

  const cards = products.map((product) => ({
    title: product.title,
    src: product.thumbnail,
    images: product.images ? product.images.map((img) => img.url) : [],
    handle: product.handle,
  }));

  return (
    <>
      {loading ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mx-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <CardSkeleton key={index} />
            ))}
          </div>
        </>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 max-w-7xl mx-auto md:px-8 w-full">
            {cards.map((card, index) => (
              <Card
                key={card.title}
                card={card}
                index={index}
                hovered={hovered}
                images={card.images}
                setHovered={setHovered}
              />
            ))}
          </div>
        </>
      )}
    </>
  );
}
