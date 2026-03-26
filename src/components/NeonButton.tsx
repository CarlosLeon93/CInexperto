import { motion } from "motion/react";
import { ReactNode } from "react";

interface NeonButtonProps {
  children: ReactNode;
  variant?: "pink" | "cyan" | "green";
  onClick?: () => void;
  className?: string;
  fullWidth?: boolean;
}

export default function NeonButton({
  children,
  variant = "pink",
  onClick,
  className = "",
  fullWidth = false,
}: NeonButtonProps) {
  const colors = {
    pink: "border-neon-pink text-neon-pink shadow-[0_0_10px_#FF00FF] hover:bg-neon-pink hover:text-black",
    cyan: "border-neon-cyan text-neon-cyan shadow-[0_0_10px_#00FFFF] hover:bg-neon-cyan hover:text-black",
    green: "border-neon-green text-neon-green shadow-[0_0_10px_#00FF00] hover:bg-neon-green hover:text-black",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05, filter: "brightness(1.2)" }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`
        px-6 py-2 border-2 font-display uppercase tracking-widest text-sm transition-all duration-300
        ${colors[variant]}
        ${fullWidth ? "w-full" : ""}
        ${className}
      `}
    >
      {children}
    </motion.button>
  );
}
