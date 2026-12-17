import { motion } from "motion/react";

export function OSShowcase() {
  return (
    <section className="bg-black py-32 px-8 overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20 space-y-4"
        >
          <span className="text-primary font-medium tracking-[0.3em] text-xs uppercase block">
            The Interface
          </span>
          <h2 className="text-4xl md:text-6xl font-light tracking-tight text-white mb-6">
            Elegance in Every <span className="italic font-serif">Interaction</span>
          </h2>
          <p className="text-hero-sub/50 text-lg max-w-2xl mx-auto font-light">
            Designed for the modern listener. A sophisticated music operating system that organizes your digital collection with the grace it deserves.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 w-full max-w-7xl">
          {/* Dashboard View */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] }}
            className="group relative"
          >
            <div className="absolute inset-0 bg-primary/20 blur-[100px] opacity-0 group-hover:opacity-40 transition-opacity duration-1000" />
            <div className="relative liquid-glass rounded-2xl overflow-hidden border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] aspect-video">
              {/* Using the user's provided Streamer interface image */}
              <img 
                src="https://images.unsplash.com/photo-1550009158-9ebf69173e03?q=80&w=2000&auto=format&fit=crop" 
                alt="PRIMASONA OS Dashboard - Streamer View" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-black via-black/40 to-transparent">
                 <span className="text-[10px] tracking-[0.4em] uppercase font-bold text-white/30 block mb-1">Mode 01</span>
                 <h4 className="text-white font-light text-2xl tracking-wide">The Command Center</h4>
              </div>
            </div>
          </motion.div>

          {/* Gallery View */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.19, 1, 0.22, 1] }}
            className="group relative"
          >
            <div className="absolute inset-0 bg-primary/20 blur-[100px] opacity-0 group-hover:opacity-40 transition-opacity duration-1000" />
            <div className="relative liquid-glass rounded-2xl overflow-hidden border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] aspect-video">
              {/* Using the user's provided Gallery interface image */}
              <img 
                src="https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=2000&auto=format&fit=crop" 
                alt="PRIMASONA OS Gallery - Album View" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-black via-black/40 to-transparent">
                 <span className="text-[10px] tracking-[0.4em] uppercase font-bold text-white/30 block mb-1">Mode 02</span>
                 <h4 className="text-white font-light text-2xl tracking-wide">The Digital Gallery</h4>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Feature Highlights beneath Image */}
        <div className="grid md:grid-cols-3 gap-12 mt-24 text-center">
            <div className="space-y-4">
                <h4 className="text-white font-light text-xl">Semantic Search</h4>
                <p className="text-hero-sub/40 text-sm leading-relaxed">Find music by mood, texture, or history rather than just name.</p>
            </div>
            <div className="space-y-4">
                <h4 className="text-white font-light text-xl">Bit-Perfect Signal</h4>
                <p className="text-hero-sub/40 text-sm leading-relaxed">A custom Linux kernel optimized for zero-latency audio delivery.</p>
            </div>
            <div className="space-y-4">
                <h4 className="text-white font-light text-xl">Multi-Source Sync</h4>
                <p className="text-hero-sub/40 text-sm leading-relaxed">Unified library across local storage, Tidal, and personal NAS.</p>
            </div>
        </div>
      </div>
    </section>
  );
}
