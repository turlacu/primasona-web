import { motion } from "motion/react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="bg-background relative overflow-hidden flex flex-col items-center h-screen justify-center text-center">
      {/* Immersive Blur Element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-primary/20 blur-[160px] rounded-full pointer-events-none opacity-50" />

      <div className="px-4 flex flex-col items-center relative z-10 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-4"
        >
          <span className="text-primary font-medium tracking-[0.4em] text-[10px] uppercase mb-4 block">
            A New Standard in Audio
          </span>
          <h1 
            className="text-[40px] sm:text-[60px] md:text-[100px] lg:text-[120px] font-thin leading-none tracking-[-0.02em] font-montserrat bg-clip-text text-transparent px-2 mx-auto w-fit whitespace-nowrap"
            style={{ backgroundImage: "linear-gradient(180deg, #FFFFFF 0%, #A0A0A0 100%)" }}
          >
            PRIMASONA PROJECT
          </h1>
          <h2 className="text-hero-sub text-xl md:text-2xl font-extralight tracking-[0.2em] mt-4 opacity-70 uppercase">
            Architect of Sound
          </h2>
        </motion.div>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="text-hero-sub/60 text-center text-lg leading-relaxed max-w-2xl mt-12 mb-12 font-extralight"
        >
          The most powerful audiophile operating system ever built, housed in a handcrafted master-node that brings the concert hall to your living room.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1 }}
          className="flex flex-col sm:flex-row items-center gap-16 mt-12"
        >
          {/* Subtle Typographic CTA 01 */}
          <button className="group relative py-2 outline-none">
            <span className="text-[11px] tracking-[0.4em] uppercase font-bold text-white/50 group-hover:text-white transition-colors duration-500">
              Configure Node
            </span>
            {/* The Subtle Light Bar */}
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-primary blur-[1px] opacity-0 group-hover:w-full group-hover:opacity-100 transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]" />
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-[1px] bg-white opacity-0 group-hover:w-1/3 group-hover:opacity-100 transition-all duration-1000 delay-100 ease-out" />
          </button>

          {/* Subtle Typographic CTA 02 */}
          <button className="group relative py-2 outline-none">
            <span className="text-[11px] tracking-[0.4em] uppercase font-bold text-white/50 group-hover:text-white transition-colors duration-500">
              Explore Interface
            </span>
            {/* The Subtle Light Bar */}
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-white/20 blur-[2px] opacity-0 group-hover:w-full group-hover:opacity-100 transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]" />
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-[1px] bg-white/40 opacity-0 group-hover:w-1/2 group-hover:opacity-100 transition-all duration-1000 delay-100 ease-out" />
          </button>
        </motion.div>
      </div>

      {/* Background Product Reveal */}
      <div className="absolute inset-x-0 bottom-0 top-0 z-0 pointer-events-none overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, scale: 1.05, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 3, ease: [0.19, 1, 0.22, 1], delay: 0.2 }}
          className="relative w-full h-full flex items-center justify-center scale-110"
        >
          {/* Product Silhouette */}
          <div className="relative w-full h-full flex items-center justify-center max-w-7xl">
            <video 
              autoPlay 
              loop 
              muted 
              playsInline
              className="w-full h-full object-cover grayscale brightness-[0.35] opacity-60"
            >
              <source src="https://flow-content.google/video/157ee89c-b954-4192-9604-a1e8a6e75154?Expires=1777384986&KeyName=labs-flow-prod-cdn-key&Signature=3kW_KyWmZstWmOV7QTXvlhDQej4" type="video/mp4" />
            </video>
            
            {/* Blending Gradients */}
            <div className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-background via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-background via-transparent to-transparent" />
            <div className="absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-background to-transparent" />
            <div className="absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-background to-transparent" />
          </div>

          {/* Atmospheric Floor Light */}
          <div className="absolute inset-x-0 bottom-0 h-[450px] bg-gradient-to-t from-primary/10 via-transparent to-transparent blur-[120px] opacity-60" />
        </motion.div>
      </div>

      {/* Scroll Guide */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-3"
      >
        <span className="text-[9px] tracking-[0.4em] uppercase font-bold text-white/20">Scroll to Explore</span>
        <div className="w-[2px] h-12 bg-gradient-to-b from-primary/60 to-transparent relative overflow-hidden">
          <motion.div 
            animate={{ y: [0, 48] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-x-0 top-0 h-1/4 bg-white shadow-none"
          />
        </div>
      </motion.div>
    </section>
  );
}
