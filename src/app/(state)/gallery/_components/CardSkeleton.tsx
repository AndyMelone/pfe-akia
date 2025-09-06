import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

const CardSkeleton = () => {
  return (
    <Card className="group relative overflow-hidden bg-card hover-lift cursor-pointer transition-all duration-500 p-0">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Skeleton className="w-full h-full bg-gray-200 animate-pulse" />
      </div>
    </Card>
  );
};

export default CardSkeleton;
