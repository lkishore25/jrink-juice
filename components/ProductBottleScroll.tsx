"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, motion, useSpring } from "framer-motion";
import { product } from "@/data/product";

export default function ProductBottleScroll() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Apply spring physics to smooth out the scroll
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 70, // Adjust for tighter/looser follow
    damping: 20,   // Adjust for more/less bounciness/smoothing
    restDelta: 0.001
  });

  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loaded, setLoaded] = useState(false);

  // Preload frames
  useEffect(() => {
    let loadedCount = 0;
    const imgArray: HTMLImageElement[] = [];

    for (let i = 1; i <= product.totalFrames; i++) {
      const img = new Image();
      const paddedIndex = i.toString().padStart(3, "0");
      img.src = `${product.folderPath}/ezgif-frame-${paddedIndex}.jpg`;
      
      const handleLoad = () => {
        loadedCount++;
        if (loadedCount === product.totalFrames) {
          setLoaded(true);
        }
      };

      img.onload = handleLoad;
      
      img.onerror = () => {
        // If an image fails to load, we still increment count so we don't block the UI
        // but we leave it blank.
        loadedCount++;
        if (loadedCount === product.totalFrames) {
          setLoaded(true);
        }
        console.error(`Failed to load ${img.src}`);
      };
      
      imgArray.push(img);
    }
    setImages(imgArray);
  }, []);

  // Update canvas on scroll
  useEffect(() => {
    if (!loaded || !canvasRef.current || images.length === 0) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // We assume standard 16:9 or similar ratio, scale it up
    // Set fixed internal resolution based on first image to maintain aspect ratio
    const imgWidth = images[0].width || 1920;
    const imgHeight = images[0].height || 1080;
    
    // Make canvas display actual size of window inside sticky container
    // And draw image using "contain" style logic
    
    let animationFrameId: number;

    const renderFrame = (progress: number) => {
      // Calculate current frame index (0 to totalFrames - 1)
      const frameIndex = Math.min(
        product.totalFrames - 1,
        Math.max(0, Math.floor(progress * product.totalFrames))
      );
      
      const img = images[frameIndex];
      if (!img) return;

      // Adjust to container size
      const container = canvas.parentElement;
      if (container) {
          canvas.width = container.clientWidth;
          canvas.height = container.clientHeight;
      } else {
          canvas.width = window.innerWidth;
          canvas.height = window.innerHeight;
      }

      // Calculate scale to "contain"
      const scale = Math.min(canvas.width / imgWidth, canvas.height / imgHeight);
      
      // Calculate scaled dimensions
      const drawWidth = imgWidth * scale;
      const drawHeight = imgHeight * scale;
      
      // Calculate centered offsets
      const offsetX = (canvas.width - drawWidth) / 2;
      const offsetY = (canvas.height - drawHeight) / 2;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // To create the dark cinematic effect, we can ensure the background matches
      // but if the images are already cinematic, just drawing them is fine.
      // If we need true transparent mixing we'd handle globalCompositeOperation, but .jpg is opaque.
      ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    // Use motion value subscription for smooth updates on the interpolated progress
    const unsubscribe = smoothProgress.on("change", (latest: number) => {
      // Using requestAnimationFrame for ultra smooth rendering
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
      animationFrameId = requestAnimationFrame(() => {
        renderFrame(latest);
      });
    });

    // Initial render
    renderFrame(0);

    // Handle resize
    const handleResize = () => {
        renderFrame(smoothProgress.get());
    };
    window.addEventListener("resize", handleResize);

    return () => {
      unsubscribe();
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
      window.removeEventListener("resize", handleResize);
    };
  }, [loaded, images, smoothProgress]);

  // Loading state placeholder if needed
  const opacity = useTransform(smoothProgress, [0.95, 1], [1, 0.5]);

  return (
    <div ref={containerRef} className="relative w-full h-full">
      <motion.div 
        style={{ opacity }}
        className="sticky top-0 w-full h-screen flex items-center justify-center overflow-hidden"
      >
        {!loaded && (
          <div className="absolute inset-0 flex items-center justify-center text-[#ff6a00] font-bold text-xl tracking-widest animate-pulse z-10">
            LOADING ENERGY...
          </div>
        )}
        
        {/* Animated entrance for the canvas itself once loaded */}
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           animate={{ opacity: loaded ? 1 : 0, scale: loaded ? 1 : 0.95 }}
           transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
           className="w-full h-full"
        >
          <canvas 
            ref={canvasRef}
            className="w-full h-full object-contain mix-blend-screen"
            style={{ mixBlendMode: 'screen' }} 
            // Note: using screen blend mode helps blend black backgrounds of jpegs into our dark section
          />
        </motion.div>
        
        {/* Subtle overlay gradient to blend bottom edge into next section better if needed */}
        <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-black to-transparent pointer-events-none z-10"></div>
        <div className="absolute top-0 w-full h-32 bg-gradient-to-b from-black to-transparent pointer-events-none z-10"></div>
      </motion.div>
    </div>
  );
}
