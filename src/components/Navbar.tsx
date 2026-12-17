import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <nav className="w-full absolute top-0 z-50">
      <div className="w-full py-5 px-8 flex flex-row items-center justify-between">
        {/* Left: Logo */}
        <Link to="/" className="flex items-center h-8 hover:opacity-70 transition-opacity">
          <span className="font-light text-sm tracking-[0.25em] text-foreground/90">
            PRIMASONA <span className="text-primary">LABS</span>
          </span>
        </Link>

        {/* Center: Nav Items */}
        <div className="hidden md:flex items-center gap-12">
          <Link to="/hardware" className="text-foreground/40 text-[10px] tracking-[0.3em] uppercase font-bold hover:text-white transition-colors">
            The Hardware
          </Link>
          <Link to="/os" className="text-foreground/40 text-[10px] tracking-[0.3em] uppercase font-bold hover:text-white transition-colors">
            The OS
          </Link>
          <Link to="/philosophy" className="text-foreground/40 text-[10px] tracking-[0.3em] uppercase font-bold hover:text-white transition-colors">
            Philosophy
          </Link>
          <Link to="/store" className="text-foreground/40 text-[10px] tracking-[0.3em] uppercase font-bold hover:text-white transition-colors">
            Store
          </Link>
        </div>

        {/* Right: Actions */}
        <Button variant="hero" size="sm" className="rounded-md px-6 py-2 border-none text-[10px] tracking-widest font-bold uppercase shadow-lg shadow-primary/10">
          Login
        </Button>
      </div>
      
      {/* Gradient Divider */}
      <div className="mt-[3px] w-full h-px bg-gradient-to-r from-transparent via-foreground/20 to-transparent" />
    </nav>
  );
}
