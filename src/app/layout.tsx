import { CookieModal } from "@/components/cookie-modal";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { Toaster } from "@/components/ui/sonner";
import { GoogleAnalytics } from "@next/third-parties/google";
import type { Metadata } from "next";
import "./fonts.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Akia",
  description:
    "Découvrez Akia, votre destination exclusive pour les vêtements de luxe en Côte d'Ivoire et partout en Afrique.",
  keywords: [
    "luxe",
    "mode",
    "femme",
    "soutien-gorge",
    "culotte",
    "nuisette",
    "body",
    "Vètements de luxe",
    "Vètements sexy",
    "Vètements élégante",
    "Vètements confortable",
    "Vètements en dentelle",
    "Vètements en soie",
    "Vètements en coton",
    "Vètements pour femme",
    "Vètements de créateur",
    "Vètements de mariage",
    "Vètements de nuit",
    "Vètements de tous les jours",
    "Vètements de sport",
    "Vètements de maternité",
    "Vètements grande taille",
    "Vètements éthique",
    "Vètements éco-responsable",
    "Vètements personnalisée",
    "Vètements en promotion",
    "Vètements en solde",
    "Vètements tendance",
    "Vètements intemporelle",
    "Vètements de qualité",
    "Vètements pour toutes les occasions",
    "Akia ",
    "sous-vêtements femme",
    "soutien-gorge",
    "culotte",
    "nuisette",
    "corset",
    "porte-jarretelles",
    "boutique vente en ligne",
    "acheter vêtements Côte d'Ivoire",
    "e-commerce vêtements Afrique",
    "mode femme",
    "intime femme",
    "confiance en soi",
    "féminité",
    "séduction",
    "Abidjan ",
    " Ghana",
    "Akia",
    "femme",
    "luxe",
    "Côte d'Ivoire",
    "Afrique",
  ],
  authors: [
    {
      name: "Akia",
      url: "https://akia.data354.com/",
    },
  ],
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://akia.data354.com/",
    media: {
      "only screen and (max-width: 600px)": "https://akia.data354.com/",
    },
    types: {
      "application/rss+xml": "https://akia.data354.com//rss.xml",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <GoogleAnalytics
          gaId={process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS ?? ""}
        />
        <Toaster />
        <CookieModal />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
