"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out border-b border-transparent",
        scrolled
          ? "bg-black/40 backdrop-blur-md border-white/10 py-4 shadow-lg"
          : "bg-transparent py-6"
      )}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center h-full">
        <Link href="/" className="group flex items-center gap-2">
          <span className="text-2xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-[#ff6a00] to-[#ff9900]">
            JRINK
          </span>
        </Link>
        <div className="flex items-center gap-4">
          <button className="px-6 py-2.5 rounded-full bg-[#ff6a00] hover:bg-[#ff8022] text-white font-semibold transition-all shadow-[0_0_20px_rgba(255,106,0,0.4)] hover:shadow-[0_0_30px_rgba(255,106,0,0.6)] active:scale-95 text-sm uppercase tracking-wider">
            Buy Now
          </button>
        </div>
      </div>
    </nav>
  );
}
