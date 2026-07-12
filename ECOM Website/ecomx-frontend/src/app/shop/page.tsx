"use client";

import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import ProductCard from "@/components/ui/ProductCard";
import { api } from "@/lib/api";
import { mockProducts } from "@/lib/mockData";
import { Search, SlidersHorizontal } from "lucide-react";
import { motion } from "framer-motion";

async function fetchProducts() {
  const data = await api.get("/v1/products");
  return data.data;
}

const ALL_CATEGORIES = ["All", "Electronics", "Fashion", "Home Decor", "Accessories"];

export default function ShopPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const { data: liveProducts, isLoading } = useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
    retry: 1,
  });

  const allProducts = liveProducts && liveProducts.length > 0
    ? liveProducts.map((p: any) => ({
        id: p.id,
        name: p.name,
        price: Number(p.price),
        image: p.images?.[0]?.url || p.image || "https://images.unsplash.com/photo-1560393464-5c69a73c5770?w=600",
        category: p.category?.name || "Uncategorized",
        rating: p.rating || 4.5,
      }))
    : mockProducts;

  const filtered = allProducts.filter((p: any) => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === "All" || p.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="pt-28 pb-20 px-6 max-w-7xl mx-auto">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
        <p className="text-xs text-primary font-bold uppercase tracking-widest mb-2">Our Store</p>
        <h1 className="text-4xl md:text-5xl font-black text-white mb-3">Shop All Products</h1>
        <p className="text-muted-foreground text-lg">{allProducts.length} premium items available</p>
      </motion.div>

      {/* Search & Filter */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex flex-col sm:flex-row gap-4 mb-6"
      >
        <div className="flex-1 relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-secondary/50 border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:ring-1 ring-primary/50 transition-all"
          />
        </div>
        <button className="flex items-center gap-2 glass px-6 py-4 rounded-2xl text-white font-medium hover:border-primary/40 transition-all">
          <SlidersHorizontal className="w-5 h-5" /> Filters
        </button>
      </motion.div>

      {/* Category Pills */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.15 }}
        className="flex flex-wrap gap-3 mb-10"
      >
        {ALL_CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2 rounded-full text-sm font-bold transition-all duration-300 ${
              activeCategory === cat
                ? "primary-gradient text-white premium-shadow"
                : "glass text-muted-foreground hover:text-white hover:border-primary/30"
            }`}
          >
            {cat}
          </button>
        ))}
      </motion.div>

      {/* Products Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div key={i} className="h-[400px] glass rounded-[2rem] animate-pulse" />
          ))}
        </div>
      ) : filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filtered.map((product: any) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-32 glass rounded-[3rem] text-center px-8">
          <div className="text-6xl mb-6">🔍</div>
          <h2 className="text-2xl font-bold text-white mb-3">No Products Found</h2>
          <p className="text-muted-foreground">Try a different search or category filter.</p>
        </div>
      )}
    </div>
  );
}
