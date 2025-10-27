import { useQuery } from "@tanstack/react-query";
import { productService } from "../services/product-service";

export function useCategories() {
  const { data: categories, isLoading, error } = useQuery({
    queryKey: ["categories"],
    queryFn: productService.getCategories,
  });

  return { categories, isLoading, error };
}

