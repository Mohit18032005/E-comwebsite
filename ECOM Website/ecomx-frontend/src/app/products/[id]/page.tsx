"use client";

import React from "react";
import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { Star, ShoppingCart, Heart, ShieldCheck, Truck, RotateCcw, ChevronLeft } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { api } from "@/lib/api";
import { cn } from "@/lib/utils";

async function fetchProduct(id: string) {
  const data = await api.get(`/v1/products/${id}`);
  return data.data;
}

export default function ProductDetailPage() {
  const { id } = useParams();
  const { data: product, isLoading, error } = useQuery({
    queryKey: ["product", id],
    queryFn: () => fetchProduct(id as string),
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto animate-pulse">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="h-[600px] glass rounded-[3rem]" />
          <div className="space-y-6">
            <div className="h-10 w-1/4 bg-white/5 rounded-full" />
            <div className="h-20 w-3/4 bg-white/5 rounded-2xl" />
            <div className="h-8 w-1/3 bg-white/5 rounded-full" />
            <div className="h-32 w-full bg-white/5 rounded-2xl" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="pt-32 pb-20 px-6 text-center">
        <h1 className="text-2xl font-bold text-white mb-4">Product Not Found</h1>
        <Link href="/shop" className="text-primary hover:underline">Return to Shop</Link>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-20 px-6 max-w-7xl mx-auto">
      <Link href="/shop" className="inline-flex items-center gap-2 text-muted-foreground hover:text-white mb-8 transition-colors">
        <ChevronLeft className="w-4 h-4" />
        Back to Shop
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Product Images */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="relative h-[600px] glass rounded-[3rem] overflow-hidden group"
        >
          <Image
            src={product.images?.[0]?.url || product.image || "https://images.unsplash.com/photo-1560393464-5c69a73c5770?w=800"}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-1000"
            unoptimized
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
        </motion.div>

        {/* Product Details */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-[10px] font-black text-primary mb-6 uppercase tracking-widest w-fit">
            {product.category?.name || "Featured Product"}
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
            {product.name}
          </h1>

          <div className="flex items-center gap-4 mb-8">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className={cn("w-4 h-4", i <= (product.rating || 4.5) ? "text-yellow-500 fill-yellow-500" : "text-white/10")} />
              ))}
            </div>
            <span className="text-sm text-muted-foreground font-medium">({product.reviewCount || 0} customer reviews)</span>
          </div>

          <div className="text-3xl font-black text-white mb-8">
            ₹{Number(product.price).toLocaleString()}
          </div>

          <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
            {product.description || "No description available for this product."}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <button className="flex-1 primary-gradient text-white py-5 rounded-2xl font-bold flex items-center justify-center gap-3 premium-shadow group">
              <ShoppingCart className="w-5 h-5 group-hover:scale-110 transition-transform" />
              Add to Cart
            </button>
            <button className="p-5 glass rounded-2xl hover:bg-white/10 transition-colors">
              <Heart className="w-6 h-6 text-white" />
            </button>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-10 border-t border-white/5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Truck className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-xs font-bold text-white">Free Delivery</p>
                <p className="text-[10px] text-muted-foreground uppercase tracking-widest">Orders over ₹5k</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-xs font-bold text-white">Authentic</p>
                <p className="text-[10px] text-muted-foreground uppercase tracking-widest">100% Genuine</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <RotateCcw className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-xs font-bold text-white">15 Day Return</p>
                <p className="text-[10px] text-muted-foreground uppercase tracking-widest">Easy exchanges</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
