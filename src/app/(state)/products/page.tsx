import ProductGrid from "@/app/(state)/products/_folders/components/ProductGrid";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Akia - Nos Collections de Vêtements Femme & Luxe",
  description:
    "Explorez les collections exclusives d'Akia. Trouvez la pièce parfaite pour sublimer votre féminité en Côte d'Ivoire et en Afrique.",
  keywords: [
    "collections ",
    "produits ",
    " femme",
    " de luxe",
    "soutien-gorge",
    "culotte",
    "ensemble ",
    "nuisette",
    "body ",
    "corset",
    "porte-jarretelles",
    "acheter vêtements en ligne",
    "boutique vêtements Côte d'Ivoire",
    "vêtements Abidjan",
    "nouvelle collection vêtements",
    "vêtements grande taille",
    "vêtements mariage",
    "vêtements quotidienne",
    "Akia produits",
    "catalogue vêtements",
    "vêtements tendance",
    "sous-vêtements femme",
    "Akia Vêtements",
    "Côte d'Ivoire",
    "Afrique",
  ],
};

export default function page() {
  return (
    <div>
      <div className="py-16">
        <div className="container mx-auto px-4">
          <ProductGrid length={50} />
        </div>
      </div>
    </div>
  );
}
