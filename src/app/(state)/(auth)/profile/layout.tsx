"use client";

import Loading from "@/app/loading";
import HeroSection from "@/components/shared/HeroSection";
import useAuthStore from "@/stores/authStore";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function GaleryLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const router = useRouter();
  const { user, _hasHydrated } = useAuthStore();

  useEffect(() => {
    if (_hasHydrated && !user) {
      router.push("/");
    }
  }, [user, router, _hasHydrated]);

  if (!_hasHydrated) {
    return <Loading />;
  }

  return (
    <div>
      <HeroSection
        title="Mon profil"
        subtitle={
          user?.last_name?.toUpperCase() ||
          user?.first_name?.toUpperCase() ||
          "Bienvenue"
        }
        description=""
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
