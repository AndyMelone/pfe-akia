import { FocusCardsGallery } from "@/app/(state)/gallery/_components/FocusCardsGallery";

export default function page() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold luxyna mb-4 text-foreground">
          Notre Galerie de vêtements
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Découvrez notre galerie de vêtements, alliant élégance et confort
        </p>
      </div>
      <FocusCardsGallery />
    </div>
  );
}
