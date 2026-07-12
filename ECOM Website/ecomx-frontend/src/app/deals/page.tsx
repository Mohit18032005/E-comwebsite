"use client";

import React from "react";
import { useQuery } from "@tanstack/react-query";
import ProductCard from "@/components/ui/ProductCard";
import { api } from "@/lib/api";
import { mockProducts } from "@/lib/mockData";
import { Timer, Percent } from "lucide-react";
import { motion } from "framer-motion";

async function fetchProducts() {
  const data = await api.get("/v1/products");
  return data.data;
}

function addDiscount(p: any) {
  const discount = Math.floor(Math.random() * 30) + 10;
  return { ...p, discount, originalPrice: Math.round(Number(p.price) * 1.3) };
}

export default function DealsPage() {
  const { data: liveProducts, isLoading } = useQuery({
    queryKey: ["deals"],
    queryFn: fetchProducts,
    retry: 1,
  });

  const base = liveProducts && liveProducts.length > 0
    ? liveProducts.map((p: any) => ({
        id: p.id, name: p.name, price: Number(p.price),
        image: p.images?.[0]?.url || p.image || "https://images.unsplash.com/photo-1560393464-5c69a73c5770?w=600",
        category: p.category?.name || "Uncategorized", rating: p.rating || 4.5,
      }))
    : mockProducts;

  const products = base.map(addDiscount);

  return (
    <div className="pt-28 pb-20 px-6 max-w-7xl mx-auto">
      {/* Header Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12 relative overflow-hidden glass rounded-[3rem] p-10 md:p-14 flex flex-col md:flex-row items-center justify-between gap-8"
      >
        <div className="absolute top-0 right-0 w-80 h-80 bg-primary/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 left-10 w-40 h-40 bg-indigo-600/10 rounded-full blur-[60px]" />

        <div className="z-10 text-center md:text-left">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-xs font-black text-primary mb-5 uppercase tracking-widest">
            <Timer className="w-3 h-3" /> Limited Time Offers
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-4 leading-none">
            Flash <span className="shimmer-text">Sales</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-md">
            Unbeatable prices on premium tech and fashion. Grab them before they&apos;re gone!
          </p>
        </div>

        {/* Countdown */}
        <div className="flex items-center gap-4 z-10">
          {[["02", "Hours"], ["45", "Mins"], ["12", "Secs"]].map(([val, label]) => (
            <motion.div
              key={label}
              animate={{ scale: [1, 1.03, 1] }}
              transition={{ duration: 1, repeat: Infinity, delay: label === "Secs" ? 0 : label === "Mins" ? 0.3 : 0.6 }}
              className="glass-strong p-5 rounded-3xl text-center min-w-[90px]"
            >
              <span className="block text-3xl font-black text-white">{val}</span>
              <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">{label}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Deals Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[1, 2, 3, 4].map((i) => <div key={i} className="h-[400px] glass rounded-[2rem] animate-pulse" />)}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product: any) => (
            <div key={product.id} className="relative group">
              <div className="absolute top-4 left-4 z-20 bg-destructive text-white px-3 py-1.5 rounded-full text-xs font-black premium-shadow flex items-center gap-1">
                <Percent className="w-3 h-3" /> {product.discount}% OFF
              </div>
              <ProductCard product={{ id: product.id, name: product.name, price: product.price, image: product.image, category: product.category, rating: product.rating }} />
              <div className="absolute bottom-6 right-8 text-muted-foreground line-through text-sm opacity-60">
                ₹{product.originalPrice.toLocaleString("en-IN")}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
