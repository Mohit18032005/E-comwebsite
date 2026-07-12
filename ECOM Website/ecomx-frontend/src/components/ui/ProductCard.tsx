"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Star, ShoppingCart, Heart } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    price: number;
    image: string;
    category: string;
    rating: number;
    badge?: string;
  };
  className?: string;
}

export default function ProductCard({ product, className }: ProductCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [hearts, setHearts] = useState<{ id: number; x: number; y: number; scale: number; rotation: number }[]>([]);

  const handleLike = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const nextLiked = !isLiked;
    setIsLiked(nextLiked);

    if (nextLiked) {
      // Spawn floating love particles
      const newHearts = Array.from({ length: 6 }).map((_, i) => ({
        id: Date.now() + i + Math.random(),
        x: (Math.random() - 0.5) * 80, // Horizontal scatter
        y: -40 - Math.random() * 60,    // Vertical rise
        scale: 0.6 + Math.random() * 0.8,
        rotation: (Math.random() - 0.5) * 45, // Rotational drift
      }));
      setHearts(newHearts);

      // Clean up particles
      setTimeout(() => {
        setHearts([]);
      }, 1000);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5 }}
      className={cn(
        "group relative glass rounded-[2rem] p-4 card-hover hover:border-primary/40 transition-colors duration-500",
        className
      )}
    >
      <Link href={`/products/${product.id}`}>
        {/* Badge */}
        {product.badge && (
          <div className="absolute top-6 left-6 z-20 primary-gradient text-white px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest premium-shadow">
            {product.badge}
          </div>
        )}

        {/* Favourite Button & Particles container */}
        <div className="absolute top-6 right-6 z-30">
          <motion.button
            whileTap={{ scale: 0.8 }}
            className={cn(
              "relative p-2.5 glass rounded-full transition-all duration-300 group/fav",
              isLiked ? "bg-red-500/20 border-red-500/40" : "hover:bg-white/10"
            )}
            onClick={handleLike}
          >
            <Heart
              className={cn(
                "w-4 h-4 transition-all duration-300",
                isLiked 
                  ? "text-red-500 fill-red-500 scale-110" 
                  : "text-muted-foreground group-hover/fav:text-red-400"
              )}
            />
          </motion.button>

          {/* Floating Heart Particles */}
          <AnimatePresence>
            {hearts.map((h) => (
              <motion.span
                key={h.id}
                initial={{ opacity: 1, scale: 0, x: 0, y: 0, rotate: 0 }}
                animate={{
                  opacity: 0,
                  scale: h.scale,
                  x: h.x,
                  y: h.y,
                  rotate: h.rotation,
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: "easeOut" }}
                className="absolute pointer-events-none text-red-500 text-lg select-none"
                style={{ top: "10px", left: "10px" }}
              >
                ❤️
              </motion.span>
            ))}
          </AnimatePresence>
        </div>

        {/* Image */}
        <div className="relative h-56 w-full rounded-2xl overflow-hidden mb-5 bg-secondary/50">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-108 transition-transform duration-700"
            unoptimized
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </div>

        {/* Content */}
        <div className="px-1">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] uppercase tracking-widest text-primary font-bold">
              {product.category}
            </span>
            <div className="flex items-center gap-1">
              <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
              <span className="text-xs font-bold text-white">{product.rating}</span>
            </div>
          </div>

          <h3 className="text-base font-bold text-white mb-4 line-clamp-1 group-hover:text-primary transition-colors duration-300">
            {product.name}
          </h3>

          <div className="flex items-center justify-between">
            {/* Price Animation on hover */}
            <motion.p
              whileHover={{ 
                scale: 1.08, 
                color: "var(--color-primary)",
                filter: "drop-shadow(0 0 8px oklch(0.541 0.281 293 / 0.4))"
              }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
              className="text-xl font-black text-white origin-left cursor-default"
            >
              ₹{product.price.toLocaleString("en-IN")}
            </motion.p>
            
            <button
              className="p-3 primary-gradient rounded-xl premium-shadow group/btn hover:scale-110 transition-transform duration-200"
              onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}
            >
              <ShoppingCart className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
