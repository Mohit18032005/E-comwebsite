import Hero from "@/components/layout/Hero";
import ProductList from "@/components/layout/ProductList";
import { ArrowRight, Truck, ShieldCheck, RotateCcw, Headphones } from "lucide-react";
import Link from "next/link";

const categories = [
  { name: "Electronics", icon: "⚡", slug: "electronics", color: "from-blue-600/20 to-blue-900/10" },
  { name: "Fashion",     icon: "👟", slug: "fashion",     color: "from-pink-600/20 to-pink-900/10" },
  { name: "Home Decor",  icon: "🏠", slug: "home-decor",  color: "from-amber-600/20 to-amber-900/10" },
  { name: "Accessories", icon: "💎", slug: "accessories", color: "from-purple-600/20 to-purple-900/10" },
];

const features = [
  { icon: <Truck className="w-6 h-6 text-primary" />, title: "Free Delivery", subtitle: "On orders above ₹5,000" },
  { icon: <ShieldCheck className="w-6 h-6 text-green-400" />, title: "100% Authentic", subtitle: "Verified sellers only" },
  { icon: <RotateCcw className="w-6 h-6 text-yellow-400" />, title: "15-Day Returns", subtitle: "Hassle-free exchanges" },
  { icon: <Headphones className="w-6 h-6 text-indigo-400" />, title: "24/7 Support", subtitle: "Always here to help" },
];

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />

      {/* ── Features Bar ─────────────────────────────── */}
      <div className="section-divider" />
      <section className="py-12 px-6 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <div key={i} className="flex items-center gap-4 glass rounded-2xl p-5 hover:border-primary/30 transition-colors duration-300">
              <div className="w-12 h-12 rounded-xl bg-secondary/80 flex items-center justify-center flex-shrink-0">
                {f.icon}
              </div>
              <div>
                <p className="text-sm font-bold text-white">{f.title}</p>
                <p className="text-xs text-muted-foreground">{f.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <div className="section-divider" />

      {/* ── Featured Products ─────────────────────────── */}
      <section className="py-24 px-6 max-w-7xl mx-auto w-full">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-xs text-primary font-bold uppercase tracking-widest mb-2">Our Collection</p>
            <h2 className="text-4xl font-black text-white">Featured Products</h2>
            <p className="text-muted-foreground mt-2">Handpicked premium items for your lifestyle.</p>
          </div>
          <Link href="/shop" className="hidden sm:flex items-center gap-2 text-sm text-primary font-bold hover:gap-3 transition-all duration-300 group">
            Browse All
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        <ProductList />
      </section>

      {/* ── Shop by Category ──────────────────────────── */}
      <div className="section-divider mx-6" />
      <section className="py-24 px-6 max-w-7xl mx-auto w-full">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-xs text-primary font-bold uppercase tracking-widest mb-2">Explore</p>
            <h2 className="text-4xl font-black text-white">Shop by Category</h2>
            <p className="text-muted-foreground mt-2">Curated collections for every taste.</p>
          </div>
          <Link href="/categories" className="hidden sm:flex text-sm text-primary font-bold hover:underline">
            View All →
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/shop?category=${cat.slug}`}
              className={`group relative h-52 glass rounded-3xl overflow-hidden cursor-pointer hover:border-primary/50 transition-all duration-500 flex flex-col items-center justify-center gap-3 bg-gradient-to-br ${cat.color}`}
            >
              <div className="text-5xl group-hover:scale-110 transition-transform duration-500">{cat.icon}</div>
              <p className="text-lg font-bold text-white group-hover:text-primary transition-colors">{cat.name}</p>
              <p className="text-xs text-muted-foreground">Explore →</p>
            </Link>
          ))}
        </div>
      </section>

      {/* ── CTA Banner ────────────────────────────────── */}
      <div className="section-divider mx-6" />
      <section className="py-24 px-6 max-w-7xl mx-auto w-full">
        <div className="relative overflow-hidden glass rounded-[3rem] p-12 md:p-20 text-center">
          {/* Background glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-40 bg-primary/20 blur-[80px] rounded-full" />
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-xs font-bold text-primary mb-6 uppercase tracking-widest">
              ✨ New Season Drop
            </div>
            <h2 className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight">
              The Future of <br />
              <span className="shimmer-text">Shopping is Here</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto mb-10">
              Join 50,000+ shoppers who trust EcomX for premium products, lightning-fast delivery, and an AI-powered shopping experience.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link href="/shop" className="primary-gradient text-white px-10 py-4 rounded-2xl font-bold premium-shadow flex items-center gap-2 group">
                Shop Now
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/auth/register" className="glass border border-white/10 hover:border-primary/40 text-white px-10 py-4 rounded-2xl font-bold transition-all duration-300">
                Create Account
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
