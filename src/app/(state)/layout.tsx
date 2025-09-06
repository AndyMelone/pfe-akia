"use client";

import { useAppStore } from "@/stores/appStore";
import { Loader2 } from "lucide-react";

export default function GaleryLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { isUpdating } = useAppStore();

  if (isUpdating) {
    return (
      <div className="fixed inset-0 z-50 bg-white dark:bg-black flex flex-col items-center justify-center">
        <Loader2 className="h-10 w-10 animate-spin text-primary mb-4" />
        <p className="text-lg text-black dark:text-white">
          Enregistrement des modifications...
        </p>
      </div>
    );
  }
  return <div>{children}</div>;
}
