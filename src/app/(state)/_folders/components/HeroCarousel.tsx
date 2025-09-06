"use client";

import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect } from "react";

const HeroCarousel = () => {
  const [api, setApi] = React.useState<CarouselApi>();

  useEffect(() => {
    if (!api) {
      return;
    }

    const autoplay = setInterval(() => {
      api.scrollNext();
    }, 5000);

    return () => clearInterval(autoplay);
  }, [api]);

  const slides = [
    {
      id: 1,
      title: "Collection Printemps",
      subtitle: "Nouvelle Collection",
      description: "Découvrez notre nouvelle collection de vêtements élégants",
      image: "/images/heros/heros-picture2.webp",
      cta: "Découvrir",
      link: "/collection",
    },
    {
      id: 2,
      title: "Offres Exceptionnelles",
      subtitle: "Jusqu'à -50%",
      description: "Profitez de nos offres sur une sélection de produits",
      image: "/images/heros/heros-picture1.webp",
      cta: "Voir les offres",
      link: "/products",
    },
    {
      id: 3,
      title: "Élégance Intemporelle",
      subtitle: "Luxe & Confort",
      description: "L'art de la mode africaine à son apogée",
      image: "/images/heros/heros-picture3.webp",
      cta: "Explorer",
      link: "/products",
    },
  ];

  return (
    <section className="relative h-4/5">
      <Carousel
        className="h-full"
        setApi={setApi}
        opts={{
          align: "start",
          loop: true,
        }}
      >
        <CarouselContent>
          {slides.map((slide, index) => (
            <CarouselItem key={slide.id} className="relative h-screen">
              <div className="absolute inset-0">
                <Image
                  src={slide.image}
                  alt={slide.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-in-out"
                  width={1920}
                  height={800}
                  priority={index === 0}
                  loading={index === 0 ? "eager" : "lazy"}
                />
                <div className="absolute inset-0 bg-black/30" />
              </div>

              <div className="relative z-10 h-full flex items-center justify-center">
                <div className="text-center text-white max-w-4xl mx-auto px-4 animate-fade-in">
                  <p className="text-lg md:text-xl mb-4 font-light tracking-wide opacity-90 animate-slide-up">
                    {slide.subtitle}
                  </p>
                  <h1 className="text-5xl luxyna md:text-9xl font-serif font-bold mb-6 animate-scale-in">
                    {slide.title}
                  </h1>
                  <p className="text-lg  md:text-xl mb-8 max-w-2xl mx-auto font-light opacity-95 animate-fade-in animation-delay-300">
                    {slide.description}
                  </p>
                  <Button
                    asChild
                    size="lg"
                    className="bg-white rounded-none text-black hover:bg-white/90 px-8 py-3 text-lg font-medium transition-all duration-300 hover:scale-105 animate-fade-in animation-delay-500"
                  >
                    <Link href={slide.link}>
                      {slide.cta}
                      <ChevronRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </section>
  );
};

export default HeroCarousel;
