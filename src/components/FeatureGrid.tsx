import { motion } from "motion/react";

const FEATURES = [
  {
    title: "Purity in Every Note",
    description: "We believe the best sound comes from simplicity. By stripping away everything unnecessary, we’ve created a system that stays out of the way, letting the natural warmth and detail of your music shine through.",
    tag: "Acoustics"
  },
  {
    title: "The Foundation of Quality",
    description: "Just as a great house requires a solid foundation, great sound requires a powerful core. Our system is built on professional-grade components that react instantly, ensuring your library is always at your fingertips, ready to perform.",
    tag: "Engineering"
  },
  {
    title: "The Architect’s Touch",
    description: "Every PRIMASONA system is an expression of intent. It is designed for those who appreciate the finer details—the craft, the care, and the quiet power of a device built to do one thing perfectly.",
    tag: "Design"
  }
];

export function FeatureGrid() {
  return (
    <section className="bg-background py-32 px-8 relative overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-px h-1/2 bg-gradient-to-b from-transparent via-primary/40 to-transparent" />
      
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
          <h2 className="text-3xl md:text-4xl font-thin tracking-[0.1em] mb-4 uppercase">The Philosophy</h2>
          <div className="w-24 h-px bg-primary" />
        </div>

        <div className="grid md:grid-cols-3 gap-1px bg-white/5 border border-white/5 rounded-3xl overflow-hidden shadow-2xl">
          {FEATURES.map((feature, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="bg-background p-12 hover:bg-white/[0.02] transition-colors group relative"
            >
              <div className="text-[10px] tracking-[0.3em] uppercase font-bold text-primary mb-12 block">
                {feature.tag}
              </div>
              <h3 className="text-2xl font-thin mb-6 group-hover:text-primary transition-colors tracking-wide">
                {feature.title}
              </h3>
              <p className="text-hero-sub/50 leading-relaxed font-extralight">
                {feature.description}
              </p>
              
              {/* Corner accent */}
              <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <svg className="w-4 h-4 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
