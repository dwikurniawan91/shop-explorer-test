import { useQuery } from "@tanstack/react-query";
import { productService } from "../services/product-service";

export function useProduct(productId: number) {
  const { data: product, isLoading, error } = useQuery({
    queryKey: ["product", productId],
    queryFn: () => productService.getProduct(productId),
    enabled: !!productId,
  });

  return { product, isLoading, error };
}

