"use client";

import HeroSection from "@/components/shared/HeroSection";
import React from "react";

export default function GaleryLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
      <HeroSection
        title=""
        subtitle="Decouvrez notre Galerie de vêtements"
        description="Explorez notre galerie de vêtements de luxe, où chaque pièce est une œuvre d'art conçue pour sublimer votre beauté et votre élégance."
        buttonText="Voir les nouveautés"
        buttonLink="/products"
        secondaryButtonText="Voir notre collection"
        secondaryButtonLink="/collection"
        className="bg-[url('/images/gallery/heros-light.webp')] dark:bg-[url('/images/gallery/heros-dark.webp')]"
      />
      <div className="py-16">{children}</div>
    </div>
  );
}
