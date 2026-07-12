import React from "react";
import Link from "next/link";

const categories = [
  { name: "Electronics", slug: "electronics", description: "Gadgets, wearables & smart devices", icon: "⚡", count: 120 },
  { name: "Fashion", slug: "fashion", description: "Sneakers, apparel & streetwear", icon: "👟", count: 340 },
  { name: "Home Decor", slug: "home-decor", description: "Furniture, lighting & aesthetics", icon: "🏠", count: 85 },
  { name: "Accessories", slug: "accessories", description: "Bags, watches & jewelry", icon: "💎", count: 210 },
  { name: "Beauty", slug: "beauty", description: "Skincare, fragrance & wellness", icon: "✨", count: 190 },
  { name: "Sports", slug: "sports", description: "Fitness gear & outdoor equipment", icon: "🏋️", count: 75 },
];

export default function CategoriesPage() {
  return (
    <div className="pt-28 pb-20 px-6 max-w-7xl mx-auto">
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-white mb-3">Shop by Category</h1>
        <p className="text-muted-foreground text-lg">Explore our curated collections of premium goods.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((cat) => (
          <Link
            key={cat.slug}
            href={`/shop?category=${cat.slug}`}
            className="group glass rounded-3xl p-8 hover:border-primary/50 transition-all duration-500 cursor-pointer"
          >
            <div className="text-5xl mb-4">{cat.icon}</div>
            <h2 className="text-2xl font-bold text-white mb-2 group-hover:text-primary transition-colors">{cat.name}</h2>
            <p className="text-muted-foreground text-sm mb-4">{cat.description}</p>
            <span className="text-xs font-bold text-primary uppercase tracking-widest">{cat.count} Products →</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
