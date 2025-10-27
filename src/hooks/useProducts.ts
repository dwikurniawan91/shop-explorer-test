import { useQuery } from "@tanstack/react-query";
import { productService } from "../services/product-service";
import { useDebounce } from "./useDebounce";

interface UseProductsOptions {
  searchTitle?: string;
  selectedCategory?: number;
  debounceDelay?: number;
}

export function useProducts({ 
  searchTitle = "", 
  selectedCategory,
  debounceDelay = 500 
}: UseProductsOptions = {}) {
  const debouncedSearchTitle = useDebounce(searchTitle, debounceDelay);
  
  const { data: products, isLoading, error } = useQuery({
    queryKey: ["products", debouncedSearchTitle, selectedCategory],
    queryFn: () => productService.getProducts(debouncedSearchTitle, selectedCategory),
  });

  return { products, isLoading, error };
}

