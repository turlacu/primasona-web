/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { LandingPage } from "./components/LandingPage";
import { Store } from "./components/Store";
import { ProductDetail } from "./components/ProductDetail";
import { Philosophy } from "./components/Philosophy";
import { Hardware } from "./components/Hardware";
import { OSPage } from "./components/OSPage";
import { AdminEditor } from "./components/AdminEditor";

export default function App() {
  return (
    <Router>
      <main className="min-h-screen bg-background text-foreground scroll-smooth flex flex-col">
        <Navbar />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/store" element={<Store />} />
          <Route path="/philosophy" element={<Philosophy />} />
          <Route path="/hardware" element={<Hardware />} />
          <Route path="/os" element={<OSPage />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/admin" element={<AdminEditor />} />
        </Routes>
        
        {/* Dark Footer Label */}
        <footer className="py-20 px-8 flex flex-col items-center justify-center bg-black/40 border-t border-white/5">
          <div className="text-[10px] tracking-[0.5em] uppercase font-bold text-white/20 mb-4">
            Primasona Labs
          </div>
          <div className="text-white/10 text-xs mb-8">
            Built for the Moment • Handcrafted in the Matrix
          </div>
          <Link to="/admin" className="text-[8px] tracking-widest uppercase font-bold text-white/5 hover:text-white/20 transition-colors">
            System Admin
          </Link>
        </footer>
      </main>
    </Router>
  );
}
