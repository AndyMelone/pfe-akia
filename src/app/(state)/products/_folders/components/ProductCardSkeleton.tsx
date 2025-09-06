import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

const ProductCardSkeleton: React.FC = () => {
  return (
    <Card className="group relative overflow-hidden bg-card hover-lift cursor-pointer transition-all duration-500 p-0">
      <div className="absolute top-3 left-3 z-20 flex flex-col gap-1">
        <Skeleton className="h-5 w-16 bg-gray-200 animate-pulse" />
      </div>

      <div className="relative aspect-[3/4] overflow-hidden">
        <Skeleton className="w-full h-full bg-gray-200 animate-pulse" />
        <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 flex space-x-1">
          {Array.from({ length: 3 }).map((_, index) => (
            <Skeleton
              key={index}
              className="w-2 h-2 rounded-full bg-gray-200 animate-pulse"
            />
          ))}
        </div>
        <div className="absolute inset-0 bg-black/20 flex items-center justify-center gap-2 opacity-0 transition-opacity duration-300">
          <Skeleton className="h-8 w-20 bg-gray-200 animate-pulse" />
          <Skeleton className="h-8 w-20 bg-gray-200 animate-pulse" />
        </div>
      </div>

      <CardContent className="p-4">
        <Skeleton className="h-6 w-3/4 mb-2 bg-gray-200 animate-pulse" />
        <Skeleton className="h-10 w-full mb-3 bg-gray-200 animate-pulse" />
        <div className="flex items-center gap-1 mb-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <Skeleton
              key={index}
              className="w-4 h-4 rounded-full bg-gray-200 animate-pulse"
            />
          ))}
        </div>
        <div className="flex items-center justify-between">
          <Skeleton className="h-6 w-20 bg-gray-200 animate-pulse" />
          <Skeleton className="h-4 w-16 bg-gray-200 animate-pulse" />
        </div>
      </CardContent>
    </Card>
  );
};

export default ProductCardSkeleton;
