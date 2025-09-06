"use client";

import FeaturedCollectionsBlock1 from "@/app/(state)/collection/_folders/components/FeaturedCollectionsBlock1";
import FeaturedCollectionsBlock2 from "@/app/(state)/collection/_folders/components/FeaturedCollectionsBlock2";
import SkeletonFeaturedCollectionsBlock from "@/app/(state)/collection/_folders/components/SkeletonFeaturedCollectionsBlock";
import { useCollectionStore } from "@/stores/collectionStore";

const Page = () => {
  const { collections, loading } = useCollectionStore();

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto ">
        <SkeletonFeaturedCollectionsBlock />
      </div>
    );
  }

  if (!collections || collections.length === 0) {
    return (
      <div className="text-center  py-20 text-muted-foreground">
        Aucune collection disponible pour le moment.
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl luxyna font-bold mb-4">Nos Collections</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Découvrez notre sélection de vêtements, alliant élégance et confort
        </p>
      </div>

      <div className="max-w-6xl mx-auto space-y-6">
        {collections.map((collection, index) =>
          index % 2 === 0 ? (
            <FeaturedCollectionsBlock1
              key={collection.id}
              collection={collection}
            />
          ) : (
            <FeaturedCollectionsBlock2
              key={collection.id}
              collection={collection}
            />
          )
        )}
      </div>
    </div>
  );
};

export default Page;
