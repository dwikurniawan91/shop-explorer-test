import { useParams } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Link } from "react-router-dom";
import { useProduct } from "../hooks/useProduct";
import { Skeleton } from "../components/ui/skeleton";

export function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const productId = parseInt(id || "0");
  
  const { product, isLoading, error } = useProduct(productId);

  if (error) {
    return <div className="text-red-500 p-8">Error loading product: {(error as Error).message}</div>;
  }

  if (!isLoading && !product) {
    return <div className="text-center p-8">Product not found</div>;
  }

  return (
    <div className="max-w-7xl min-w-0 sm:min-w-[640px] md:min-w-[768px] lg:min-w-[1024px] xl:min-w-[1200px] mx-auto w-full p-4">
      <div className="mb-4">
        <Link to="/">
          <Button variant="outline">← Back to Products</Button>
        </Link>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {isLoading ? (
          <>
            <Skeleton className="h-[600px] w-full" />
            <div>
              <Skeleton className="h-10 w-3/4 mb-4" />
              <Skeleton className="h-6 w-1/4 mb-4" />
              <Skeleton className="h-8 w-1/3 mb-6" />
              <Skeleton className="h-32 w-full mb-4" />
              <Skeleton className="h-10 w-full" />
            </div>
          </>
        ) : (
          <>
            <div className="overflow-hidden rounded-xl">
              {product?.images && product.images.length > 0 ? (
                <img 
                  src={product.images[0]} 
                  alt={product.title} 
                  className="w-full h-auto object-cover"
                />
              ) : (
                <div className="bg-muted h-64 flex items-center justify-center">No image available</div>
              )}
            </div>
            
            <div>
              <h1 className="text-3xl font-bold mb-2">{product?.title}</h1>
              <div className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-sm mb-4">
                {product?.category.name}
              </div>
              <p className="text-2xl font-bold mb-4">${product?.price}</p>
              <div className="prose">
                <p>{product?.description}</p>
              </div>
              <Button className="mt-6">Add to Cart</Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

