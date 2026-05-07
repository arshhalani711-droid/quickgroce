import React from 'react';
import { motion } from 'motion/react';
import { SlidersHorizontal, ChevronDown } from 'lucide-react';
import { useLocationStore } from '../store';
import { cn } from '../lib/utils';

const SORT_OPTIONS = [
  { id: 'popularity', label: 'Popularity' },
  { id: 'newest', label: 'Newest' },
  { id: 'price-low', label: 'Price: Low to High' },
  { id: 'price-high', label: 'Price: High to Low' },
] as const;

export default function Filters() {
  const { sortBy, setSortBy, priceRange, setPriceRange, selectedTag, setSelectedTag } = useLocationStore();

  return (
    <div className="flex flex-wrap items-center gap-4 mb-8">
      {/* Price Range */}
      <div className="flex items-center gap-3 px-4 py-2 bg-slate-50 border border-slate-100 rounded-2xl shadow-sm">
        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Price Range</span>
        <div className="flex items-center gap-2">
          <input 
            type="range" 
            min="0" 
            max="1000" 
            step="50"
            value={priceRange[1]}
            onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
            className="w-24 h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-green-500"
          />
          <span className="text-xs font-bold text-slate-700 min-w-[60px]">Up to ₹{priceRange[1]}</span>
        </div>
      </div>

      {/* Sort Dropdown */}
      <div className="relative group">
        <div className="flex items-center gap-2 px-4 py-2 bg-slate-50 border border-slate-100 rounded-2xl cursor-pointer hover:bg-white hover:border-green-500/20 shadow-sm transition-all">
          <SlidersHorizontal size={14} className="text-green-500" />
          <span className="text-xs font-bold text-slate-700">
            Sort: {SORT_OPTIONS.find(opt => opt.id === sortBy)?.label}
          </span>
          <ChevronDown size={14} className="text-slate-400" />
        </div>

        <div className="absolute top-full left-0 mt-2 w-48 bg-white border border-slate-100 rounded-2xl p-2 shadow-2xl opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all z-20">
          {SORT_OPTIONS.map((option) => (
            <button
              key={option.id}
              onClick={() => setSortBy(option.id)}
              className={cn(
                "w-full text-left px-4 py-2 rounded-xl text-xs font-bold transition-all",
                sortBy === option.id 
                  ? "bg-green-500 text-white px-5 shadow-lg shadow-green-200" 
                  : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"
              )}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* Suggested Tags */}
      <div className="flex gap-2">
        {['Organic', 'Best Seller', 'New Arrival', 'Fresh'].map(tag => (
          <button 
            key={tag}
            onClick={() => setSelectedTag(tag)}
            className={cn(
              "px-4 py-2 border rounded-full text-[10px] font-black uppercase tracking-widest transition-all shadow-sm",
              selectedTag === tag
                ? "bg-green-500 text-white border-green-500 shadow-lg shadow-green-100 scale-105"
                : "bg-white border-slate-100 text-slate-400 hover:bg-green-50 hover:border-green-200 hover:text-green-600"
            )}
          >
            {tag}
          </button>
        ))}
      </div>
    </div>
  );
}
