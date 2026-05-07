/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategoryGrid from './components/CategoryGrid';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import MapPicker from './components/MapPicker';
import LoginModal from './components/LoginModal';
import QuickView from './components/QuickView';
import FirebaseProvider from './components/FirebaseProvider';
import Sidebar from './components/admin/Sidebar';
import AdminDashboard from './components/admin/Dashboard';
import AdminProducts from './components/admin/Products';
import AdminOrders from './components/admin/Orders';
import { ShoppingBag, Star, ShieldCheck, Truck, LayoutDashboard, MapPin, ShoppingCart, User } from 'lucide-react';
import { useAuthStore, useLocationStore } from './store';

import { auth } from './lib/firebase';
import { signOut } from 'firebase/auth';

import Background3D from './components/Background3D';
import AddToCartAnimation, { useCartAnimation } from './components/AddToCartAnimation';

import OrderTracking from './components/OrderTracking';

function ClientStore() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLocationOpen, setIsLocationOpen] = useState(false);
  const { animations, trigger } = useCartAnimation();
  const { isAuthenticated, isLoginModalOpen, setLoginModalOpen } = useAuthStore();
  const { activeOrderId, setActiveOrderId } = useLocationStore();

  useEffect(() => {
    const handleTrigger = (e: any) => {
      trigger(e.detail.x, e.detail.y);
    };
    window.addEventListener('trigger-cart-anim', handleTrigger);
    return () => window.removeEventListener('trigger-cart-anim', handleTrigger);
  }, [trigger]);

  return (
    <div className="min-h-screen bg-[#fdfdfd] selection:bg-green-500/20 overflow-x-hidden">
      <Background3D />
      <AddToCartAnimation animations={animations} />

      <Navbar 
        onCartOpen={() => setIsCartOpen(true)} 
        onLocationOpen={() => setIsLocationOpen(true)}
        onLoginOpen={() => setLoginModalOpen(true)}
      />
      
      <main>
        <Hero />
        
        <div className="py-12 border-y border-slate-100 bg-slate-50/50">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-green-500/10 flex items-center justify-center text-green-500 shadow-sm shadow-green-200">
                  <Star size={24} />
                </div>
                <div>
                  <div className="text-slate-900 font-bold text-sm">Top Quality</div>
                  <div className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">Organic Certified</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-500 shadow-sm shadow-blue-200">
                  <Truck size={24} />
                </div>
                <div>
                  <div className="text-slate-900 font-bold text-sm">Fast Delivery</div>
                  <div className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">Under 15 Mins</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-500 shadow-sm shadow-amber-200">
                  <ShoppingBag size={24} />
                </div>
                <div>
                  <div className="text-slate-900 font-bold text-sm">Wide Variety</div>
                  <div className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">10,000+ Items</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 shadow-sm shadow-emerald-200">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <div className="text-slate-900 font-bold text-sm">Secure Pay</div>
                  <div className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">Encrypted</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <CategoryGrid />
        
        <section className="px-4 md:px-8 mb-16">
          <div className="max-w-7xl mx-auto">
            <div className="relative rounded-[40px] overflow-hidden bg-gradient-to-br from-green-400 via-green-500 to-emerald-600 p-8 md:p-16 flex flex-col md:flex-row items-center gap-12 shadow-2xl shadow-green-200">
               <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }} />
               <div className="relative z-10 flex-1 text-center md:text-left">
                 <h2 className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight">
                    Get extra 20% off <br /> on your first order
                 </h2>
                 <p className="text-green-50/90 text-lg mb-8 font-medium">Use code <span className="text-green-600 bg-white px-3 py-1 rounded-xl font-black tracking-widest shadow-lg">FIRST20</span></p>
                 <button 
                   onClick={() => {
                     document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
                   }}
                   className="px-12 py-5 bg-slate-900 text-white rounded-2xl font-black hover:scale-105 hover:bg-slate-800 transition-all shadow-xl"
                 >
                   Claim Offer
                 </button>
               </div>
               <div className="relative z-10 w-full md:w-1/3 aspect-square bg-white/20 backdrop-blur-2xl rounded-full flex items-center justify-center border border-white/30 shadow-2xl">
                  <div className="text-center">
                    <div className="text-8xl font-black text-white drop-shadow-lg">20%</div>
                    <div className="text-sm font-bold text-white/80 tracking-widest uppercase">Discount</div>
                  </div>
               </div>
            </div>
          </div>
        </section>

        <ProductList />

        <footer className="py-20 border-t border-slate-100 bg-slate-50/50 px-4 md:px-8">
           <div className="max-w-7xl mx-auto">
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12">
                <div className="col-span-2">
                  <div className="text-2xl font-black bg-gradient-to-r from-green-600 to-emerald-700 bg-clip-text text-transparent mb-6 tracking-tighter">
                    QUICKGROCE
                  </div>
                  <p className="text-slate-500 text-sm leading-relaxed max-w-sm mb-8">
                    Your luxury quick-commerce partner. Freshness delivered in under 15 minutes. Shop the widest range of premium groceries.
                  </p>
                </div>
                
                <div>
                  <h4 className="text-slate-900 font-bold mb-6 text-sm uppercase tracking-widest">Admin Portal</h4>
                  <Link to="/admin/dashboard" className="text-green-600 font-black text-sm flex items-center gap-2 hover:opacity-80 transition-opacity">
                    <LayoutDashboard size={16} /> Open Dashboard
                  </Link>
                </div>
              </div>
           </div>
        </footer>
      </main>

      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      <MapPicker isOpen={isLocationOpen} onClose={() => setIsLocationOpen(false)} />
      <LoginModal isOpen={isLoginModalOpen} onClose={() => setLoginModalOpen(false)} />
      <QuickView />
      <OrderTracking />

      {/* Bottom Sticky Nav for Mobile */}
      <div className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-sm">
        <div className="glass rounded-[32px] p-2 flex items-center justify-around shadow-2xl border border-white/10">
          <button onClick={() => setIsLocationOpen(true)} className="p-3 text-green-400 flex flex-col items-center gap-1">
            <MapPin size={22} />
            <span className="text-[8px] font-black uppercase">Locate</span>
          </button>
          {activeOrderId ? (
            <button onClick={() => setActiveOrderId(activeOrderId)} className="p-3 text-green-500 relative flex flex-col items-center gap-1">
              <Truck size={22} className="animate-bounce" />
              <span className="text-[8px] font-black uppercase">Track</span>
            </button>
          ) : (
            <button onClick={() => {
              if (isAuthenticated) {
                if (window.confirm('Do you want to logout?')) signOut(auth);
              } else {
                setLoginModalOpen(true);
              }
            }} className="p-3 text-white/40 hover:text-white relative flex flex-col items-center gap-1">
              <User size={22} className={isAuthenticated ? "text-green-400" : ""} />
              <span className="text-[8px] font-black uppercase">{isAuthenticated ? 'Profile' : 'Login'}</span>
            </button>
          )}
          <button 
            onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
            className="p-4 bg-green-500 text-black rounded-2xl shadow-lg -translate-y-6 flex items-center justify-center transition-transform active:scale-90"
          >
            <ShoppingBag size={28} />
          </button>
          <button id="cart-icon-mobile" onClick={() => setIsCartOpen(true)} className="p-3 text-white/40 hover:text-white relative flex flex-col items-center gap-1">
            <ShoppingCart size={22} />
            <span className="text-[8px] font-black uppercase">Cart</span>
          </button>
        </div>
      </div>
    </div>
  );
}

function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-[#0a0a0a]">
      <Sidebar />
      <main className="flex-1 overflow-y-auto bg-gradient-to-br from-black to-[#111]">
        {children}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <FirebaseProvider>
        <Routes>
          <Route path="/" element={<ClientStore />} />
          <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="/admin/dashboard" element={<AdminLayout><AdminDashboard /></AdminLayout>} />
          <Route path="/admin/products" element={<AdminLayout><AdminProducts /></AdminLayout>} />
          <Route path="/admin/orders" element={<AdminLayout><AdminOrders /></AdminLayout>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </FirebaseProvider>
    </Router>
  );
}
