import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductBottleScroll from "@/components/ProductBottleScroll";
import ProductTextOverlays from "@/components/ProductTextOverlays";
import motion from "framer-motion"
import featuresSection from "@/components/featuresSection";
import IngredientsSection from "@/components/IngredientsSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050505] selection:bg-[#ff6a00] selection:text-white relative overflow-clip">
      <Navbar />

      {/* 
        The scroll engine takes up 600vh, pinning the canvas for 6 screens.
        We overlay the text sections absolutely over it using pointer-events-none 
        strategies so they don't block scrolling, but still animate in when they scroll into view. 
      */}
      <div className="relative w-full h-[600vh]">
        {/* Underlay Canvas Scroll Engine */}
        <div className="absolute top-0 left-0 w-full h-full">
          <ProductBottleScroll />
        </div>

        {/* Overlay Text Sections coordinated with the 600vh scroll space */}
        {/* We absolutely position the text overlays over the pinned canvas container 
            by placing them in a container that ALSO spans 600vh and has sticky 
            or relative sections dividing up the space evenly. */}
        <div className="absolute top-0 left-0 w-full h-full flex flex-col justify-between pointer-events-none z-20">

          {/* Section 1 (Orange Appears - 0-100vh) */}
          <div className="h-[120vh] flex items-center justify-center">
            <ProductTextOverlays
              headline="Start natural."
              paragraph="A single orange. Pure energy waiting to be unleashed."
              className="h-auto"
            />
          </div>

          {/* Spacer block to let canvas animate alone */}
          <div className="h-[100vh] pointer-events-none" />

          {/* Section 2 (Bounce & Impact - 200vh-300vh) */}
          <div className="h-[120vh] flex items-center justify-center">
            <ProductTextOverlays
              headline="Impact."
              paragraph="Momentum builds. Energy compresses. Power prepares to transform."
              reverse
              className="h-auto"
            />
          </div>

          {/* Section 3 (Mid Transformation - 300vh-400vh) */}
          <div className="h-[120vh] flex items-center justify-center">
            <ProductTextOverlays
              headline="Break the surface."
              paragraph="From fruit to fuel — engineered for performance."
              className="h-auto"
            />
          </div>

          {/* Section 4 (Bottle Reveal - 400vh-500vh) */}
          <div className="h-[120vh] flex items-center justify-center">
            <ProductTextOverlays
              headline="JRINK."
              paragraph="Cold-pressed orange intensity. No sugar crash. No compromise."
              reverse
              className="h-auto"
            />
          </div>

          {/* Spacer for final resting state of the bottle before CTA section */}
          <div className="h-[40vh] pointer-events-none" />

        </div>
      </div>

      {/* Performance Split Block - After Scroll Canvas */}
      <section className="relative w-full min-h-[80vh] flex flex-col justify-center items-center py-32 bg-[#050505] z-10 border-t border-white/5">
        <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter mb-6 uppercase">
              Built to <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff6a00] to-[#ff9900]">energize.</span>
            </h2>
          </div>
          <div>
            <p className="text-2xl md:text-3xl text-white/70 font-light leading-relaxed">
              Electrolytes. Vitamins.
              <br />
              <strong className="text-white font-semibold">High-impact hydration.</strong>
            </p>
          </div>
        </div>
      </section>

      {/* New Section 1: Ingredients & Benefits Grid */}
      <section className="relative w-full py-32 bg-[#020202] border-t border-white/5">
        <div className="container mx-auto px-6 md:px-12">
          <div className="mb-20">
            <h3 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
              Raw power.<br />
              <span className="text-white/40">Zero compromises.</span>
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-10 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors duration-500 group">
              <div className="w-14 h-14 rounded-full bg-[#ff6a00]/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                <div className="w-6 h-6 rounded-full bg-[#ff6a00] shadow-[0_0_15px_#ff6a00]"></div>
              </div>
              <h4 className="text-xl font-bold text-white mb-3">100% Cold-Pressed</h4>
              <p className="text-white/60 font-light leading-relaxed">
                Extracted under immense pressure to preserve every drop of vitamin C and live enzymes. No heat, no pasteurization death.
              </p>
            </div>
            <div className="p-10 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors duration-500 group">
              <div className="w-14 h-14 rounded-full bg-blue-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                <div className="w-6 h-6 rounded-full bg-blue-500 shadow-[0_0_15px_#3b82f6]"></div>
              </div>
              <h4 className="text-xl font-bold text-white mb-3">Rapid Hydration</h4>
              <p className="text-white/60 font-light leading-relaxed">
                Fortified with ocean-sourced trace minerals and natural electrolytes. Formulated to replenish cellular energy instantly.
              </p>
            </div>
            <div className="p-10 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors duration-500 group">
              <div className="w-14 h-14 rounded-full bg-zinc-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                <div className="w-6 h-6 rounded-full bg-zinc-400 shadow-[0_0_15px_#a1a1aa]"></div>
              </div>
              <h4 className="text-xl font-bold text-white mb-3">Zero Added Sugar</h4>
              <p className="text-white/60 font-light leading-relaxed">
                Sweetened purely by nature. We don't spike our fuel with synthetic syrups. Pure, unadulterated orange voltage.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* New Section 2: Infinite Marquee Strip */}
      <section className="relative w-full py-10 bg-[#ff6a00] overflow-hidden flex flex-col justify-center border-y border-[#ff9900]">
        <div className="flex w-[200%] animate-marquee">
          <div className="flex w-1/2 justify-around items-center space-x-12 px-6">
            <span className="text-black font-black text-4xl md:text-6xl uppercase tracking-widest whitespace-nowrap">Pure Energy</span>
            <span className="text-black/50 font-black text-4xl md:text-6xl uppercase tracking-widest whitespace-nowrap">•</span>
            <span className="text-black font-black text-4xl md:text-6xl uppercase tracking-widest whitespace-nowrap">Cold Pressed</span>
            <span className="text-black/50 font-black text-4xl md:text-6xl uppercase tracking-widest whitespace-nowrap">•</span>
            <span className="text-black font-black text-4xl md:text-6xl uppercase tracking-widest whitespace-nowrap">No Compromise</span>
            <span className="text-black/50 font-black text-4xl md:text-6xl uppercase tracking-widest whitespace-nowrap">•</span>
          </div>
          <div className="flex w-1/2 justify-around items-center space-x-12 px-6">
            <span className="text-black font-black text-4xl md:text-6xl uppercase tracking-widest whitespace-nowrap">Pure Energy</span>
            <span className="text-black/50 font-black text-4xl md:text-6xl uppercase tracking-widest whitespace-nowrap">•</span>
            <span className="text-black font-black text-4xl md:text-6xl uppercase tracking-widest whitespace-nowrap">Cold Pressed</span>
            <span className="text-black/50 font-black text-4xl md:text-6xl uppercase tracking-widest whitespace-nowrap">•</span>
            <span className="text-black font-black text-4xl md:text-6xl uppercase tracking-widest whitespace-nowrap">No Compromise</span>
            <span className="text-black/50 font-black text-4xl md:text-6xl uppercase tracking-widest whitespace-nowrap">•</span>
          </div>
        </div>
      </section>

      {/* Massive Angled CTA Section */}
      <section className="relative w-full py-40 bg-[#0a0603] overflow-hidden z-10 flex items-center justify-center border-t border-[#ff6a00]/20">
        {/* Abstract Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#ff6a00] rounded-full blur-[150px] opacity-10 pointer-events-none"></div>

        <div className="container mx-auto px-6 md:px-12 relative z-10 flex flex-col items-center text-center">
          <h2 className="text-6xl md:text-8xl font-black text-white tracking-tighter mb-8 max-w-4xl uppercase leading-[0.9]">
            Fuel your momentum.
          </h2>
          <p className="text-2xl text-white/60 mb-12 max-w-xl">
            Own the energy. Drink JRINK.
          </p>
          <button className="px-12 py-5 rounded-full bg-[#ff6a00] hover:bg-white hover:text-black text-white font-bold text-xl transition-all duration-300 shadow-[0_0_40px_rgba(255,106,0,0.5)] active:scale-95 uppercase tracking-widest border border-[#ff6a00]/50 hover:border-transparent">
            Secure Your Supply
          </button>
        </div>
      </section>

      <Footer />
    </main>
  );
}
