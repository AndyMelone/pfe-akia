import CollectionGrid from "@/app/(state)/_folders/components/CollectionGrid";
import ProductGrid from "@/app/(state)/products/_folders/components/ProductGrid";
import CTASection from "@/components/shared/CTASection";
import TestimonialsSection from "@/components/shared/TestimonialsSection";
import WhyChooseUsSection from "@/components/shared/WhyChooseUsSection";
import WelcomeModal from "@/components/WelcomeModal";
import HeroCarousel from "./_folders/components/HeroCarousel";

export default async function page() {
  return (
    <div className="min-h-screen ">
      <WelcomeModal />
      <main>
        <HeroCarousel />
        <CollectionGrid />
        <ProductGrid />
        <TestimonialsSection />
        <WhyChooseUsSection />
        <CTASection />
      </main>
    </div>
  );
}
