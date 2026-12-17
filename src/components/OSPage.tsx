import { motion } from "motion/react";
import { Cpu, Layers, Disc, Zap } from "lucide-react";

const features = [
  {
    icon: Cpu,
    title: "Zero-Jitter Kernel",
    description: "A custom-stripped Linux kernel eliminates all background tasks that don't serve the audio signal, ensuring absolute temporal precision."
  },
  {
    icon: Layers,
    title: "Semantic Interface",
    description: "Move beyond folders and tags. Our AI-driven library understands the context, mood, and texture of your collection."
  },
  {
    icon: Disc,
    title: "Bit-Perfect Flow",
    description: "Native support for every format from Redbook CD to DSD512, delivered without resampling or digital artifacts."
  },
  {
    icon: Zap,
    title: "Instant Sync",
    description: "Unified control over your local library, cloud streaming, and network storage with sub-millisecond response."
  }
];

export function OSPage() {
  return (
    <div className="pt-32 pb-20 px-8 min-h-screen bg-black">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="mb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center text-center"
          >
            <div className="text-primary font-medium tracking-[0.5em] text-[10px] uppercase mb-4">
              SonicOS v2.0
            </div>
            <h1 className="text-5xl md:text-8xl font-thin tracking-tight text-white mb-12">
              The Software <br /> of Sound
            </h1>
            <p className="text-foreground/40 max-w-2xl font-light leading-relaxed text-lg">
              Software is the nervous system of modern audio. We've built an operating system that respects 
              the purity of the signal while providing a canvas for your collection.
            </p>
          </motion.div>
        </header>

        {/* UI Gallery */}
        <section className="mb-40">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative aspect-video rounded-2xl overflow-hidden border border-white/5 bg-zinc-900"
            >
              <img 
                src="https://images.unsplash.com/photo-1550009158-9ebf69173e03?q=80&w=2000" 
                alt="SonicOS Dashboard" 
                className="w-full h-full object-cover grayscale brightness-75"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-black to-transparent">
                <h3 className="text-white font-light text-xl">The Command Center</h3>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="relative aspect-video rounded-2xl overflow-hidden border border-white/5 bg-zinc-900"
            >
              <img 
                src="https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=2000" 
                alt="SonicOS Gallery" 
                className="w-full h-full object-cover grayscale brightness-75"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-black to-transparent">
                <h3 className="text-white font-light text-xl">The Visual Library</h3>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 border-t border-white/5 pt-24">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="flex flex-col"
            >
              <f.icon className="w-6 h-6 text-primary mb-6" strokeWidth={1} />
              <h3 className="text-white font-light text-lg mb-4">{f.title}</h3>
              <p className="text-foreground/40 text-sm font-light leading-relaxed">
                {f.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Closing */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-40 text-center border border-white/5 p-20 rounded-3xl"
        >
          <h2 className="text-3xl font-thin text-white mb-6">Always Evolving</h2>
          <p className="text-foreground/40 max-w-xl mx-auto font-light leading-relaxed mb-10">
            Our software team delivers over-the-air updates that continue to refine the signal path 
            long after the hardware has found its place in your home.
          </p>
          <div className="flex justify-center gap-4">
             <div className="w-2 h-2 rounded-full bg-primary" />
             <div className="w-2 h-2 rounded-full bg-white/20" />
             <div className="w-2 h-2 rounded-full bg-white/20" />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
