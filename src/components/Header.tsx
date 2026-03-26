import { Search, Menu, X } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import NeonButton from "./NeonButton";

export default function Header() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 glass border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-neon-pink rounded-sm flex items-center justify-center rotate-45 shadow-[0_0_15px_#FF00FF]">
            <span className="text-black font-bold -rotate-45 text-xl">CI</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tighter hidden md:block">
            <span className="text-white">CIn</span>
            <span className="text-neon-pink neon-text-pink">experto</span>
          </h1>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {["Cine", "Series", "Videojuegos", "Reviews", "Tech"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="font-display text-sm uppercase tracking-widest hover:text-neon-cyan transition-colors"
            >
              {item}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            className="p-2 hover:text-neon-cyan transition-colors"
          >
            <Search size={20} />
          </button>
          
          <div className="hidden md:block">
            <NeonButton variant="pink">Únete a la Red</NeonButton>
          </div>
          
          <button className="lg:hidden p-2">
            <Menu size={24} />
          </button>
        </div>
      </div>

      {/* Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-cyber-dark border-b border-neon-cyan p-4"
          >
            <div className="max-w-3xl mx-auto flex items-center gap-4">
              <input 
                type="text" 
                placeholder="BUSCAR EN LA MATRIX..."
                className="flex-1 bg-transparent border-none outline-none font-display text-neon-cyan placeholder:text-neon-cyan/30"
                autoFocus
              />
              <button onClick={() => setIsSearchOpen(false)}>
                <X size={20} className="text-neon-cyan" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
