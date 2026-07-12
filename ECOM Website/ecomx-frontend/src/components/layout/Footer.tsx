import React from "react";
import Link from "next/link";
import { Sparkles, Globe, Link2, Send, Rss } from "lucide-react";

const links = {
  Shop: [
    { label: "All Products", href: "/shop" },
    { label: "New Arrivals", href: "/new-arrivals" },
    { label: "Flash Deals", href: "/deals" },
    { label: "Categories", href: "/categories" },
  ],
  Company: [
    { label: "About Us", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Press", href: "#" },
  ],
  Support: [
    { label: "Help Center", href: "#" },
    { label: "Track Order", href: "#" },
    { label: "Returns", href: "#" },
    { label: "Contact Us", href: "#" },
  ],
};

const socials = [
  { icon: <Globe className="w-4 h-4" />, href: "#" },
  { icon: <Link2 className="w-4 h-4" />, href: "#" },
  { icon: <Send className="w-4 h-4" />, href: "#" },
  { icon: <Rss className="w-4 h-4" />, href: "#" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/5 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-5 w-fit">
              <div className="w-10 h-10 primary-gradient rounded-xl flex items-center justify-center">
                <Sparkles className="text-white w-5 h-5" />
              </div>
              <span className="text-2xl font-black text-white">
                Ecom<span className="text-primary">X</span>
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs mb-6">
              The next generation e-commerce platform. AI-powered recommendations,
              premium products, and lightning-fast delivery.
            </p>
            {/* Newsletter */}
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 bg-secondary/50 border border-white/5 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-1 ring-primary/50 transition-all"
              />
              <button className="primary-gradient text-white px-5 py-3 rounded-xl text-sm font-bold premium-shadow">
                Go
              </button>
            </div>
            {/* Socials */}
            <div className="flex gap-3 mt-5">
              {socials.map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  className="p-2.5 glass rounded-xl text-muted-foreground hover:text-white hover:border-primary/40 transition-all duration-300"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([section, items]) => (
            <div key={section}>
              <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-5">{section}</h4>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-muted-foreground text-sm hover:text-white transition-colors duration-200"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 mt-14 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-xs">
            © {new Date().getFullYear()} EcomX. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((t) => (
              <a key={t} href="#" className="text-muted-foreground text-xs hover:text-white transition-colors">
                {t}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
