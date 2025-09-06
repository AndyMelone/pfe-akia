import { cn } from "@/lib/utils";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { ShimmerButton } from "../magicui/shimmer-button";
import { ShinyButton } from "../magicui/shiny-button";

interface HeroSectionProps {
  title: string;
  subtitle?: string;
  description: string;
  buttonText?: string;
  buttonLink?: string;
  showSecondaryButton?: boolean;
  secondaryButtonText?: string;
  secondaryButtonLink?: string;
  className?: string;
}

const HeroSection = ({
  title,
  subtitle,
  description,
  buttonText = "Découvrir la collection",
  buttonLink = "/products",
  showSecondaryButton = true,
  secondaryButtonText = "Nos nouveautés",
  secondaryButtonLink = "/nouveautes",
  className = "bg-[url('/images/products/heros-light.webp')] dark:bg-[url('/images/products/heros-dark.webp')]",
}: HeroSectionProps) => {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden ">
      <div
        className={cn(
          "absolute inset-0 luxury-gradient  bg-cover bg-center",
          className
        )}
      ></div>

      <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
        <div className="animate-fade-in">
          <h1 className="text-5xl luxyna md:text-9xl font-serif font-bold text-foreground mb-6 text-shadow">
            {subtitle && (
              <span className="block text-primary  text-6xl md:text-8xl mb-4">
                {subtitle}
              </span>
            )}
            {title}
          </h1>

          <p className="text-lg md:text-xl text-foreground/80 mb-8 max-w-2xl mx-auto leading-relaxed">
            {description}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up">
            <ShimmerButton
              className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70  text-lg font-medium transition-all duration-300 hover-lift group"
              onClick={() => (window.location.href = buttonLink)}
            >
              <ShoppingBag className="mr-2 h-5 w-5" />
              {buttonText}
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </ShimmerButton>

            {showSecondaryButton && (
              <ShinyButton
                className="px-8 py-3 text-lg font-medium border-2 hover:bg-foreground/5 transition-all duration-300"
                onClick={() => (window.location.href = secondaryButtonLink)}
              >
                {secondaryButtonText}
              </ShinyButton>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
