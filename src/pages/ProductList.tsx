import { useState } from "react";
import { ProductCard } from "../components/ProductCard";
import { Input } from "../components/ui/input";
import type { Category } from "../types/product";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "../components/ui/select";
import { ProductSkeletonGrid } from "../components/ProductSkeletonGrid";
import { useProducts } from "../hooks/useProducts";
import { useCategories } from "../hooks/useCategories";

export function ProductList() {
  const [searchTitle, setSearchTitle] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<number | undefined>();
  
  const { categories } = useCategories();
  const { products, isLoading, error } = useProducts({
    searchTitle,
    selectedCategory,
  });

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTitle(e.target.value);
  };

  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const categoryId = e.target.value ? parseInt(e.target.value) : undefined;
    setSelectedCategory(categoryId);
  };

  

 
  return (
    <div className="max-w-7xl min-w-0 sm:min-w-[640px] md:min-w-[768px] lg:min-w-[1024px] xl:min-w-[1200px] mx-auto w-full px-4">
      <h1 className="text-2xl font-bold mb-6">Our Products</h1>
      
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="w-full md:w-1/2 max-w-sm">
          <Input 
            type="text" 
            placeholder="Search by product title..." 
            value={searchTitle}
            onChange={handleSearch}
            className="w-full"
          />
        </div>
        
        <div className="w-full md:w-[400px]">
          <Select onValueChange={(value) => handleCategoryChange({ target: { value } } as any)} defaultValue="all">
            <SelectTrigger>
              <SelectValue placeholder="Select a category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories?.map((category: Category) => (
                <SelectItem key={category.id} value={String(category.id)}>
                  {category.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
       { error &&  (
            <div className="text-red-500 p-8">Error loading products: {(error as Error).message}</div>
       )}

      {!isLoading && products?.length === 0 && (
        <div className="flex justify-center p-8">No products found.</div>
      )}

      {isLoading && (
        <ProductSkeletonGrid 
          count={12} 
          cols={{ default: 1, sm: 2, md: 3, lg: 4 }}
          gap={6}
        />
      )}
      {!isLoading && products && products.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

