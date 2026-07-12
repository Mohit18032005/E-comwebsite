"use client";

import React from "react";
import { useQuery } from "@tanstack/react-query";
import ProductCard from "@/components/ui/ProductCard";
import { api } from "@/lib/api";
import { mockProducts } from "@/lib/mockData";

async function fetchProducts() {
  const data = await api.get("/v1/products");
  return data.data;
}

export default function ProductList() {
  const { data: liveProducts, isLoading } = useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
    retry: 1,
    staleTime: 30_000,
  });

  const products = liveProducts && liveProducts.length > 0 ? liveProducts : mockProducts;

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-[420px] glass rounded-[2rem] animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
      {products.map((product: any) => (
        <ProductCard
          key={product.id}
          product={{
            id: product.id,
            name: product.name,
            price: Number(product.price),
            image:
              product.images?.[0]?.url ||
              product.image ||
              "https://images.unsplash.com/photo-1560393464-5c69a73c5770?w=600",
            category: product.category?.name || product.category || "Featured",
            rating: product.rating || 4.5,
            badge: product.badge,
          }}
        />
      ))}
    </div>
  );
}
