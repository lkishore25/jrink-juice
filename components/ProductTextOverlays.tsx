"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";

interface TextOverlayProps {
  headline: string;
  paragraph: string;
  reverse?: boolean; // If true, flips layout on desktop
  className?: string;
}

export default function ProductTextOverlays({
  headline,
  paragraph,
  reverse = false,
  className
}: TextOverlayProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: false, margin: "-40% 0px -40% 0px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariantsLeft = {
    hidden: { opacity: 0, x: -50 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }
    },
  };

  const itemVariantsRight = {
    hidden: { opacity: 0, x: 50 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }
    },
  };

  return (
    <div 
      ref={containerRef}
      className={cn(
        "w-full h-screen flex items-center justify-center px-6 md:px-12 pointer-events-none",
        className
      )}
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className={cn(
          "w-full max-w-7xl grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center pointer-events-auto",
          /* Glass card styling applied to inner children to allow space between */
        )}
      >
        <motion.div 
          variants={reverse ? itemVariantsRight : itemVariantsLeft}
          className={cn(
            "backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-8 md:p-12 shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] shadow-[#ff6a00]/5",
            reverse ? "md:order-last" : ""
          )}
        >
          <h2 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-tight">
            {headline.split(' ').map((word, i) => (
               word.toLowerCase() === 'jrink' || word.toLowerCase() === 'energy' ? (
                 <span key={i} className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff6a00] to-[#ff9900]">
                   {word}{' '}
                 </span>
               ) : (
                 <span key={i}>{word} </span>
               )
            ))}
          </h2>
        </motion.div>

        <motion.div 
          variants={reverse ? itemVariantsLeft : itemVariantsRight}
          className="backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-6 md:p-10"
        >
          <p className="text-lg md:text-2xl text-white/80 leading-relaxed font-light">
            {paragraph}
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
