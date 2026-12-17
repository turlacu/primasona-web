import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Plus, 
  Trash2, 
  Edit3, 
  Save, 
  X, 
  Package, 
  FileText, 
  Image as ImageIcon,
  LogOut,
  ChevronRight
} from "lucide-react";
import { 
  collection, 
  getDocs, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  onSnapshot,
  query,
  orderBy,
  serverTimestamp 
} from "firebase/firestore";
import { db, auth, signInWithGoogle, logout } from "../lib/firebase";
import { onAuthStateChanged, User } from "firebase/auth";
import { Button } from "@/components/ui/button";

// Admin email from metadata
const ADMIN_EMAIL = "turlacu@live.com";

const INITIAL_PRODUCTS = [
  {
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
    richContent: "### Technical Excellence\nThe Reference Series One represents over a decade of research. By utilizing a proprietary composite material for the cabinet, we've eliminated internal resonances that color sound.\n\n![Graph](https://images.unsplash.com/photo-1544652478-615795497d34?q=80&w=1000)\n\n*   Hand-wound crossovers\n*   Silver-plated internal wiring\n*   Isolated driver chambers",
    specs: [
      { label: "Frequency Response", value: "18Hz - 45kHz" },
      { label: "Sensitivity", value: "92dB (2.83V/1m)" },
      { label: "Impedance", value: "4 Ohms (Nominal)" },
      { label: "Weight", value: "85kg per unit" }
    ]
  },
  {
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
    name: "Silver Core XLR",
    category: "Connectivity",
    price: "$1,800",
    image: "https://images.unsplash.com/photo-1557438159-51eec7a6c9e8?q=80&w=1000",
    images: ["https://images.unsplash.com/photo-1557438159-51eec7a6c9e8?q=80&w=1000"],
    description: "99.99% pure silver conductor with triple-layer interference shielding. The silent bridge between your components.",
    specs: [
      { label: "Conductor", value: "Cryo-treated 4N Silver" },
      { label: "Insulation", value: "PTFE Air-Core" },
      { label: "Connectors", value: "Rhodium Plated Carbon" },
      { label: "Length", value: "1.5 Meters" }
    ]
  },
  {
    name: "Linear Power P9",
    category: "Power",
    price: "$2,900",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=1000",
    images: ["https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=1000"],
    description: "Ultra-low noise linear power supply for digital streaming modules. The foundation of a clean signal path.",
    specs: [
      { label: "Noise Floor", value: "< 1uV" },
      { label: "Output", value: "12V / 19V Switchable" },
      { label: "Transformer", value: "Custom Toroidal" },
      { label: "Capacitance", value: "80,000uF" }
    ]
  },
  {
    name: "Iso-Rack Prime",
    category: "Furniture",
    price: "$5,500",
    image: "https://images.unsplash.com/photo-1567016376408-0226e4d0c1ea?q=80&w=1000",
    images: ["https://images.unsplash.com/photo-1567016376408-0226e4d0c1ea?q=80&w=1000"],
    description: "Modular aerospace-grade aluminum rack with decoupling vibration spikes.",
    specs: [
      { label: "Material", value: "Grade 5 Titanium & Al" },
      { label: "Max Load", value: "200kg per shelf" }
    ]
  },
  {
    name: "Subsonic Bass",
    category: "Loudspeakers",
    price: "$7,800",
    image: "https://images.unsplash.com/photo-1589003077984-894e133dabab?q=80&w=1000",
    images: ["https://images.unsplash.com/photo-1589003077984-894e133dabab?q=80&w=1000"],
    description: "Active 1000W subwoofer designed to disappear into your room's acoustics.",
    specs: [
      { label: "Amplifier", value: "1000W Class D" },
      { label: "Extension", value: "12Hz - 120Hz" }
    ]
  },
  {
    name: "Prism DAC",
    category: "Source",
    price: "$4,500",
    image: "https://images.unsplash.com/photo-1558002038-1055907df827?q=80&w=1000",
    images: ["https://images.unsplash.com/photo-1558002038-1055907df827?q=80&w=1000"],
    description: "FPGA-based digital to analog converter with zero jitter architecture.",
    specs: [
      { label: "Sample Rate", value: "PCM 768kHz / DSD512" },
      { label: "Clock", value: "Femto-Precision" }
    ]
  }
];

const INITIAL_ARTICLES = [
  {
    title: "The Silent Bridge",
    category: "Philosophy",
    date: new Date().toISOString(),
    image: "https://images.unsplash.com/photo-1544652478-615795497d34?q=80&w=1000",
    content: "We believe the highest form of technology is that which disappears. Our goal is not to create audio equipment, but to build a silent bridge between the artist's intent and your emotional response."
  },
  {
    title: "Material Honesty",
    category: "Philosophy",
    date: new Date().toISOString(),
    image: "https://images.unsplash.com/photo-1622204023198-d75c6314865e?q=80&w=1000",
    content: "Every gram of material in a Primasona instrument is chosen for its acoustic properties first. Billet aluminum, pure silver, and laboratory-grade glass are not luxury choices—they are sonic necessities."
  },
  {
    title: "Handcrafted in the Matrix",
    category: "Philosophy",
    date: new Date().toISOString(),
    image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?q=80&w=1000",
    content: "While we use advanced computational modeling and CNC precision, every final assembly is performed by master technicians who understand that a machine can measure accuracy, but only a human can hear soul."
  }
];

export function AdminEditor() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isSeeding, setIsSeeding] = useState(false);
  const [seedStatus, setSeedStatus] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"products" | "articles">("products");
  
  // Data state
  const [products, setProducts] = useState<any[]>([]);
  const [articles, setArticles] = useState<any[]>([]);
  
  // Form state
  const [editingItem, setEditingItem] = useState<any | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!user || user.email !== ADMIN_EMAIL) return;

    // Listen to products
    const qProducts = query(collection(db, "products"), orderBy("name"));
    const unsubProducts = onSnapshot(qProducts, (snapshot) => {
      setProducts(snapshot.docs.map(d => ({ id: d.id, ...d.data() })));
    });

    // Listen to articles
    const qArticles = query(collection(db, "articles"), orderBy("date", "desc"));
    const unsubArticles = onSnapshot(qArticles, (snapshot) => {
      setArticles(snapshot.docs.map(d => ({ id: d.id, ...d.data() })));
    });

    return () => {
      unsubProducts();
      unsubArticles();
    };
  }, [user]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const collectionName = activeTab === "products" ? "products" : "articles";
      const dataToSave = { ...editingItem };
      if (activeTab === "articles") {
        dataToSave.date = dataToSave.date || new Date().toISOString();
      }

      if (editingItem.id) {
        const ref = doc(db, collectionName, editingItem.id);
        const { id, ...data } = dataToSave;
        await updateDoc(ref, data);
      } else {
        await addDoc(collection(db, collectionName), dataToSave);
      }
      setIsModalOpen(false);
      setEditingItem(null);
    } catch (error) {
      console.error("Save error:", error);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure?")) {
      const collectionName = activeTab === "products" ? "products" : "articles";
      await deleteDoc(doc(db, collectionName, id));
    }
  };

  const seedDatabase = async () => {
    setIsSeeding(true);
    setSeedStatus("Importing...");
    try {
      // 1. Get existing data to check for duplicates
      const existingProductsSnap = await getDocs(collection(db, "products"));
      const existingArticlesSnap = await getDocs(collection(db, "articles"));
      
      const existingProductNames = new Set(existingProductsSnap.docs.map(d => d.data().name));
      const existingArticleTitles = new Set(existingArticlesSnap.docs.map(d => d.data().title));

      // 2. Seed Products
      for (const p of INITIAL_PRODUCTS) {
        if (!existingProductNames.has(p.name)) {
          await addDoc(collection(db, "products"), p);
        }
      }
      // 3. Seed Articles
      for (const a of INITIAL_ARTICLES) {
        if (!existingArticleTitles.has(a.title)) {
          await addDoc(collection(db, "articles"), a);
        }
      }
      setSeedStatus("Import Successful");
      setTimeout(() => setSeedStatus(null), 3000);
    } catch (error) {
      console.error("Seeding error:", error);
      setSeedStatus("Import Failed");
      setTimeout(() => setSeedStatus(null), 3000);
    } finally {
      setIsSeeding(false);
    }
  };

  const cleanupDuplicates = async () => {
    if (!window.confirm("This will permanently remove duplicate products and articles sharing the same name. Continue?")) return;
    setIsSeeding(true);
    setSeedStatus("Cleaning...");
    try {
      // Clean Products
      const pSnap = await getDocs(collection(db, "products"));
      const pSeen = new Set();
      for (const d of pSnap.docs) {
        const name = d.data().name;
        if (pSeen.has(name)) {
          await deleteDoc(doc(db, "products", d.id));
        } else {
          pSeen.add(name);
        }
      }
      // Clean Articles
      const aSnap = await getDocs(collection(db, "articles"));
      const aSeen = new Set();
      for (const d of aSnap.docs) {
        const title = d.data().title;
        if (aSeen.has(title)) {
          await deleteDoc(doc(db, "articles", d.id));
        } else {
          aSeen.add(title);
        }
      }
      setSeedStatus("Cleanup Done");
      setTimeout(() => setSeedStatus(null), 3000);
    } catch (e) {
      console.error("Cleanup error:", e);
      setSeedStatus("Cleanup Failed");
      setTimeout(() => setSeedStatus(null), 3000);
    } finally {
      setIsSeeding(false);
    }
  };

  if (loading) return <div className="pt-40 text-center text-white/40">Verifying session...</div>;

  if (!user || user.email !== ADMIN_EMAIL) {
    return (
      <div className="pt-40 px-8 flex flex-col items-center justify-center min-h-screen bg-background">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-md"
        >
          <div className="text-primary text-[10px] tracking-[0.5em] uppercase font-bold mb-4">Access Restricted</div>
          <h1 className="text-4xl font-thin text-white mb-8">Admin Portal</h1>
          <Button variant="hero" onClick={signInWithGoogle} className="w-full rounded-none border-white/20 hover:bg-white hover:text-black">
            Sign in as Administrator
          </Button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 px-8 min-h-screen bg-background text-foreground">
      <div className="max-w-7xl mx-auto">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <div>
            <div className="text-primary text-[10px] tracking-[0.5em] uppercase font-bold mb-4">Command Center</div>
            <h1 className="text-4xl md:text-6xl font-thin tracking-tight text-white">Site Editor</h1>
          </div>
          <div className="flex items-center gap-4">
            {seedStatus && (
              <span className={`text-[8px] tracking-widest uppercase font-bold ${seedStatus.includes('Failed') ? 'text-red-500' : 'text-primary'}`}>
                {seedStatus}
              </span>
            )}
            <Button 
              variant="outline" 
              onClick={seedDatabase}
              disabled={isSeeding}
              className="rounded-none border-white/10 text-[8px] tracking-widest px-4 h-8 hover:bg-white/5"
            >
              {isSeeding ? "Seeding..." : "Import Static Content"}
            </Button>
            <Button 
              variant="outline" 
              onClick={cleanupDuplicates}
              disabled={isSeeding}
              className="rounded-none border-red-500/20 text-[8px] tracking-widest px-4 h-8 hover:bg-red-500/10 text-red-500/60"
            >
              Cleanup Duplicates
            </Button>
            <span className="text-xs text-white/40 font-mono">{user.email}</span>
            <button onClick={logout} className="p-2 hover:text-white transition-colors">
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* Tabs */}
        <div className="flex gap-12 border-b border-white/5 mb-12">
          <button 
            onClick={() => setActiveTab("products")}
            className={`pb-4 text-[10px] tracking-[0.3em] uppercase font-bold transition-all ${activeTab === "products" ? "text-primary border-b border-primary" : "text-white/20 hover:text-white/40"}`}
          >
            Store Products
          </button>
          <button 
            onClick={() => setActiveTab("articles")}
            className={`pb-4 text-[10px] tracking-[0.3em] uppercase font-bold transition-all ${activeTab === "articles" ? "text-primary border-b border-primary" : "text-white/20 hover:text-white/40"}`}
          >
            Editorial Articles
          </button>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 gap-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-xl font-light text-white uppercase tracking-widest">
              {activeTab === "products" ? "Inventory" : "Archive"} ({activeTab === "products" ? products.length : articles.length})
            </h2>
            <Button 
              variant="hero" 
              onClick={() => { setEditingItem({}); setIsModalOpen(true); }}
              className="rounded-none border-white/10 text-[10px] tracking-widest px-6"
            >
              <Plus className="w-4 h-4 mr-2" strokeWidth={1} /> Add New
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {(activeTab === "products" ? products : articles).map((item, index, self) => {
              // Deduplicate in UI to ensure immediate clean look even if DB is still processing deletions
              const isDuplicate = self.findIndex(i => (i.name || i.title) === (item.name || item.title)) !== index;
              if (isDuplicate) return null;

              return (
                <motion.div 
                  layout
                  key={item.id}
                  className="group p-6 bg-black/40 border border-white/5 relative"
                >
                <div className="aspect-video mb-6 overflow-hidden grayscale brightness-50 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700">
                  <img src={item.image} alt="" className="w-full h-full object-cover" />
                </div>
                <div className="mb-4">
                  <div className="text-[10px] tracking-widest uppercase font-bold text-primary mb-1">{item.category || "General"}</div>
                  <h3 className="text-lg font-light text-white">{item.name || item.title}</h3>
                  <div className="text-xs text-white/40 font-mono mt-1">{item.price || item.date}</div>
                </div>
                <div className="flex items-center gap-2 mt-8 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button 
                    onClick={() => { setEditingItem(item); setIsModalOpen(true); }}
                    className="p-2 border border-white/10 hover:bg-white hover:text-black transition-all"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => handleDelete(item.id)}
                    className="p-2 border border-white/10 hover:bg-red-900 transition-all text-red-500"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )
          })}
        </div>
        </div>
      </div>

      {/* Editor Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm p-8">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-zinc-900 border border-white/10 w-full max-w-2xl p-10 relative overflow-y-auto max-h-[90vh]"
            >
              <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute top-8 right-8 text-white/20 hover:text-white"
              >
                <X className="w-6 h-6" />
              </button>

              <h2 className="text-2xl font-thin text-white mb-8 mb-12 uppercase tracking-widest">
                {editingItem?.id ? "Edit Entry" : "New Entry"}
              </h2>

              <form onSubmit={handleSave} className="space-y-8">
                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] tracking-widest uppercase font-bold text-white/40">Title / Name</label>
                    <input 
                      required
                      value={editingItem?.name || editingItem?.title || ""}
                      onChange={(e) => setEditingItem({ ...editingItem, name: e.target.value, title: e.target.value })}
                      className="w-full bg-black border border-white/10 p-4 text-white font-light focus:border-primary outline-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] tracking-widest uppercase font-bold text-white/40">{activeTab === "products" ? "Price" : "Category"}</label>
                    <input 
                      value={activeTab === "products" ? editingItem?.price || "" : editingItem?.category || ""}
                      onChange={(e) => setEditingItem({ ...editingItem, [activeTab === "products" ? "price" : "category"]: e.target.value })}
                      className="w-full bg-black border border-white/10 p-4 text-white font-light focus:border-primary outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] tracking-widest uppercase font-bold text-white/40">Primary Image URL</label>
                  <input 
                    required
                    value={editingItem?.image || ""}
                    onChange={(e) => setEditingItem({ ...editingItem, image: e.target.value })}
                    className="w-full bg-black border border-white/10 p-4 text-white font-light focus:border-primary outline-none"
                  />
                </div>

                {activeTab === "products" && (
                  <div className="space-y-2">
                    <label className="text-[10px] tracking-widest uppercase font-bold text-white/40">Additional Image URLs (Comma separated)</label>
                    <textarea 
                      placeholder="https://example.com/img1.jpg, https://example.com/img2.jpg"
                      value={Array.isArray(editingItem?.images) ? editingItem.images.join(", ") : ""}
                      onChange={(e) => {
                        const urls = e.target.value.split(",").map(url => url.trim()).filter(url => url !== "");
                        setEditingItem({ ...editingItem, images: urls });
                      }}
                      className="w-full bg-black border border-white/10 p-4 text-white font-light focus:border-primary outline-none resize-none"
                      rows={2}
                    />
                  </div>
                )}

                <div className="space-y-2">
                  <label className="text-[10px] tracking-widest uppercase font-bold text-white/40">Description / Content</label>
                  <textarea 
                    required
                    rows={4}
                    value={editingItem?.description || editingItem?.content || ""}
                    onChange={(e) => setEditingItem({ ...editingItem, [activeTab === "products" ? "description" : "content"]: e.target.value })}
                    className="w-full bg-black border border-white/10 p-4 text-white font-light focus:border-primary outline-none resize-none"
                  />
                </div>

                {activeTab === "products" && (
                  <div className="space-y-2">
                    <label className="text-[10px] tracking-widest uppercase font-bold text-white/40">Rich Content (Markdown - Graphs, Images, Detailed Text)</label>
                    <textarea 
                      rows={6}
                      value={editingItem?.richContent || ""}
                      onChange={(e) => setEditingItem({ ...editingItem, richContent: e.target.value })}
                      placeholder="# Advanced Specifications&#10;&#10;Add detailed descriptions, images via ![](), or bullet points..."
                      className="w-full bg-black border border-white/10 p-4 text-white font-mono text-sm focus:border-primary outline-none resize-none"
                    />
                  </div>
                )}

                <Button type="submit" variant="hero" className="w-full rounded-none border-primary/20 bg-primary/10 hover:bg-primary hover:text-black">
                   <Save className="w-4 h-4 mr-2" /> Save Changes
                </Button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
