import { useState } from 'react';
import { motion } from 'motion/react';
import { CATEGORIES } from '../constants';
import { cn } from '../lib/utils';
import { useLocationStore } from '../store';
import Category3DIcon from './Category3DIcon';

export default function CategoryGrid() {
  const { selectedCategory, setSelectedCategory } = useLocationStore();
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <div id="categories" className="py-16 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-3xl font-black text-slate-900 mb-2 uppercase tracking-tighter">Shop by Category</h2>
            <p className="text-slate-400 font-medium uppercase text-xs tracking-widest leading-relaxed">Explore our wide range of fresh products</p>
          </div>
          <button 
            onClick={() => setSelectedCategory(null)}
            className="text-green-600 font-black text-xs uppercase tracking-[0.2em] hover:opacity-70 transition-opacity"
          >
            View All
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-6">
          {CATEGORIES.map((cat, idx) => {
            const isActive = selectedCategory === cat.id;
            
            return (
              <motion.button
                key={cat.id}
                initial={{ opacity: 0, y: 50, rotateX: 15 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ 
                  duration: 0.8, 
                  delay: idx * 0.05,
                  ease: [0.22, 1, 0.36, 1] 
                }}
                whileHover={{ 
                  y: -10,
                  rotateY: 10,
                  scale: 1.05,
                  transition: { duration: 0.4 }
                }}
                onClick={() => {
                  setSelectedCategory(cat.id);
                  document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
                }}
                onMouseEnter={() => setHoveredId(cat.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="group relative h-56 rounded-[40px] overflow-hidden preserve-3d"
              >
                <div className={cn(
                  "absolute inset-0 bg-gradient-to-br transition-opacity", 
                  cat.color,
                  isActive ? "opacity-30" : "opacity-5 group-hover:opacity-15"
                )} />
                <div className={cn(
                  "absolute inset-0 bg-white border rounded-[40px] transition-all",
                  isActive ? "border-green-400/50 shadow-2xl shadow-green-200" : "border-slate-50 group-hover:border-slate-200 shadow-xl shadow-slate-100"
                )} />
                
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 gap-6">
                  <div className={cn(
                    "transition-transform group-hover:scale-125 duration-500 drop-shadow-2xl",
                    isActive && "scale-125"
                  )}>
                    <Category3DIcon 
                      categoryId={cat.id} 
                      active={isActive} 
                      hovered={hoveredId === cat.id} 
                    />
                  </div>
                  <span className={cn(
                    "text-[10px] font-black uppercase tracking-[0.2em] text-center leading-tight transition-colors",
                    isActive ? "text-green-600" : "text-slate-400 group-hover:text-slate-900"
                  )}>
                    {cat.name}
                  </span>
                </div>
                {isActive && (
                  <div className="absolute top-6 right-6 w-2 h-2 bg-green-500 rounded-full shadow-[0_0_10px_rgba(34,197,94,0.5)] animate-pulse" />
                )}
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
