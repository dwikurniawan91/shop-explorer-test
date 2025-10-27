import { ProductCardSkeleton } from "./ProductCardSkeleton";

interface ProductSkeletonGridProps {
  count?: number;
  cols?: {
    default?: 1 | 2 | 3 | 4 | 5 | 6;
    sm?: 1 | 2 | 3 | 4 | 5 | 6;
    md?: 1 | 2 | 3 | 4 | 5 | 6;
    lg?: 1 | 2 | 3 | 4 | 5 | 6;
    xl?: 1 | 2 | 3 | 4 | 5 | 6;
    "2xl"?: 1 | 2 | 3 | 4 | 5 | 6;
  };
  gap?: 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12;
  className?: string;
}

const gridColsMap: Record<number, string> = {
  1: 'grid-cols-1',
  2: 'grid-cols-2',
  3: 'grid-cols-3',
  4: 'grid-cols-4',
  5: 'grid-cols-5',
  6: 'grid-cols-6',
};

const gapMap: Record<number, string> = {
  1: 'gap-1',
  2: 'gap-2',
  3: 'gap-3',
  4: 'gap-4',
  5: 'gap-5',
  6: 'gap-6',
  8: 'gap-8',
  10: 'gap-10',
  12: 'gap-12',
};

export function ProductSkeletonGrid({ 
  count = 12,
  cols = { default: 1, sm: 2, md: 3, lg: 4 },
  gap = 6,
  className = ""
}: ProductSkeletonGridProps) {
  const buildGridClass = () => {
    const classes = [];
    
    if (cols.default) classes.push(gridColsMap[cols.default]);
    if (cols.sm) classes.push(`sm:${gridColsMap[cols.sm]}`);
    if (cols.md) classes.push(`md:${gridColsMap[cols.md]}`);
    if (cols.lg) classes.push(`lg:${gridColsMap[cols.lg]}`);
    if (cols.xl) classes.push(`xl:${gridColsMap[cols.xl]}`);
    if (cols["2xl"]) classes.push(`2xl:${gridColsMap[cols["2xl"]]}`);
    
    return classes.join(' ');
  };

  return (
    <div className={`grid ${buildGridClass()} ${gapMap[gap]} ${className}`}>
      <ProductCardSkeleton count={count} />
    </div>
  );
}

