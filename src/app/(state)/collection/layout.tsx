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
        subtitle="Découvrez notre collection de vêtements"
        description="Explorez notre collection de vêtements de luxe, où chaque pièce est une œuvre d'art conçue pour sublimer votre beauté et votre élégance."
        buttonText="Voir les nouveautés"
        buttonLink="/products"
        secondaryButtonText="Voir notre collection"
        secondaryButtonLink="/collection"
        className="bg-[url('/images/collection/heros-dark.webp')] dark:bg-[url('/images/collection/heros-light.webp')]"
      />
      <div className="py-16">{children}</div>
    </div>
  );
}
