import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

const SkeletonFeaturedCollectionsBlock = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6 ">
      <Card className="lg:col-span-1 flex flex-col overflow-hidden py-0">
        <Skeleton className="flex-grow w-full h-60" />
        <div className="p-6 space-y-3">
          <Skeleton className="h-6 w-3/4" />
          <Skeleton className="h-5 w-1/2" />
          <Skeleton className="h-10 w-full rounded" />
        </div>
      </Card>

      <Card className="lg:col-span-2 relative overflow-hidden py-0">
        <div className="aspect-[4/3] w-full relative">
          <Skeleton className="absolute inset-0 w-full h-full" />
          <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
            <div className="text-center text-white px-4 space-y-4">
              <Skeleton className="h-8 w-1/2 mx-auto" />
              <Skeleton className="h-5 w-3/4 mx-auto" />
              <Skeleton className="h-10 w-32 mx-auto rounded" />
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default SkeletonFeaturedCollectionsBlock;
