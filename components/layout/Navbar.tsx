"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Search, Heart } from "lucide-react";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-500 px-6",
        isScrolled 
          ? "bg-white/95 backdrop-blur-xl shadow-md py-1" // Scroll hone par height mazeed kam
          : "bg-transparent py-4" // Normal state mein thora space
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Logo Only Section - Increased Size */}
        <Link href="/" className="group">
          <div className={cn(
            "relative transition-all duration-500 ease-in-out",
            isScrolled 
              ? "w-16 h-16 md:w-20 md:h-20" // Scroll par size thora chota (neat look ke liye)
              : "w-20 h-20 md:w-28 md:h-28" // Normal size (kafi prominent)
          )}>
            <Image
              src="/media/stack.png"
              alt="Stack Grow Logo"
              fill
              className="object-contain transition-transform duration-300 group-hover:scale-110"
              priority
            />
          </div>
        </Link>

        {/* Desktop Links */}
        <div className={cn(
          "hidden md:flex items-center space-x-10 text-[13px] uppercase tracking-widest font-bold transition-colors duration-300",
          isScrolled ? "text-slate-800" : "text-slate-900"
        )}>
          <Link href="/" className="hover:text-brand-sea transition-all hover:scale-105">Home</Link>
          <Link href="#courses" className="hover:text-brand-sea transition-all hover:scale-105">Courses</Link>
          <Link href="#about" className="hover:text-brand-sea transition-all hover:scale-105">About Us</Link>
          <Link href="#contact" className="hover:text-brand-sea transition-all hover:scale-105">Contact</Link>
        </div>

        {/* Icons & CTA */}
        <div className="flex items-center space-x-6">
          <div className={cn(
            "hidden sm:flex items-center space-x-5 border-r pr-6 transition-colors",
            isScrolled ? "border-slate-200 text-slate-700" : "border-slate-300 text-slate-800"
          )}>
             <Search className="w-5 h-5 cursor-pointer hover:text-brand-sea transition-colors" />
             <Heart className="w-5 h-5 cursor-pointer hover:text-brand-sea transition-colors" />
          </div>
          <Link 
            href="https://wa.me/03174804970" 
            className="bg-brand-sea text-white px-8 py-3.5 rounded-full text-xs font-black tracking-widest hover:shadow-[0_10px_25px_rgba(32,178,170,0.4)] transition-all transform hover:-translate-y-1 active:scale-95 uppercase"
          >
            Enroll Now
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;