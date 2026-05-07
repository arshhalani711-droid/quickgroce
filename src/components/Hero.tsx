import { motion } from 'motion/react';
import { ArrowRight, Zap } from 'lucide-react';
import ThreeHero from './ThreeHero';

export default function Hero() {
  return (
    <div className="relative pt-32 pb-24 overflow-hidden px-4 md:px-8 bg-gradient-to-b from-green-50/50 via-yellow-50/30 to-transparent">
      {/* Dynamic Blobs */}
      <div className="absolute top-20 right-[-10%] w-[40%] h-[40%] bg-yellow-200/40 rounded-full blur-[120px] -z-10 animate-pulse" />
      <div className="absolute top-40 left-[-5%] w-[30%] h-[30%] bg-green-200/30 rounded-full blur-[100px] -z-10" />
      <div className="absolute bottom-0 right-1/4 w-[25%] h-[25%] bg-emerald-200/20 rounded-full blur-[80px] -z-10" />

      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-xl shadow-green-100 border border-green-100 text-green-600 text-xs font-black uppercase tracking-widest mb-8">
              <Zap size={14} className="fill-green-500" />
              <span>Next Generation Grocery Experience</span>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-black text-slate-900 leading-[0.9] mb-8 tracking-tighter">
              FRESH <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-500 via-emerald-500 to-green-600">FUTURE</span> <br />
              GROCERIES
            </h1>
            
            <p className="text-xl text-slate-500 max-w-lg mb-12 leading-relaxed font-medium">
              Elevating grocery shopping with immersive technology and premium fresh produce delivered in under 15 minutes.
            </p>

            <div className="flex flex-wrap gap-4">
              <motion.button 
                whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(34, 197, 94, 0.3)" }}
                whileTap={{ scale: 0.95 }}
                onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-10 py-5 bg-green-500 rounded-2xl text-white font-black flex items-center gap-3 shadow-xl shadow-green-500/20 text-sm uppercase tracking-widest"
              >
                Shop Now <ArrowRight size={20} />
              </motion.button>
              
              <button 
                onClick={() => document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-10 py-5 bg-white hover:bg-slate-50 rounded-2xl text-slate-900 font-black transition-all border border-slate-200 text-sm uppercase tracking-widest shadow-lg shadow-slate-100"
              >
                Browse Catalog
              </button>
            </div>
          </motion.div>

          <motion.div
             initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
             animate={{ opacity: 1, scale: 1, rotate: 0 }}
             transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
             className="relative h-[500px] lg:h-[700px] pointer-events-none"
          >
            <ThreeHero />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
