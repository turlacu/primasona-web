import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { collection, query, where, onSnapshot } from "firebase/firestore";
import { db } from "../lib/firebase";

export function Philosophy() {
  const [articles, setArticles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, "articles"), where("category", "==", "Philosophy"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as any));
      // Deduplicate by title
      const uniqueData = data.filter((item, index, self) => 
        self.findIndex(t => t.title === item.title) === index
      );
      setArticles(uniqueData);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const principles = articles.length > 0 ? articles : [
    {
      title: "The Silent Bridge",
      content: "We believe the highest form of technology is that which disappears. Our goal is not to create audio equipment, but to build a silent bridge between the artist's intent and your emotional response."
    },
    {
      title: "Material Honesty",
      content: "Every gram of material in a Primasona instrument is chosen for its acoustic properties first. Billet aluminum, pure silver, and laboratory-grade glass are not luxury choices—they are sonic necessities."
    },
    {
      title: "Handcrafted in the Matrix",
      content: "While we use advanced computational modeling and CNC precision, every final assembly is performed by master technicians who understand that a machine can measure accuracy, but only a human can hear soul."
    }
  ];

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
              Our Vision
            </div>
            <h1 className="text-5xl md:text-8xl font-thin tracking-tight text-white mb-12">
              The Architecture <br /> of Silence
            </h1>
            <div className="w-px h-24 bg-gradient-to-b from-white/20 to-transparent mb-12" />
          </motion.div>
        </header>

        {/* Narrative Sections */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center mb-40">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-thin text-white mb-8 leading-tight">
              A pursuit of absolute transparency.
            </h2>
            <div className="space-y-6 text-foreground/60 font-light leading-relaxed text-lg">
              <p>
                Founded in the intersection of aerospace engineering and classical acoustics, 
                Primasona Labs exists for the 0.01%. Those who don't just listen to music, but live within it.
              </p>
              <p>
                We do not believe in 'signature sound.' Coloration is a failure of engineering. 
                Our mission is to achieve a noise floor so low that the silence becomes a canvas for the smallest 
                micro-dynamic nuance.
              </p>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="aspect-square bg-black/40 border border-white/5 overflow-hidden"
          >
            <img 
              src="https://images.unsplash.com/photo-1544652478-615795497d34?q=80&w=1000" 
              alt="Philosophy Visual" 
              className="w-full h-full object-cover grayscale brightness-50 opacity-60"
            />
          </motion.div>
        </section>

        {/* Principles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-white/5 pt-24 mb-40">
          {principles.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <div className="text-[10px] tracking-[0.3em] uppercase font-bold text-hero-sub/40 mb-4">
                0{i + 1}
              </div>
              <h3 className="text-xl font-light text-white mb-6 uppercase tracking-wider">{p.title}</h3>
              <p className="text-foreground/40 font-light leading-relaxed">
                {p.content || p.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Closing */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
          className="text-center"
        >
          <div className="text-white/10 text-[100px] md:text-[200px] font-thin leading-none select-none">
            PURE
          </div>
          <p className="mt-8 text-foreground/30 font-light tracking-[0.4em] uppercase text-xs">
            The end of audio engineering. The beginning of experience.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
