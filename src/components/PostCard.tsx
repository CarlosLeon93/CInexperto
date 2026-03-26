import { motion } from "motion/react";
import { Star, Zap } from "lucide-react";

interface PostCardProps {
  title: string;
  category: string;
  image: string;
  score?: number;
  isReview?: boolean;
}

export default function PostCard({ title, category, image, score, isReview }: PostCardProps) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="group relative bg-cyber-dark border border-white/10 overflow-hidden"
    >
      {/* Image Container */}
      <div className="aspect-video overflow-hidden relative">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-cyber-black to-transparent opacity-60" />
        
        {/* Category Tag */}
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-cyber-black/80 border border-neon-cyan text-neon-cyan text-[10px] font-display uppercase tracking-tighter">
            {category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-lg font-bold mb-3 line-clamp-2 group-hover:text-neon-cyan transition-colors">
          {title}
        </h3>

        {isReview && score !== undefined && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[10px] font-display text-neon-green uppercase">
              <span>Sincronización Neural</span>
              <span>{score}%</span>
            </div>
            <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                whileInView={{ width: `${score}%` }}
                className="h-full bg-neon-green shadow-[0_0_10px_#00FF00]"
              />
            </div>
          </div>
        )}

        <div className="mt-4 flex items-center justify-between">
          <span className="text-[10px] text-white/40 uppercase font-display">26 MAR 2026</span>
          <motion.div
            whileHover={{ x: 5 }}
            className="text-neon-pink flex items-center gap-1 text-[10px] font-display uppercase cursor-pointer"
          >
            Leer Más <Zap size={10} />
          </motion.div>
        </div>
      </div>

      {/* Glitch Effect on Hover */}
      <div className="absolute inset-0 border-2 border-transparent group-hover:border-neon-cyan/30 pointer-events-none transition-colors" />
    </motion.div>
  );
}
