import { motion } from "motion/react";
import { Ruler, ShieldCheck, Microscope, Flame } from "lucide-react";

const specs = [
  {
    icon: Microscope,
    title: "Aerospace Precision",
    description: "Every chassis starts as a 400kg block of 6061-T6 aluminum, milled on a 5-axis CNC to tolerances within 0.005mm."
  },
  {
    icon: ShieldCheck,
    title: "Structural Purity",
    description: "Resonances are physically eliminated through complex internal ribbing and mechanical sinks, making the chassis acoustically dead."
  },
  {
    icon: Flame,
    title: "Cryogenic Treatment",
    description: "Internal wiring and circuit boards undergo -190°C treatment to align copper crystals for minimum impedance."
  },
  {
    icon: Ruler,
    title: "Material Science",
    description: "We utilize hand-selected carbon fibers, rhodium-plated connectors, and cold-rolled steel where they serve best."
  }
];

export function Hardware() {
  return (
    <div className="pt-32 pb-20 px-8 min-h-screen bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="mb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center text-center"
          >
            <div className="text-hero-sub/40 text-[10px] tracking-[0.5em] uppercase font-bold mb-4">
              Engineering Excellence
            </div>
            <h1 className="text-5xl md:text-8xl font-thin tracking-tight text-white mb-12">
              The Mastery <br /> of Matter
            </h1>
            <div className="w-px h-24 bg-gradient-to-b from-white/20 to-transparent mb-12" />
          </motion.div>
        </header>

        {/* Hero Hardware Image */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="aspect-[21/9] bg-black/40 border border-white/5 overflow-hidden mb-40"
        >
          <img 
            src="https://images.unsplash.com/photo-1622204023198-d75c6314865e?q=80&w=2000" 
            alt="Hardware Detail" 
            className="w-full h-full object-cover grayscale brightness-50 contrast-125"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        {/* Specs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-24 mb-40">
          {specs.map((spec, i) => (
            <motion.div
              key={spec.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="flex gap-8 group"
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:border-primary transition-colors">
                <spec.icon className="w-5 h-5 text-hero-sub/40 group-hover:text-primary transition-colors" strokeWidth={1} />
              </div>
              <div>
                <h3 className="text-2xl font-light text-white mb-4">{spec.title}</h3>
                <p className="text-foreground/50 font-light leading-relaxed">
                  {spec.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Final Detail */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
           <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
           >
              <h2 className="text-3xl font-thin text-white mb-8">Obsessive Calibration.</h2>
              <p className="text-foreground/40 font-light leading-relaxed mb-8">
                Every unit is bench-tested for 100 hours before leaving our facility. 
                We measure THD+N, signal-to-noise ratio, and frequency response, but we also perform 
                listening tests in three distinct environments to ensure the specs translate to emotion.
              </p>
              <div className="flex items-center gap-4 text-[10px] tracking-[0.2em] font-bold uppercase text-primary">
                <span className="w-8 h-px bg-primary" /> Verified Assembly
              </div>
           </motion.div>
           <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="aspect-square border border-white/5 bg-zinc-900 overflow-hidden"
           >
             <img 
               src="https://images.unsplash.com/photo-1545454675-3531b543be5d?q=80&w=1000" 
               alt="Assembly Detail" 
               className="w-full h-full object-cover grayscale opacity-60"
               referrerPolicy="no-referrer"
             />
           </motion.div>
        </section>
      </div>
    </div>
  );
}
