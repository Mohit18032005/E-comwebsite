"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Search, ShoppingCart, User, Menu, X, Sparkles, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/store/authStore";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const { user, isAuthenticated, logout } = useAuthStore();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
        isScrolled ? "glass py-3" : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 primary-gradient rounded-xl flex items-center justify-center premium-shadow group-hover:scale-110 transition-transform duration-300">
            <Sparkles className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-bold tracking-tight text-white">
            Ecom<span className="text-primary">X</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          <Link href="/shop" className="hover:text-white transition-colors">Shop</Link>
          <Link href="/categories" className="hover:text-white transition-colors">Categories</Link>
          <Link href="/new-arrivals" className="hover:text-white transition-colors">New Arrivals</Link>
          <Link href="/deals" className="hover:text-white transition-colors text-primary font-semibold">Deals</Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center bg-secondary/50 border border-white/5 rounded-full px-4 py-2 focus-within:ring-1 ring-primary/50 transition-all">
            <Search className="w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search anything..."
              className="bg-transparent border-none focus:ring-0 text-sm ml-2 w-40 lg:w-64 text-white"
            />
          </div>
          
          <button className="p-2 hover:bg-white/5 rounded-full transition-colors relative">
            <ShoppingCart className="w-5 h-5 text-white" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full" />
          </button>

          {isAuthenticated ? (
            <div className="flex items-center gap-3">
              <div className="hidden lg:flex flex-col items-end">
                <span className="text-xs font-bold text-white leading-none">{user?.name}</span>
                <span className="text-[10px] text-muted-foreground uppercase tracking-wider">{user?.role}</span>
              </div>
              <button 
                onClick={() => logout()}
                className="p-2 hover:bg-destructive/10 hover:text-destructive rounded-full transition-colors"
                title="Logout"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          ) : (
            <Link 
              href="/auth/login"
              className="hidden sm:flex items-center gap-2 bg-white/5 border border-white/10 hover:bg-white/10 text-white px-4 py-2 rounded-full text-sm font-bold transition-all"
            >
              <User className="w-4 h-4" />
              Sign In
            </Link>
          )}

          <button 
            className="md:hidden p-2 hover:bg-white/5 rounded-full transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6 text-white" /> : <Menu className="w-6 h-6 text-white" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 glass border-t border-white/5 p-6 flex flex-col gap-4 animate-in fade-in slide-in-from-top-4 duration-300">
          <Link href="/shop" className="text-lg font-medium text-white">Shop</Link>
          <Link href="/categories" className="text-lg font-medium text-white">Categories</Link>
          <Link href="/new-arrivals" className="text-lg font-medium text-white">New Arrivals</Link>
          <Link href="/deals" className="text-lg font-medium text-primary">Deals</Link>
          {!isAuthenticated && (
            <Link href="/auth/login" className="text-lg font-medium text-primary">Sign In</Link>
          )}
          {isAuthenticated && (
            <button onClick={() => logout()} className="text-lg font-medium text-destructive text-left">Logout</button>
          )}
          <div className="flex items-center bg-secondary/50 border border-white/5 rounded-xl px-4 py-3 mt-2">
            <Search className="w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search anything..."
              className="bg-transparent border-none focus:ring-0 text-base ml-3 w-full text-white"
            />
          </div>
        </div>
      )}
    </header>
  );
}
