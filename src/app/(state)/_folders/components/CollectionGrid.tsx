"use client";

import { Card, CardContent } from "@/components/ui/card";
import { useCollectionStore } from "@/stores/collectionStore";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "../../../../components/ui/button";
import CollectionCardSkeleton from "../../collection/_folders/components/CollectionCardSkeleton";

const CollectionGrid = () => {
  const router = useRouter();
  const { collections, loading } = useCollectionStore();
  return (
    <section className="py-16 ">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl luxyna font-bold mb-4">Nos Collections</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explorez notre gamme complète de vêtements de luxe, conçue pour vous
            sublimer
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {Array.from({ length: 3 }).map((_, index) => (
              <CollectionCardSkeleton key={index} />
            ))}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {collections ? (
                collections.slice(0, 3).map((collection) => (
                  <Link
                    key={collection.handle}
                    href={"/collection/" + collection.handle + "#collection"}
                    passHref
                    prefetch={false}
                    className="group"
                  >
                    <Card className="overflow-hidden hover:shadow-lg transition-all p-0 duration-300 hover:-translate-y-1 rounded-none">
                      <CardContent className="p-0 relative aspect-square border ">
                        <Image
                          src={
                            collection.products?.at(0)?.thumbnail ||
                            "/images/akia/akia6.webp"
                          }
                          alt={collection.title}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px)  50vw, 33vw"
                          className="w-full  h-full object-cover group-hover:scale-115 scale-105 transition-transform duration-300"
                          quality={85}
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <h3 className="text-white text-xl luxyna font-semibold text-center">
                            {collection.title}
                          </h3>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))
              ) : (
                <>
                  <div className="col-span-2 md:col-span-3 text-center">
                    <p className="text-lg text-muted-foreground">
                      Aucune collection disponible pour le moment.
                    </p>
                  </div>
                </>
              )}
            </div>
            <div className="text-center mt-12">
              <Button
                variant="outline"
                size="lg"
                className="px-8 py-3 text-lg hover-lift"
                onClick={() => router.push("/collection")}
              >
                Voir plus
              </Button>
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default CollectionGrid;
