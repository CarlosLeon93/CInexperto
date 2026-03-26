import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Home, Film, Gamepad2, Star, User, Cpu, X } from "lucide-react";

const menuItems = [
  { icon: <Home size={20} />, label: "Home", color: "#FF00FF" },
  { icon: <Film size={20} />, label: "Cine", color: "#00FFFF" },
  { icon: <Gamepad2 size={20} />, label: "Games", color: "#00FF00" },
  { icon: <Star size={20} />, label: "Reviews", color: "#FFFF00" },
  { icon: <User size={20} />, label: "Perfil", color: "#FF00FF" },
];

export default function SpiralMenu() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-[100] lg:hidden">
      {/* Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[-1]"
          />
        )}
      </AnimatePresence>

      {/* Menu Items */}
      <AnimatePresence>
        {isOpen && (
          <div className="relative">
            {menuItems.map((item, index) => {
              // Calculate spiral position
              const angle = (index * 45) - 135; // Start from top-left area
              const radius = 100;
              const x = Math.cos((angle * Math.PI) / 180) * radius;
              const y = Math.sin((angle * Math.PI) / 180) * radius;

              return (
                <motion.button
                  key={index}
                  initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
                  animate={{ 
                    x, 
                    y, 
                    scale: 1, 
                    opacity: 1,
                    transition: { 
                      type: "spring", 
                      stiffness: 260, 
                      damping: 20,
                      delay: index * 0.05 
                    }
                  }}
                  exit={{ 
                    x: 0, 
                    y: 0, 
                    scale: 0, 
                    opacity: 0,
                    transition: { delay: (menuItems.length - index) * 0.05 }
                  }}
                  className="absolute w-12 h-12 rounded-full glass flex items-center justify-center text-white border-2"
                  style={{ borderColor: item.color, boxShadow: `0 0 10px ${item.color}` }}
                >
                  {item.icon}
                  <span className="absolute -bottom-6 text-[8px] font-display uppercase whitespace-nowrap">
                    {item.label}
                  </span>
                </motion.button>
              );
            })}
          </div>
        )}
      </AnimatePresence>

      {/* Main Trigger (FAB) */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        animate={{ rotate: isOpen ? 135 : 0 }}
        className="w-16 h-16 rounded-full bg-neon-pink flex items-center justify-center text-black shadow-[0_0_20px_#FF00FF] relative z-10"
      >
        {isOpen ? <X size={32} /> : <Cpu size={32} className="animate-pulse" />}
        
        {/* Pulsing Aura */}
        {!isOpen && (
          <motion.div
            animate={{ scale: [1, 1.4, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-0 rounded-full bg-neon-pink -z-10"
          />
        )}
      </motion.button>
    </div>
  );
}
