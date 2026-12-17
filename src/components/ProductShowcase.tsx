import { motion } from "motion/react";

export function ProductShowcase() {
  return (
    <section className="bg-background py-32 px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
        {/* The Hardware */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative group"
        >
          <div className="absolute -inset-4 bg-gradient-to-tr from-primary/20 to-transparent blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          <div className="relative liquid-glass rounded-3xl p-12 aspect-square flex flex-col justify-end overflow-hidden border border-white/5">
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
            <div className="absolute top-12 right-12 w-32 h-32 border border-white/10 rounded-full flex items-center justify-center">
              <div className="w-16 h-16 border border-white/20 rounded-full animate-ping" />
            </div>
            
            <h3 className="text-3xl font-light mb-4">The Master Node</h3>
            <p className="text-hero-sub/60 leading-relaxed max-w-sm">
              Hand-brushed aerospace aluminum. Solid-state cooling. A physical sanctuary for your digital life, designed to disappear into your space.
            </p>
          </div>
          {/* Label */}
          <div className="mt-6 flex items-center gap-4 text-xs tracking-widest uppercase opacity-40">
            <div className="w-12 h-px bg-current" />
            01 Hardware Architecture
          </div>
        </motion.div>

        {/* The OS */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-12"
        >
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-light leading-snug">
              The First OS <br/>
              <span className="text-primary italic font-serif">Designed to Listen.</span>
            </h2>
            <p className="text-hero-sub/60 text-lg leading-relaxed max-w-md">
              Most software treats music as data. We treat it as architecture. PRIMASONA OS uses semantic mapping to understand the emotional core of your library.
            </p>
          </div>

          <div className="grid gap-8">
            <div className="flex gap-6 p-6 liquid-glass rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <div className="w-6 h-6 border-b-2 border-primary rounded-full animate-spin-slow" />
              </div>
              <div>
                <h4 className="font-medium mb-1">Zero-Latency Engine</h4>
                <p className="text-sm text-hero-sub/50">Custom-built low-level kernel designed exclusively for bit-perfect audio delivery.</p>
              </div>
            </div>

            <div className="flex gap-6 p-6 liquid-glass rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <div className="grid grid-cols-2 gap-1">
                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                  <div className="w-2 h-2 bg-primary/40 rounded-full" />
                  <div className="w-2 h-2 bg-primary/40 rounded-full" />
                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                </div>
              </div>
              <div>
                <h4 className="font-medium mb-1">Intelligent Conductor</h4>
                <p className="text-sm text-hero-sub/50">An invisible management layer that synchronizes your entire collection across any device.</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
