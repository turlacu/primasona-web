import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ShoppingCart, Shield, Truck, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../lib/firebase";
import Markdown from "react-markdown";

const STATIC_PRODUCTS = [
  {
    id: "1",
    name: "Reference Series One",
    category: "Loudspeakers",
    price: "$24,500",
    image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?q=80&w=1000",
    images: [
      "https://images.unsplash.com/photo-1545454675-3531b543be5d?q=80&w=1000",
      "https://images.unsplash.com/photo-1558231562-b98a00263690?q=80&w=1000",
      "https://images.unsplash.com/photo-1582230222049-74d30c5e7b54?q=80&w=1000"
    ],
    description: "The pinnacle of acoustic engineering. A 4-way floor-standing system designed to reproduce sound with absolute fidelity.",
    specs: [
      { label: "Frequency Response", value: "18Hz - 45kHz" },
      { label: "Sensitivity", value: "92dB (2.83V/1m)" },
      { label: "Impedance", value: "4 Ohms (Nominal)" },
      { label: "Weight", value: "85kg per unit" }
    ]
  },
  {
    id: "2",
    name: "Mono-Block M1",
    category: "Amplification",
    price: "$12,000",
    image: "https://images.unsplash.com/photo-1622204023198-d75c6314865e?q=80&w=1000",
    images: [
      "https://images.unsplash.com/photo-1622204023198-d75c6314865e?q=80&w=1000",
      "https://images.unsplash.com/photo-1558507652-2d9626c4e67a?q=80&w=1000"
    ],
    description: "Pure Class A amplification. 500W of silent, effortless power that brings orchestral scale into your listening room.",
    specs: [
      { label: "Power Output", value: "500W @ 8 Ohms" },
      { label: "THD+N", value: "< 0.0005%" },
      { label: "S/N Ratio", value: "128dB" },
      { label: "Input", value: "Balanced XLR" }
    ]
  },
  {
    id: "3",
    name: "Vacuum Tube V2",
    category: "Pre-Amplification",
    price: "$8,500",
    image: "https://images.unsplash.com/photo-1614149162883-504ce4d13909?q=80&w=1000",
    images: [
      "https://images.unsplash.com/photo-1614149162883-504ce4d13909?q=80&w=1000",
      "https://images.unsplash.com/photo-1614531341773-3bff8b7cb3fc?q=80&w=1000"
    ],
    description: "Analog warmth meets digital precision. Featuring hand-selected tubes for a harmonic richness that is unmistakably human.",
    specs: [
      { label: "Tubes", value: "4x ECC83, 2x 6SN7" },
      { label: "Gain", value: "12dB" },
      { label: "Outputs", value: "2x XLR, 1x RCA" },
      { label: "Chassis", value: "Solid Billet Aluminum" }
    ]
  },
  {
    id: "4",
    name: "Orbit Turntable",
    category: "Source",
    price: "$6,200",
    image: "https://images.unsplash.com/photo-1461360370896-922624d12aa1?q=80&w=1000",
    images: [
      "https://images.unsplash.com/photo-1461360370896-922624d12aa1?q=80&w=1000",
      "https://images.unsplash.com/photo-1605648916361-9bc12ad6a569?q=80&w=1000"
    ],
    description: "Direct drive system with carbon fiber tonearm and isolation plinth. A tribute to the physical medium of vinyl.",
    specs: [
      { label: "Motor", value: "Quartz Direct Drive" },
      { label: "Platter", value: "5kg POM" },
      { label: "Tonearm", value: "9\" Carbon Infused" },
      { label: "Speed", value: "33.3 / 45 RPM" }
    ]
  },
  {
    id: "5",
    name: "Aura Headphones",
    category: "Personal Audio",
    price: "$3,400",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1000",
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1000",
      "https://images.unsplash.com/photo-1583394838336-acd97773c3ee?q=80&w=1000"
    ],
    description: "Open-back planar magnetic monitors for the ultimate intimate experience. Every detail, revealed without compromise.",
    specs: [
      { label: "Driver", value: "100mm Planar Magnetic" },
      { label: "Frequency", value: "5Hz - 50kHz" },
      { label: "Impedance", value: "32 Ohms" },
      { label: "Material", value: "Magnesium & Leather" }
    ]
  },
  {
    id: "6",
    name: "Silver Core XLR",
    category: "Connectivity",
    price: "$1,800",
    image: "https://images.unsplash.com/photo-1557438159-51eec7a6c9e8?q=80&w=1000",
    images: [
      "https://images.unsplash.com/photo-1557438159-51eec7a6c9e8?q=80&w=1000"
    ],
    description: "99.99% pure silver conductor with triple-layer interference shielding. The silent bridge between your components.",
    specs: [
      { label: "Conductor", value: "Cryo-treated 4N Silver" },
      { label: "Insulation", value: "PTFE Air-Core" },
      { label: "Connectors", value: "Rhodium Plated Carbon" },
      { label: "Length", value: "1.5 Meters" }
    ]
  },
  {
    id: "7",
    name: "Linear Power P9",
    category: "Power",
    price: "$2,900",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=1000",
    images: [
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=1000"
    ],
    description: "Ultra-low noise linear power supply for digital streaming modules. The foundation of a clean signal path.",
    specs: [
      { label: "Noise Floor", value: "< 1uV" },
      { label: "Output", value: "12V / 19V Switchable" },
      { label: "Transformer", value: "Custom Toroidal" },
      { label: "Capacitance", value: "80,000uF" }
    ]
  },
  {
    id: "8",
    name: "Iso-Rack Prime",
    category: "Furniture",
    price: "$5,500",
    image: "https://images.unsplash.com/photo-1567016376408-0226e4d0c1ea?q=80&w=1000",
    images: [
      "https://images.unsplash.com/photo-1567016376408-0226e4d0c1ea?q=80&w=1000"
    ],
    description: "Modular aerospace-grade aluminum rack with decoupling vibration spikes. Resonance control for serious systems.",
    specs: [
      { label: "Material", value: "Grade 5 Titanium & Al" },
      { label: "Max Load", value: "200kg per shelf" },
      { label: "Isolation", value: "Mechanical Sinks" },
      { label: "Structure", value: "Modular 3-Tier" }
    ]
  },
  {
    id: "9",
    name: "Subsonic Bass",
    category: "Loudspeakers",
    price: "$7,800",
    image: "https://images.unsplash.com/photo-1589003077984-894e133dabab?q=80&w=1000",
    images: [
      "https://images.unsplash.com/photo-1589003077984-894e133dabab?q=80&w=1000"
    ],
    description: "Active 1000W subwoofer designed to disappear into your room's acoustics while providing tectonic impact.",
    specs: [
      { label: "Amplifier", value: "1000W Class D" },
      { label: "Driver", value: "12\" Ultra-Long Throw" },
      { label: "DSP", value: "Room Correction Enabled" },
      { label: "Extension", value: "12Hz - 120Hz" }
    ]
  },
  {
    id: "10",
    name: "Crystalline Stand",
    category: "Accessories",
    price: "$1,200",
    image: "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?q=80&w=1000",
    images: [
      "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?q=80&w=1000"
    ],
    description: "Tempered glass and solid brass isolation stands for bookshelf monitors. Elevating performance through structural purity.",
    specs: [
      { label: "Height", value: "650mm" },
      { label: "Base", value: "Cold-Rolled Steel" },
      { label: "Finish", value: "Obsidian Black" },
      { label: "Compatibility", value: "Universal Monitor" }
    ]
  },
  {
    id: "11",
    name: "Prism DAC",
    category: "Source",
    price: "$4,500",
    image: "https://images.unsplash.com/photo-1558002038-1055907df827?q=80&w=1000",
    images: [
      "https://images.unsplash.com/photo-1558002038-1055907df827?q=80&w=1000"
    ],
    description: "FPGA-based digital to analog converter with zero jitter architecture. Translating the digital bitstream into reality.",
    specs: [
      { label: "Sample Rate", value: "PCM 768kHz / DSD512" },
      { label: "Architecture", value: "R2R Ladder Network" },
      { label: "Clock", value: "Femto-Precision" },
      { label: "USB", value: "Galvanically Isolated" }
    ]
  },
  {
    id: "12",
    name: "Atmosphere Cable",
    category: "Connectivity",
    price: "$950",
    image: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=1000",
    images: [
      "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=1000"
    ],
    description: "Point-to-point air-insulated speaker cables for unfettered signal flow. The last mile of harmonic integrity.",
    specs: [
      { label: "Geometry", value: "Helical Litz" },
      { label: "Material", value: "High-Purity Copper" },
      { label: "Dielectric", value: "Air-Cell Foam" },
      { label: "Termination", value: "BFA Silver Bananas" }
    ]
  }
];

export function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showLightbox, setShowLightbox] = useState(false);

  const images = Array.from(new Set([
    product?.image,
    ...(Array.isArray(product?.images) ? product.images : [])
  ].filter(link => typeof link === 'string' && link.trim() !== '')));

  const nextImage = () => setCurrentImageIndex(prev => (prev + 1) % images.length);
  const prevImage = () => setCurrentImageIndex(prev => (prev - 1 + images.length) % images.length);

  useEffect(() => {
    async function fetchProduct() {
      if (!id) return;
      
      // Try Firestore
      try {
        const docRef = doc(db, "products", id);
        const docSnap = await getDoc(docRef);
        
        if (docSnap.exists()) {
          setProduct({ id: docSnap.id, ...docSnap.data() });
        } else {
          // Fallback to static
          const staticP = STATIC_PRODUCTS.find(p => p.id.toString() === id);
          if (staticP) setProduct(staticP);
        }
      } catch (error) {
        console.error("Error fetching product:", error);
        // Fallback to static on error
        const staticP = STATIC_PRODUCTS.find(p => p.id.toString() === id);
        if (staticP) setProduct(staticP);
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
  }, [id]);

  if (loading) return <div className="pt-40 text-center text-white/20">Analyzing Instrument...</div>;

  if (!product) {
    return (
      <div className="pt-40 text-center min-h-screen">
        <h1 className="text-2xl font-light text-white">Instrument not found.</h1>
        <Link to="/store" className="mt-4 text-hero-sub hover:text-white transition-colors block underline">
          Return to Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 px-8 min-h-screen bg-background">
      <div className="max-w-7xl mx-auto">
        <Link 
          to="/store" 
          className="inline-flex items-center text-[10px] tracking-widest uppercase font-bold text-white/20 hover:text-white transition-colors mb-12"
        >
          <ChevronLeft className="w-4 h-4 mr-1" /> Back to Collection
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Visuals */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-6"
          >
            <div 
              className="aspect-[4/5] bg-black/40 border border-white/5 rounded-3xl overflow-hidden relative group cursor-zoom-in"
              onClick={() => setShowLightbox(true)}
            >
              <AnimatePresence mode="wait">
                <motion.img 
                  key={images[currentImageIndex]}
                  src={images[currentImageIndex]} 
                  alt={product.name}
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-1000"
                  referrerPolicy="no-referrer"
                />
              </AnimatePresence>
            </div>

            {/* Thumbnail Gallery */}
            {images.length > 1 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentImageIndex(idx)}
                    className={`aspect-square w-14 rounded-md overflow-hidden transition-all duration-500 ${
                      idx === currentImageIndex 
                        ? 'opacity-100' 
                        : 'opacity-40 hover:opacity-100'
                    }`}
                  >
                    <img 
                      src={img} 
                      alt={`${product.name} view ${idx + 1}`}
                      className={`w-full h-full object-cover transition-all duration-700 ${
                        idx === currentImageIndex
                          ? 'grayscale-0 brightness-100'
                          : 'grayscale brightness-75 hover:grayscale-0 hover:brightness-100'
                      }`}
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col"
          >
            <div className="text-hero-sub/40 text-[10px] tracking-[0.5em] uppercase font-bold mb-4">
              {product.category}
            </div>
            <h1 className="text-4xl md:text-6xl font-thin tracking-tight text-white mb-6">
              {product.name}
            </h1>
            <div className="text-2xl font-mono text-white/40 mb-10">
              {product.price}
            </div>

            <p className="text-lg text-foreground/60 font-light leading-relaxed mb-12">
              {product.description}
            </p>

            <div className="grid grid-cols-2 gap-8 mb-12">
              {product.specs.map((spec) => (
                <div key={spec.label} className="border-b border-white/5 pb-4">
                  <div className="text-[10px] tracking-widest uppercase font-bold text-white/20 mb-1">
                    {spec.label}
                  </div>
                  <div className="text-white/80 font-light">
                    {spec.value}
                  </div>
                </div>
              ))}
            </div>

            <Button variant="hero" className="w-full lg:w-fit px-12 py-6 rounded-md border-white/20 hover:bg-white hover:text-black">
              <ShoppingCart className="w-4 h-4 mr-2" /> Add to Collection
            </Button>

            <div className="mt-12 grid grid-cols-3 gap-4 border-t border-white/5 pt-12">
              <div className="flex flex-col items-center text-center">
                <Shield className="w-5 h-5 text-white/20 mb-3" />
                <span className="text-[10px] tracking-tighter uppercase font-bold text-white/40">5Y Warranty</span>
              </div>
              <div className="flex flex-col items-center text-center text-white/20">
                <Truck className="w-5 h-5 mb-3" />
                <span className="text-[10px] tracking-tighter uppercase font-bold text-white/40">Secure Shipping</span>
              </div>
              <div className="flex flex-col items-center text-center text-white/20">
                <RotateCcw className="w-5 h-5 mb-3" />
                <span className="text-[10px] tracking-tighter uppercase font-bold text-white/40">30D Returns</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Rich Content Section */}
        {product.richContent && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mt-[11px] pt-[12px] border-t border-white/5"
          >
            <div className="max-w-7xl mx-auto">
              <div className="text-primary text-[20px] leading-[31px] pt-[40px] tracking-[0.5em] uppercase font-bold mb-12 text-left">
                Technical Mastery & Detailed Analysis
              </div>
              <div className="markdown-body prose prose-invert prose-white max-w-none">
                <Markdown>{product.richContent}</Markdown>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {showLightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-12 cursor-zoom-out"
            onClick={() => setShowLightbox(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative max-w-full max-h-full flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img 
                src={images[currentImageIndex]} 
                alt={product.name}
                className="max-w-full max-h-[85vh] object-contain rounded-xl shadow-2xl"
                referrerPolicy="no-referrer"
              />
              
              <button 
                onClick={() => setShowLightbox(false)}
                className="absolute -top-12 right-0 text-white/40 hover:text-white text-[10px] tracking-widest uppercase font-bold transition-colors"
              >
                Close
              </button>

              <div className="absolute -bottom-12 left-0 right-0 text-center">
                <span className="text-white/40 text-[10px] tracking-widest uppercase font-bold">
                  {product.name} — View {currentImageIndex + 1} / {images.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
