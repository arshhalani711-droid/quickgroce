import { useState, useEffect, useMemo } from 'react';
import { ShoppingCart, Search, MapPin, ChevronDown, User, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useCartStore, useLocationStore, useAuthStore } from '../store';
import { PRODUCTS } from '../constants';
import { cn } from '../lib/utils';
import LoginModal from './LoginModal';
import Fuse from 'fuse.js';

import { auth } from '../lib/firebase';
import { signOut } from 'firebase/auth';

export default function Navbar({ 
  onCartOpen, 
  onLocationOpen,
  onLoginOpen 
}: { 
  onCartOpen: () => void, 
  onLocationOpen: () => void,
  onLoginOpen: () => void
}) {
  const [isScrolled, setIsScrolled] = useState(false);
  const cartItems = useCartStore((state) => state.items);
  const itemCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const { address, searchQuery, setSearchQuery } = useLocationStore();
  const { user, isAuthenticated, logout } = useAuthStore();
  const { activeOrderId, setActiveOrderId } = useLocationStore();

  const fuse = useMemo(() => new Fuse(PRODUCTS, {
    keys: [
      { name: 'name', weight: 1.0 },
      { name: 'category', weight: 0.7 },
      { name: 'tags', weight: 0.5 },
      { name: 'description', weight: 0.3 }
    ],
    threshold: 0.4,
    distance: 100,
    ignoreLocation: true
  }), []);

  const suggestions = useMemo(() => {
    if (searchQuery.length < 2) return [];
    return fuse.search(searchQuery).map(result => result.item).slice(0, 5);
  }, [searchQuery, fuse]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 md:px-8",
      isScrolled ? "bg-white/90 backdrop-blur-xl py-3 border-b border-slate-100 shadow-sm" : "bg-transparent py-5"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center gap-8">
          <a href="/" className="text-2xl font-black bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 bg-clip-text text-transparent tracking-tighter">
            QUICKGROCE
          </a>

          {/* Location Picker */}
          <button 
            onClick={onLocationOpen}
            className="flex flex-col items-start hover:opacity-80 transition-opacity"
          >
            <div className="flex items-center gap-1 text-[10px] font-bold text-green-600 uppercase tracking-widest">
              <MapPin size={12} />
              <span className="hidden sm:inline text-[8px] md:text-[10px]">Delivering to</span>
            </div>
            <div className="flex items-center gap-1 text-xs md:text-sm font-medium text-slate-900 max-w-[120px] md:max-w-none">
              <span className="truncate">{address}</span>
              <ChevronDown size={14} className="text-slate-400 shrink-0" />
            </div>
          </button>
        </div>

        {/* Search Bar - Hidden on mobile, shown on desktop */}
        <div className="flex-1 max-w-2xl relative group hidden md:block text-slate-400">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none group-focus-within:text-green-600 transition-colors">
            <Search size={18} />
          </div>
          <input 
            type="text" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            placeholder="Search 'milk', 'organic mango', 'truffle chips'..." 
            className="w-full bg-slate-100 border border-transparent rounded-2xl py-3 pl-12 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-green-400/20 focus:border-green-500/30 focus:bg-white transition-all shadow-inner"
          />
          <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
             <kbd className="hidden md:inline-flex items-center gap-1 px-2 py-0.5 rounded border border-slate-200 bg-white text-[10px] text-slate-400 font-mono">
              <span>⌘</span>K
            </kbd>
          </div>

          {/* Suggestions Dropdown */}
          <AnimatePresence>
            {searchQuery.length >= 2 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute top-full left-0 right-0 mt-3 bg-white border border-slate-100 rounded-[32px] p-4 shadow-2xl z-[60] backdrop-blur-xl"
              >
                <div className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-4 ml-2">Smart Suggestions</div>
                <div className="space-y-1">
                  {suggestions.map(product => (
                    <button
                      key={product.id}
                      onClick={() => {
                        setSearchQuery(product.name);
                        setTimeout(() => {
                          document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
                        }, 100);
                      }}
                      className="w-full flex items-center gap-4 p-3 rounded-2xl hover:bg-slate-50 transition-all group/item text-left border border-transparent hover:border-slate-100"
                    >
                      <div className="w-12 h-12 rounded-xl overflow-hidden bg-slate-50 shrink-0 border border-slate-100">
                        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1">
                        <p className="text-slate-900 font-bold text-sm group-hover/item:text-green-600 transition-colors uppercase tracking-tight">{product.name}</p>
                        <p className="text-slate-400 text-[10px] uppercase font-black tracking-widest">{product.category.replace('-', ' & ')}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-slate-900 font-black text-sm">₹{product.price}</p>
                        <p className="text-[10px] text-green-500 font-bold uppercase">{product.timeEstimate}</p>
                      </div>
                    </button>
                  ))}
                  {suggestions.length === 0 && (
                    <div className="py-8 text-center">
                      <p className="text-slate-300 text-xs font-bold uppercase tracking-widest">No matching products found</p>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 md:gap-4">
          {activeOrderId && (
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={() => setActiveOrderId(activeOrderId)}
              className="hidden lg:flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-800 transition-all shadow-xl shadow-slate-200"
            >
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              Track Order
            </motion.button>
          )}

          {isAuthenticated ? (
            <div className="flex items-center gap-2">
              <div className="hidden lg:flex flex-col items-end mr-2">
                <span className="text-slate-400 text-[10px] font-black uppercase tracking-widest">Welcome,</span>
                <span className="text-green-600 text-sm font-bold truncate max-w-[120px]">{user?.name}</span>
              </div>
              <button 
                onClick={() => signOut(auth)}
                className="p-3 rounded-2xl bg-slate-100 text-slate-400 hover:bg-red-50 hover:text-red-500 transition-all group"
                title="Logout"
              >
                <LogOut size={20} />
              </button>
            </div>
          ) : (
            <button 
              onClick={onLoginOpen}
              className="p-3 rounded-2xl bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-900 transition-all flex items-center gap-2"
            >
              <User size={20} />
              <span className="hidden lg:inline text-xs font-bold uppercase tracking-widest">Login</span>
            </button>
          )}
          
          <motion.button 
            id="cart-icon-desktop"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onCartOpen}
            className="bg-green-500 hover:bg-green-400 text-white px-4 md:px-6 py-3 rounded-2xl font-black flex items-center gap-3 relative transition-colors shadow-lg shadow-green-500/20"
          >
            <ShoppingCart size={20} />
            <span className="hidden md:inline text-sm uppercase tracking-widest">Cart</span>
            {itemCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-slate-900 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center border-2 border-green-500 font-black">
                {itemCount}
              </span>
            )}
          </motion.button>
        </div>
      </div>

      {/* Mobile Search Bar - Visible only on mobile */}
      <div className="md:hidden mt-3 px-4">
        <div className="relative group">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-slate-400 focus-within:text-green-500">
            <Search size={18} />
          </div>
          <input 
            type="text" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search groceries..." 
            className="w-full bg-slate-100 border border-transparent rounded-xl py-3 pl-12 pr-4 text-xs text-slate-900 focus:outline-none focus:bg-white focus:ring-2 focus:ring-green-400/20 shadow-inner"
          />
          {/* Suggestions Dropdown for Mobile */}
            <AnimatePresence>
            {searchQuery.length >= 2 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="absolute top-full left-0 right-0 mt-2 bg-white border border-slate-100 rounded-2xl p-2 shadow-2xl z-[60] backdrop-blur-xl"
              >
                {suggestions.slice(0, 3).map(product => (
                  <button
                    key={product.id}
                    onClick={() => {
                      setSearchQuery(product.name);
                      document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-slate-50 transition-all text-left"
                  >
                    <div className="w-10 h-10 rounded-lg overflow-hidden bg-slate-100 shrink-0 border border-slate-200">
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-slate-900 font-bold text-xs truncate">{product.name}</p>
                      <p className="text-green-600 font-black text-[10px] uppercase">₹{product.price}</p>
                    </div>
                  </button>
                ))}
                {suggestions.length === 0 && (
                  <div className="py-4 text-center">
                    <p className="text-slate-300 text-[10px] font-bold uppercase tracking-widest">No results</p>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </nav>
  );
}
