import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import React from "react";

const CollectionCardSkeleton: React.FC = () => {
  return (
    <div className="group mx-2">
      <Card className="overflow-hidden hover:shadow-lg transition-all p-0 duration-300 hover:-translate-y-1">
        <CardContent className="p-0 relative aspect-square border">
          <div className="w-full h-full">
            <Skeleton className="w-full h-full bg-gray-200 animate-pulse" />
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <Skeleton className="h-6 w-3/4 bg-gray-200 animate-pulse" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CollectionCardSkeleton;
