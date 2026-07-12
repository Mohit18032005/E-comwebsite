"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, ShieldCheck, Zap, Star } from "lucide-react";

const floatingCards = [
  {
    icon: <ShieldCheck className="text-green-400 w-6 h-6" />,
    color: "bg-green-500/20",
    title: "Verified Quality",
    subtitle: "Premium Sellers Only",
    position: "top-8 -left-8",
    animation: { y: [0, -12, 0] },
    duration: 4,
  },
  {
    icon: <Zap className="text-yellow-400 w-6 h-6" />,
    color: "bg-yellow-500/20",
    title: "AI Powered",
    subtitle: "Smart Recommendations",
    position: "bottom-16 -right-8",
    animation: { y: [0, 12, 0] },
    duration: 5,
  },
  {
    icon: <Star className="text-primary w-6 h-6 fill-primary" />,
    color: "bg-primary/20",
    title: "4.9★ Rated",
    subtitle: "50k+ Happy Customers",
    position: "top-1/2 -right-12",
    animation: { y: [0, -8, 0] },
    duration: 6,
  },
];

const stats = [
  { value: "50k+", label: "Active Users" },
  { value: "500+", label: "Top Brands" },
  { value: "24h",  label: "Fast Delivery" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">

      {/* ── Animated background glows ─────────────────── */}
      <div className="absolute top-1/4 -left-32 w-[500px] h-[500px] bg-primary/15 rounded-full blur-[140px] animate-glow-pulse" />
      <div className="absolute bottom-1/4 -right-32 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[140px] animate-glow-pulse" style={{ animationDelay: "1.5s" }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-primary/5 rounded-full blur-[100px]" />

      {/* ── Floating particles ────────────────────────── */}
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-primary/40 rounded-full"
          style={{
            left: `${15 + i * 14}%`,
            top: `${20 + (i % 3) * 20}%`,
            animation: `particle-drift ${4 + i * 0.8}s ease-in-out infinite`,
            animationDelay: `${i * 0.7}s`,
          }}
        />
      ))}

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full">

        {/* ── Left — Text Content ───────────────────────── */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="z-10"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/30 text-xs font-semibold text-primary mb-8 animate-bounce-subtle"
          >
            <Sparkles className="w-3 h-3" />
            <span>AI-Powered Personalization Now Live</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-5xl md:text-6xl lg:text-7xl font-black leading-[1.05] mb-6 tracking-tight"
          >
            <span className="text-white">Elevate Your</span>
            <br />
            <span className="shimmer-text">Shopping</span>
            <br />
            <span className="text-white">Experience.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-lg text-muted-foreground mb-10 max-w-lg leading-relaxed"
          >
            Discover a curated world of premium products tailored just for you.
            EcomX blends cutting-edge AI with a seamless multi-vendor marketplace.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65 }}
            className="flex flex-wrap gap-4 mb-14"
          >
            <button className="primary-gradient text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-2 premium-shadow group">
              Start Shopping
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="glass border border-white/10 hover:border-primary/40 text-white px-8 py-4 rounded-2xl font-bold transition-all duration-300">
              View Categories
            </button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="grid grid-cols-3 gap-8 border-t border-white/5 pt-8"
          >
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 + i * 0.1 }}
                className="flex flex-col gap-1"
              >
                <span className="text-2xl font-black text-white">{s.value}</span>
                <span className="text-xs text-muted-foreground uppercase tracking-widest font-semibold">{s.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* ── Right — Hero Image ────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85, rotate: 3 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.1, ease: "easeOut", delay: 0.2 }}
          className="relative flex items-center justify-center"
        >
          {/* Outer glow ring */}
          <div className="absolute w-[110%] h-[110%] rounded-full border border-white/5 animate-rotate-slow" />
          <div className="absolute w-[125%] h-[125%] rounded-full border border-white/3 animate-rotate-slow" style={{ animationDirection: "reverse", animationDuration: "30s" }} />

          {/* Main image card */}
          <div className="relative z-10 animate-float">
            <div className="absolute -inset-6 gradient-animated rounded-full opacity-20 blur-3xl" />
            <div className="relative glass-strong rounded-[3rem] p-3 overflow-hidden premium-shadow glow-primary">
              <div className="relative w-full h-[520px] rounded-[2.5rem] overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=85&w=700"
                  alt="EcomX Premium Products"
                  fill
                  className="object-cover"
                  priority
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-transparent" />
              </div>
            </div>
          </div>

          {/* Floating badges */}
          {floatingCards.map((card, i) => (
            <motion.div
              key={i}
              animate={card.animation}
              transition={{ duration: card.duration, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 }}
              className={`absolute ${card.position} z-20 glass-strong p-4 rounded-2xl flex items-center gap-3 premium-shadow`}
            >
              <div className={`w-10 h-10 ${card.color} rounded-full flex items-center justify-center flex-shrink-0`}>
                {card.icon}
              </div>
              <div>
                <p className="text-xs font-bold text-white leading-none">{card.title}</p>
                <p className="text-[10px] text-muted-foreground mt-0.5">{card.subtitle}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* ── Scroll indicator ─────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-muted-foreground uppercase tracking-widest font-medium">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center p-1"
        >
          <div className="w-1 h-2 bg-primary rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
