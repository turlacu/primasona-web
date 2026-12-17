import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ShoppingCart, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import { db } from "../lib/firebase";

const STATIC_PRODUCTS = [
  {
    id: "1",
    name: "Reference Series One",
    category: "Loudspeakers",
    price: "$24,500",
    image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?q=80&w=1000",
    description: "The pinnacle of acoustic engineering. A 4-way floor-standing system."
  },
  {
    id: "2",
    name: "Mono-Block M1",
    category: "Amplification",
    price: "$12,000",
    image: "https://images.unsplash.com/photo-1622204023198-d75c6314865e?q=80&w=1000",
    description: "Pure Class A amplification. 500W of silent, effortless power."
  },
  {
    id: "3",
    name: "Vacuum Tube V2",
    category: "Pre-Amplification",
    price: "$8,500",
    image: "https://images.unsplash.com/photo-1614149162883-504ce4d13909?q=80&w=1000",
    description: "Analog warmth meets digital precision. Featuring hand-selected tubes."
  },
  {
    id: "4",
    name: "Orbit Turntable",
    category: "Source",
    price: "$6,200",
    image: "https://images.unsplash.com/photo-1461360370896-922624d12aa1?q=80&w=1000",
    description: "Direct drive system with carbon fiber tonearm and isolation plinth."
  },
  {
    id: "5",
    name: "Aura Headphones",
    category: "Personal Audio",
    price: "$3,400",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1000",
    description: "Open-back planar magnetic monitors for the ultimate intimate experience."
  },
  {
    id: "6",
    name: "Silver Core XLR",
    category: "Connectivity",
    price: "$1,800",
    image: "https://images.unsplash.com/photo-1557438159-51eec7a6c9e8?q=80&w=1000",
    description: "99.99% pure silver conductor with triple-layer interference shielding."
  },
  {
    id: "7",
    name: "Linear Power P9",
    category: "Power",
    price: "$2,900",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=1000",
    description: "Ultra-low noise linear power supply for digital streaming modules."
  },
  {
    id: "8",
    name: "Iso-Rack Prime",
    category: "Furniture",
    price: "$5,500",
    image: "https://images.unsplash.com/photo-1567016376408-0226e4d0c1ea?q=80&w=1000",
    description: "Modular aerospace-grade aluminum rack with decoupling vibration spikes."
  },
  {
    id: "9",
    name: "Subsonic Bass",
    category: "Loudspeakers",
    price: "$7,800",
    image: "https://images.unsplash.com/photo-1589003077984-894e133dabab?q=80&w=1000",
    description: "Active 1000W subwoofer designed to disappear into your room's acoustics."
  },
  {
    id: "10",
    name: "Crystalline Stand",
    category: "Accessories",
    price: "$1,200",
    image: "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?q=80&w=1000",
    description: "Tempered glass and solid brass isolation stands for bookshelf monitors."
  },
  {
    id: "11",
    name: "Prism DAC",
    category: "Source",
    price: "$4,500",
    image: "https://images.unsplash.com/photo-1558002038-1055907df827?q=80&w=1000",
    description: "FPGA-based digital to analog converter with zero jitter architecture."
  },
  {
    id: "12",
    name: "Atmosphere Cable",
    category: "Connectivity",
    price: "$950",
    image: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=1000",
    description: "Point-to-point air-insulated speaker cables for unfettered signal flow."
  }
];

export function Store() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState<"name" | "price-asc" | "price-desc">("name");

  useEffect(() => {
    const q = query(collection(db, "products"), orderBy("name"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as any));
      // Deduplicate by name
      const uniqueData = data.filter((item, index, self) => 
        self.findIndex(t => t.name === item.name) === index
      );
      setProducts(uniqueData);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const parsePrice = (priceStr: string) => {
    if (!priceStr) return 0;
    return parseFloat(priceStr.replace(/[^0-9.]/g, ''));
  };

  const getSortedProducts = () => {
    const baseList = products.length > 0 ? products : (loading ? [] : STATIC_PRODUCTS);
    
    return [...baseList].sort((a, b) => {
      if (sortBy === "name") {
        return a.name.localeCompare(b.name);
      }
      if (sortBy === "price-asc") {
        return parsePrice(a.price) - parsePrice(b.price);
      }
      if (sortBy === "price-desc") {
        return parsePrice(b.price) - parsePrice(a.price);
      }
      return 0;
    });
  };

  const displayProducts = getSortedProducts();

  return (
    <div className="pt-32 pb-20 px-8 min-h-screen bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="mb-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="text-hero-sub/40 text-[10px] tracking-[0.5em] uppercase font-bold mb-4">
                Primasona Store
              </div>
              <h1 className="text-4xl md:text-6xl font-thin tracking-tight text-white mb-6">
                The Collection
              </h1>
              <p className="text-foreground/60 max-w-xl font-light leading-relaxed">
                Every instrument in our collection is crafted with the same obsessive attention to detail, 
                designed to serve the music with absolute transparency.
              </p>
            </motion.div>

            {/* Sorting Controls */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex items-center gap-6"
            >
              <span className="text-[8px] tracking-[0.3em] uppercase font-bold text-white/10">Sort By</span>
              <div className="flex gap-4">
                {[
                  { label: "Name", value: "name" },
                  { label: "Price Low", value: "price-asc" },
                  { label: "Price High", value: "price-desc" }
                ].map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setSortBy(option.value as any)}
                    className={`text-[8px] tracking-[0.3em] uppercase font-bold transition-all duration-500 ${
                      sortBy === option.value ? 'text-white' : 'text-white/20 hover:text-white/40'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        </header>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {displayProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative flex flex-col"
            >
              <Link to={`/product/${product.id}`} className="aspect-[4/5] overflow-hidden bg-black/40 border border-white/5 rounded-2xl relative block">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover grayscale brightness-75 group-hover:scale-105 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700 ease-out"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="absolute bottom-6 left-6 right-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                  <Button variant="hero" className="w-full rounded-md border-white/20 hover:bg-white hover:text-black pointer-events-none">
                    <ShoppingCart className="w-4 h-4 mr-2" /> Quick View
                  </Button>
                </div>
              </Link>

              <div className="mt-6">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <span className="text-[10px] tracking-[0.2em] uppercase font-bold text-hero-sub/30 mb-1 block">
                      {product.category}
                    </span>
                    <Link to={`/product/${product.id}`}>
                      <h3 className="text-xl font-light text-white/90 hover:text-white transition-colors">{product.name}</h3>
                    </Link>
                  </div>
                  <span className="text-sm font-mono text-white/40">{product.price}</span>
                </div>
                <p className="text-sm text-foreground/40 font-light leading-relaxed line-clamp-2">
                  {product.description}
                </p>
                <Link to={`/product/${product.id}`} className="mt-4 flex items-center text-[10px] tracking-widest uppercase font-bold text-white/20 hover:text-white transition-colors">
                  Details <ChevronRight className="w-3 h-3 ml-1" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
        {loading && <div className="text-center py-20 text-white/20">Loading Instruments...</div>}
      </div>
    </div>
  );
}
