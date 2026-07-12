"use client";

import React from "react";
import { useQuery } from "@tanstack/react-query";
import ProductCard from "@/components/ui/ProductCard";
import { api } from "@/lib/api";
import { mockProducts } from "@/lib/mockData";
import { Sparkles } from "lucide-react";
import { motion } from "framer-motion";

async function fetchProducts() {
  const data = await api.get("/v1/products");
  return [...data.data].reverse();
}

export default function NewArrivalsPage() {
  const { data: liveProducts, isLoading } = useQuery({
    queryKey: ["new-arrivals"],
    queryFn: fetchProducts,
    retry: 1,
  });

  const products = liveProducts && liveProducts.length > 0
    ? liveProducts.map((p: any) => ({
        id: p.id, name: p.name, price: Number(p.price),
        image: p.images?.[0]?.url || p.image || "https://images.unsplash.com/photo-1560393464-5c69a73c5770?w=600",
        category: p.category?.name || "Uncategorized", rating: p.rating || 4.5,
      }))
    : [...mockProducts].reverse();

  return (
    <div className="pt-28 pb-20 px-6 max-w-7xl mx-auto">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-16 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-xs font-black text-primary mb-6 uppercase tracking-widest"
        >
          <Sparkles className="w-3 h-3" /> Fresh Drops
        </motion.div>
        <h1 className="text-5xl md:text-6xl font-black text-white mb-5">
          Latest <span className="shimmer-text">Arrivals</span>
        </h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Be the first to own the latest innovations in tech and the freshest styles in fashion.
        </p>
      </motion.div>

      {/* Products Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[1, 2, 3, 4].map((i) => <div key={i} className="h-[400px] glass rounded-[2rem] animate-pulse" />)}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product: any, i: number) => (
            <div key={product.id} className="relative group">
              {i < 4 && (
                <div className="absolute top-4 right-4 z-20 primary-gradient text-white px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest premium-shadow">
                  NEW
                </div>
              )}
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
