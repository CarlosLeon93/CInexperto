import { motion } from "motion/react";
import Header from "./components/Header";
import PostCard from "./components/PostCard";
import NeonButton from "./components/NeonButton";
import SpiralMenu from "./components/SpiralMenu";
import { Zap, TrendingUp, Mail, ChevronRight } from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen bg-cyber-black selection:bg-neon-pink selection:text-white overflow-x-hidden">
      <Header />
      
      <main className="pt-24 pb-20 px-4 max-w-7xl mx-auto space-y-16">
        
        {/* HERO SECTION */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-8 relative group cursor-pointer overflow-hidden border border-neon-pink/30"
          >
            <img 
              src="https://picsum.photos/seed/cyberpunk1/1200/800" 
              alt="Hero" 
              className="w-full h-[500px] object-cover transition-transform duration-700 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-cyber-black via-cyber-black/40 to-transparent" />
            <div className="absolute bottom-0 left-0 p-8 space-y-4">
              <span className="px-3 py-1 bg-neon-pink text-black text-xs font-display font-bold uppercase">Destacado</span>
              <h2 className="text-4xl md:text-6xl font-bold leading-tight">
                EL FUTURO DEL <span className="text-neon-pink neon-text-pink">GAMING</span> YA ESTÁ AQUÍ
              </h2>
              <p className="text-white/70 max-w-xl text-sm md:text-base">
                Analizamos la nueva generación de hardware neural que promete cambiar la forma en que experimentamos la realidad virtual.
              </p>
              <NeonButton>Leer Reportaje</NeonButton>
            </div>
          </motion.div>

          <div className="lg:col-span-4 flex flex-col gap-6">
            {[
              { title: "Dune 3: Rumores de Producción", cat: "Cine", img: "https://picsum.photos/seed/dune/600/400" },
              { title: "The Last of Us S3: Nuevos Detalles", cat: "Series", img: "https://picsum.photos/seed/tlou/600/400" }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.2 }}
                className="flex-1 relative group cursor-pointer overflow-hidden border border-white/10"
              >
                <img src={item.img} alt={item.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-cyber-black to-transparent" />
                <div className="absolute bottom-0 left-0 p-6">
                  <span className="text-neon-cyan text-[10px] font-display uppercase">{item.cat}</span>
                  <h3 className="text-xl font-bold group-hover:text-neon-cyan transition-colors">{item.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* TRENDING FEED */}
        <section className="space-y-8">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <h2 className="text-2xl flex items-center gap-3">
              <TrendingUp className="text-neon-cyan" /> TENDENCIAS <span className="text-neon-cyan">AHORA</span>
            </h2>
            <a href="#" className="text-xs font-display text-white/40 hover:text-white flex items-center gap-1">
              VER TODO <ChevronRight size={14} />
            </a>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <PostCard 
              title="Cyberpunk 2077: El Parche Final" 
              category="Videojuegos" 
              image="https://picsum.photos/seed/cp77/600/400" 
            />
            <PostCard 
              title="Review: Joker 2 - ¿Obra Maestra o Caos?" 
              category="Reviews" 
              image="https://picsum.photos/seed/joker/600/400"
              isReview
              score={85}
            />
            <PostCard 
              title="Nvidia RTX 6090: Primeras Pruebas" 
              category="Tech" 
              image="https://picsum.photos/seed/gpu/600/400" 
            />
            <PostCard 
              title="House of the Dragon: Final de Temporada" 
              category="Series" 
              image="https://picsum.photos/seed/hotd/600/400" 
            />
          </div>
        </section>

        {/* NEWSLETTER CTA */}
        <section className="relative py-16 px-8 border-2 border-neon-pink shadow-[0_0_30px_rgba(255,0,255,0.2)] overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Mail size={200} />
          </div>
          <div className="relative z-10 max-w-2xl space-y-6">
            <h2 className="text-4xl font-bold">ÚNETE A LA <span className="text-neon-pink">RED NEURAL</span></h2>
            <p className="text-white/60">
              Recibe las últimas noticias geek, reviews exclusivas y ofertas de la Matrix directamente en tu terminal.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <input 
                type="email" 
                placeholder="TU_EMAIL@CYBER.NET"
                className="flex-1 bg-white/5 border border-white/20 px-6 py-3 outline-none focus:border-neon-pink transition-colors font-mono"
              />
              <NeonButton variant="pink">Sincronizar</NeonButton>
            </div>
          </div>
        </section>

        {/* LATEST REVIEWS GRID */}
        <section className="space-y-8">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <h2 className="text-2xl flex items-center gap-3">
              <Zap className="text-neon-green" /> ÚLTIMAS <span className="text-neon-green">REVIEWS</span>
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <PostCard 
              title="Star Wars: Outlaws - Libertad Galáctica" 
              category="Videojuegos" 
              image="https://picsum.photos/seed/sw/600/400" 
              isReview
              score={72}
            />
            <PostCard 
              title="Alien: Romulus - Terror en el Vacío" 
              category="Cine" 
              image="https://picsum.photos/seed/alien/600/400" 
              isReview
              score={94}
            />
            <PostCard 
              title="Steam Deck 2: ¿Vale la pena?" 
              category="Tech" 
              image="https://picsum.photos/seed/deck/600/400" 
              isReview
              score={88}
            />
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 py-12 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-neon-pink rounded-sm flex items-center justify-center rotate-45">
                <span className="text-black font-bold -rotate-45 text-sm">CI</span>
              </div>
              <h2 className="text-xl font-bold tracking-tighter">
                CIn<span className="text-neon-pink">experto</span>
              </h2>
            </div>
            <p className="text-white/40 text-xs leading-relaxed">
              La fuente definitiva de entretenimiento digital. Noticias, reviews y cultura geek con una perspectiva radical.
            </p>
          </div>
          
          {["Contenido", "Legal", "Redes"].map((col, i) => (
            <div key={i} className="space-y-4">
              <h4 className="text-sm font-display text-neon-cyan uppercase">{col}</h4>
              <ul className="space-y-2 text-xs text-white/40 font-display">
                <li><a href="#" className="hover:text-white transition-colors">Enlace 01</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Enlace 02</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Enlace 03</a></li>
              </ul>
            </div>
          ))}
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/5 text-center text-[10px] text-white/20 font-display uppercase tracking-[0.2em]">
          © 2026 CINEXPERTO // TODOS LOS DERECHOS RESERVADOS // SYSTEM_STATUS: ONLINE
        </div>
      </footer>

      {/* MOBILE SPIRAL MENU */}
      <SpiralMenu />
    </div>
  );
}
