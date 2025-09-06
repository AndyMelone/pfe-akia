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
        title="À Propos Akia"
        subtitle="Notre Histoire"
        description="Depuis notre création, nous nous engageons à offrir la plus belle mode de luxe, alliant tradition  et innovation moderne."
        buttonText="Découvrir nos produits"
        buttonLink="/products"
        secondaryButtonText="Voir notre collection"
        secondaryButtonLink="/collection"
        className="bg-[url('/images/about/heros-light.webp')] dark:bg-[url('/images/about/heros-dark.webp')]"
      />
      <div className="py-16">{children}</div>
    </div>
  );
}
