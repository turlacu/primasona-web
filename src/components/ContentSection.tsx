import { motion } from "motion/react";

export function ContentSection() {
  return (
    <div className="bg-background text-foreground overflow-hidden">
      {/* 01: The Art of Listening / The Origin */}
      <section className="relative py-32 px-8 border-b border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-24 items-start">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:w-1/3 sticky top-32"
          >
            <div className="text-[10px] tracking-[0.5em] uppercase font-bold text-primary mb-6">Manifesto</div>
            <h2 className="text-4xl md:text-5xl font-thin leading-tight tracking-[0.05em]">
              The Art <br/>
              of Listening
            </h2>
            <div className="mt-8 w-12 h-px bg-white/20" />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="md:w-2/3 space-y-12"
          >
            <div className="space-y-6">
              <h3 className="text-xl font-thin text-white tracking-[0.2em] uppercase">The Origin</h3>
              <p className="text-hero-sub/60 text-xl leading-relaxed font-extralight">
                PRIMASONA began with a simple question: <span className="text-white italic">Where did the soul of the music go?</span>
              </p>
              <p className="text-hero-sub/60 text-lg leading-relaxed font-extralight">
                In a world of plastic speakers and cluttered apps, we realized that the magic of a live performance was being lost in the noise. We decided to go back to the beginning. We set out to build a foundation so stable and a path so clear that the only thing left between you and the artist is the air in the room.
              </p>
              <p className="text-hero-sub/60 text-lg leading-relaxed font-extralight pb-8">
                PRIMASONA is the result—a handcrafted gateway to the music you love.
              </p>
            </div>
            
            {/* Visual Break */}
            <div className="w-full aspect-[16/5] liquid-glass rounded-2xl border border-white/5 relative overflow-hidden flex items-center justify-center">
               <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-primary/10 animate-pulse" />
               <span className="relative z-10 text-[10px] tracking-[0.8em] uppercase opacity-20 font-bold">Acoustic Purity</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 02: Philosophy Statement */}
      <section className="py-32 px-8 bg-black/20">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-lg sm:text-2xl md:text-3xl lg:text-4xl font-thin italic font-serif text-white/90 whitespace-nowrap overflow-visible">
              "We don't just play music, we create a space for it to live."
            </h2>
            <div className="mt-12 text-hero-sub/40 text-[10px] tracking-[0.4em] uppercase font-bold">The Philosophy: Built for the Moment</div>
          </motion.div>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-hero-sub/60 text-lg leading-relaxed max-w-2xl mx-auto font-extralight"
          >
            We believe that a true listening experience requires a special kind of architecture—one that is invisible, effortless, and perfectly balanced.
          </motion.p>
        </div>
      </section>

      {/* 03: The Experience */}
      <section className="py-32 px-8 relative overflow-hidden">
        {/* Subtle Architecture Grid */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row-reverse gap-24 items-center">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:w-1/2 space-y-8"
          >
            <div className="text-[10px] tracking-[0.5em] uppercase font-bold text-primary">03 The Experience</div>
            <h2 className="text-4xl md:text-5xl font-thin tracking-[0.05em] uppercase">Your Home <br/> as a Sanctuary</h2>
            <p className="text-hero-sub/60 text-lg leading-relaxed font-extralight">
              PRIMASONA is a premium music master-node that brings the concert hall into your living room. It is an elegant, "invisible" conductor that manages your entire digital music collection with grace.
            </p>
            <p className="text-hero-sub/60 text-lg leading-relaxed font-extralight">
              Combining the timeless beauty of classical inspiration with modern, world-class performance, it transforms your home into a sanctuary of sound.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:w-1/2"
          >
            <div className="p-12 liquid-glass rounded-[40px] border border-white/10 space-y-8">
              <div className="space-y-4">
                <div className="text-primary text-xl font-serif italic">The Architects's Promise</div>
                <p className="text-white/80 text-xl leading-relaxed italic">
                  "With PRIMASONA, you aren't just playing a file. You are stepping into the studio. You are sitting in the front row."
                </p>
              </div>
              <div className="pt-8 border-t border-white/5 flex items-center justify-between">
                <span className="text-[10px] tracking-[0.3em] uppercase opacity-40">Architect of Sound</span>
                <div className="w-12 h-12 rounded-full border border-primary/40 flex items-center justify-center">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
