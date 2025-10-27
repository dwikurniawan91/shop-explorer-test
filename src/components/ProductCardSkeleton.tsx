import { Card, CardContent, CardHeader } from "./ui/card";
import { Skeleton } from "./ui/skeleton";

interface ProductCardSkeletonProps {
  count?: number;
  className?: string;
}

export function ProductCardSkeleton({ count = 1, className = "" }: ProductCardSkeletonProps) {
  return (
    <>
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className={`w-full ${className}`}>
          <Card className="w-full overflow-hidden">
            <Skeleton className="h-48 w-full" />
            <CardHeader>
              <Skeleton className="h-6 w-3/4" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-4 w-full mb-2" />
              <Skeleton className="h-4 w-5/6 mb-4" />
              <Skeleton className="h-6 w-1/4" />
            </CardContent>
          </Card>
        </div>
      ))}
    </>
  );
}

