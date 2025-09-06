import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { HttpTypes } from "@medusajs/types";
import Image from "next/image";
import Link from "next/link";

interface Props {
  collection: HttpTypes.StoreCollection;
}

const FeaturedCollectionsBlock1 = ({ collection }: Props) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
      <Card className="lg:col-span-1 group flex flex-col overflow-hidden hover:shadow-xl transition-all duration-300 py-0">
        <div className="flex-grow overflow-hidden">
          <Image
            src={
              collection.products?.at(0)?.images?.at(0)?.url ||
              "/images/akia/akia6.webp"
            }
            alt={collection.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            width={500}
            height={500}
          />
        </div>

        <div className="p-6">
          <h3 className="text-2xl luxyna font-bold mb-2">{collection.title}</h3>

          <Link href={`/collection/${collection.handle}`}>
            <Button className="w-full bg-pink-500 hover:bg-pink-600">
              Découvrir
            </Button>
          </Link>
        </div>
      </Card>

      <Card className="lg:col-span-2 group overflow-hidden hover:shadow-xl transition-all duration-300 relative py-0">
        <div className="aspect-[4/3] overflow-hidden">
          <Image
            src={
              collection.products?.at(0)?.images?.at(0)?.url ||
              "/images/akia/akia6.webp"
            }
            alt="Collection principale"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            width={800}
            height={500}
          />
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
            <div className="text-center text-white">
              <h2 className="text-3xl luxyna font-bold mb-4">
                {collection.title}
              </h2>
              <p className="mb-4">Découvrez nos dernières créations</p>
              <Button variant="secondary" size="lg">
                Découvrir
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default FeaturedCollectionsBlock1;
