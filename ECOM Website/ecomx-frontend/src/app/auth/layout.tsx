"use client";

import React from "react";
import Link from "next/link";
import { Sparkles } from "lucide-react";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen relative flex items-center justify-center p-6 overflow-hidden bg-background">
      {/* Background Decorative Elements */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-indigo-600/10 rounded-full blur-[120px] animate-pulse delay-1000" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)] pointer-events-none" />

      <div className="z-10 w-full max-w-md">
        {/* Logo */}
        <Link href="/" className="flex items-center justify-center gap-2 group mb-8">
          <div className="w-12 h-12 primary-gradient rounded-2xl flex items-center justify-center premium-shadow group-hover:scale-110 transition-transform duration-300">
            <Sparkles className="text-white w-7 h-7" />
          </div>
          <span className="text-3xl font-bold tracking-tight text-white">
            Ecom<span className="text-primary">X</span>
          </span>
        </Link>

        <div className="glass rounded-[2.5rem] p-8 md:p-10 premium-shadow">
          {children}
        </div>
      </div>
    </div>
  );
}
