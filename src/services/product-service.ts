import type { Product, Category } from "../types/product";

const API_URL = "https://api.escuelajs.co/api/v1";

export const productService = {
  getProducts: async (title?: string, categoryId?: number): Promise<Product[]> => {
    let url = `${API_URL}/products`;
    const params = new URLSearchParams();
    
    if (title) {
      params.append("title", title);
    }
    
    if (categoryId) {
      params.append("categoryId", categoryId.toString());
    }
    
    const queryString = params.toString();
    if (queryString) {
      url += `?${queryString}`;
    }
    
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }
    return response.json();
  },
  
  getProduct: async (id: number): Promise<Product> => {
    const response = await fetch(`${API_URL}/products/${id}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch product with id ${id}`);
    }
    return response.json();
  },
  
  getCategories: async (): Promise<Category[]> => {
    const response = await fetch(`${API_URL}/categories`);
    if (!response.ok) {
      throw new Error("Failed to fetch categories");
    }
    return response.json();
  }
};