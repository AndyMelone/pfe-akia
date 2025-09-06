"use client";

import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import React, { useState } from "react";

interface ImageGalleryProps {
  images: string[];
  alt: string;
}

const ImageGallery: React.FC<ImageGalleryProps> = ({ images, alt }) => {
  const [selectedImage, setSelectedImage] = useState(0);

  const nextImage = () => {
    setSelectedImage((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setSelectedImage((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="space-y-4 " id="image-gallery">
      <div className="relative aspect-square rounded-none overflow-hidden  bg-muted">
        {images[selectedImage] ? (
          <Image
            src={images[selectedImage] || "/images/akia/akia2.webp"}
            alt={alt}
            className="w-full rounded-none h-full object-cover transition-transform duration-300 hover:scale-105"
            width={500}
            height={500}
          />
        ) : (
          <Image
            src={"/images/akia/akia2.webp"}
            alt={alt}
            className="w-full rounded-none h-full object-cover transition-transform duration-300 hover:scale-105"
            width={500}
            height={500}
          />
        )}

        {images.length > 1 && (
          <>
            <Button
              variant="ghost"
              size="icon"
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur hover:bg-background/90"
              onClick={prevImage}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur hover:bg-background/90"
              onClick={nextImage}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </>
        )}

        {images.length > 1 && (
          <div className="absolute bottom-4 right-4 bg-background/80 backdrop-blur rounded-full px-3 py-1 text-sm">
            {selectedImage + 1} / {images.length}
          </div>
        )}
      </div>

      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-2">
          {images.map((image, index) => (
            <button
              key={index}
              className={`flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                selectedImage === index
                  ? "border-primary shadow-md"
                  : "border-border hover:border-primary/50"
              }`}
              onClick={() => setSelectedImage(index)}
            >
              <Image
                src={image || "/images/akia/akia2.webp"}
                alt={`${alt} ${index + 1}`}
                className="w-full h-full object-cover"
                width={500}
                height={500}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ImageGallery;
