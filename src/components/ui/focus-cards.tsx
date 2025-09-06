"use client";
import React from "react";
import { motion } from "motion/react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalTrigger,
} from "../ui/animated-modal";
import { Eye } from "lucide-react";
import Image from "next/image";
import { Button } from "./button";

export const Card = React.memo(
  ({
    card,
    index,
    hovered,
    images,
    setHovered,
  }: {
    card: any;
    index: number;
    hovered: number | null;
    images: string[];
    setHovered: React.Dispatch<React.SetStateAction<number | null>>;
  }) => {
    const router = useRouter();
    return (
      <div
        onMouseEnter={() => setHovered(index)}
        onMouseLeave={() => setHovered(null)}
        className={cn(
          "relative bg-gray-100 dark:bg-neutral-900 overflow-hidden h-60 md:h-96 w-full transition-all duration-300 ease-out",
          hovered !== null && hovered !== index && "blur-sm scale-[0.98]"
        )}
      >
        <Modal>
          <ModalTrigger className="w-full rounded-none h-full relative ">
            <Image
              src={card.src || "/images/akia/akia6.webp"}
              alt={card.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover rounded-none  w-full h-full"
              quality={90}
            />
            <div
              className={cn(
                "absolute inset-0 bg-black/50 flex items-end py-8 px-4 transition-opacity duration-300 border",
                hovered === index ? "opacity-100" : "opacity-0"
              )}
            >
              <div className="text-xl md:text-2xl text-start font-medium bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-200">
                {card.title}
              </div>
            </div>
          </ModalTrigger>
          <ModalBody>
            <ModalContent>
              <h4 className="text-lg md:text-2xl text-neutral-600 dark:text-neutral-100 font-bold text-center mb-8 ">
                <span className="px-1 py-0.5 rounded-md bg-gray-100 dark:bg-neutral-800 dark:border-neutral-700 border border-gray-200">
                  {card.title}
                </span>{" "}
              </h4>
              <div className="flex justify-center items-center">
                {images.length > 0 ? (
                  images.map((image, idx) => (
                    <motion.div
                      key={"images" + idx}
                      style={{
                        rotate: Math.random() * 20 - 10,
                      }}
                      whileHover={{
                        scale: 1.1,
                        rotate: 0,
                        zIndex: 100,
                      }}
                      whileTap={{
                        scale: 1.1,
                        rotate: 0,
                        zIndex: 100,
                      }}
                      className=" -mr-4 mt-4  bg-white dark:bg-neutral-800 dark:border-neutral-700  shrink-0 overflow-hidden"
                    >
                      <Image
                        src={image}
                        alt="bali images"
                        width="500"
                        height="500"
                        className=" h-20 w-20 md:h-40 md:w-40 object-cover shrink-0 hover:scale-150 transition-transform duration-300 ease-in-out"
                      />
                    </motion.div>
                  ))
                ) : (
                  <div className="text-center text-gray-500">
                    Aucune image disponible
                  </div>
                )}
              </div>
            </ModalContent>
            <ModalFooter className="gap-4">
              <Button
                onClick={() => setHovered(null)}
                className="px-2 py-1 bg-gray-200 text-black dark:bg-black dark:border-black dark:text-white border border-gray-300 rounded-md text-sm w-28 hover:bg-gray-300 dark:hover:bg-neutral-800"
              >
                Cancel
              </Button>
              <Button
                onClick={() => {
                  setHovered(null);
                  router.push(`/products/${card.handle}`);
                }}
                className="bg-black flex justify-center items-center gap-3 text-white dark:bg-white dark:text-black text-sm px-2 py-1 rounded-md border border-black w-28"
              >
                Voir
                <Eye className="" size={16} />
              </Button>
            </ModalFooter>
          </ModalBody>
        </Modal>
      </div>
    );
  }
);

Card.displayName = "Card";
