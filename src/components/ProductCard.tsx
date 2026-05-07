import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Clock, Star, Eye } from 'lucide-react';
import { Product } from '../constants';
import { useCartStore, useLocationStore } from '../store';
import { cn } from '../lib/utils';

import RatingBadge from './RatingBadge';

export default function ProductCard({ product }: { product: Product, key?: React.Key }) {
  const addItem = useCartStore((state) => state.addItem);
  const setQuickViewProduct = useLocationStore((state) => state.setQuickViewProduct);
  const [isAdding, setIsAdding] = useState(false);
  const [showAddedMessage, setShowAddedMessage] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    console.log('ProductCard: handleAdd called for', product.name);
    setIsAdding(true);
    addItem(product);
    
    // Trigger animation
    const rect = e.currentTarget.getBoundingClientRect();
    window.dispatchEvent(new CustomEvent('trigger-cart-anim', { 
      detail: { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 } 
    }));

    setTimeout(() => setIsAdding(false), 800);
    setTimeout(() => setShowAddedMessage(true), 200);
    setTimeout(() => setShowAddedMessage(false), 2200);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateX: 10 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true }}
      whileHover={{ 
        y: -12,
        rotateX: -2,
        rotateY: 2,
        scale: 1.04,
        boxShadow: "0 40px 80px -20px rgba(0, 0, 0, 0.1), 0 0 40px rgba(34, 197, 94, 0.1)",
        transition: { type: "spring", stiffness: 300, damping: 20 }
      }}
      onClick={() => setQuickViewProduct(product)}
      className="group bg-white border border-slate-100 rounded-[40px] overflow-hidden hover:border-green-500/20 shadow-xl shadow-slate-200/40 transition-all cursor-pointer flex flex-col relative preserve-3d"
    >
      <div className="relative aspect-square overflow-hidden bg-slate-50 shrink-0">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
          loading="lazy"
        />
        
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {product.discount && (
            <div className="bg-green-500 text-white text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest shadow-lg shadow-green-500/20">
              Sale {product.discount} OFF
            </div>
          )}
          {product.isNew && (
            <div className="bg-blue-500 text-white text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest shadow-lg shadow-blue-500/20">
              New
            </div>
          )}
          {(product.bestSeller || product.isPopular) && (
            <div className="bg-indigo-500 text-white text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest shadow-lg shadow-indigo-500/20">
              {product.bestSeller ? 'Best Seller' : 'Popular'}
            </div>
          )}
        </div>

        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-1.5 text-[10px] text-slate-900 font-black uppercase tracking-widest border border-slate-200 shadow-sm">
          <Clock size={12} className="text-green-500" />
          <span>{product.timeEstimate}</span>
        </div>

        {/* Quick View Button */}
        <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <div className="p-4 bg-white shadow-2xl rounded-full border border-slate-100 text-green-500 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
            <Eye size={24} />
          </div>
        </div>
      </div>

      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-slate-900 font-black text-lg leading-tight group-hover:text-green-600 transition-colors line-clamp-1">
            {product.name}
          </h3>
          <RatingBadge productId={product.id} initialRating={product.rating} initialReviews={product.reviews} />
        </div>
        
        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-6">
          {product.unit}
        </div>

        <div className="flex items-center justify-between mt-auto">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-slate-900 tracking-tighter">₹{product.price}</span>
            {product.originalPrice && (
              <span className="text-sm text-slate-300 line-through font-bold">₹{product.originalPrice}</span>
            )}
          </div>

          <div className="relative">
            <AnimatePresence>
              {showAddedMessage && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.5, x: "-50%" }}
                  animate={{ opacity: 1, y: -45, scale: 1, x: "-50%" }}
                  exit={{ opacity: 0, scale: 0.5, y: -60, x: "-50%" }}
                  className="absolute left-1/2 bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full whitespace-nowrap pointer-events-none shadow-xl z-20"
                >
                  Item Added!
                  <div className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-slate-900" />
                </motion.div>
              )}
            </AnimatePresence>
            
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleAdd}
              className={cn(
                "w-12 h-12 rounded-2xl flex items-center justify-center transition-all shadow-xl",
                isAdding 
                  ? "bg-green-500 text-white shadow-green-500/40" 
                  : "bg-slate-100 text-slate-400 hover:bg-green-500 hover:text-white border border-slate-200"
              )}
            >
              <AnimatePresence mode="wait">
                {isAdding ? (
                  <motion.span
                    key="check"
                    initial={{ scale: 0, rotate: -45 }}
                    animate={{ scale: 1, rotate: 0 }}
                    className="font-black"
                  >
                    ✓
                  </motion.span>
                ) : (
                  <motion.div
                    key="plus"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                  >
                    <Plus size={20} />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
