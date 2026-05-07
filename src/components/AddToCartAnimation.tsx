import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart } from 'lucide-react';

interface FlyItem {
  id: string;
  startX: number;
  startY: number;
}

export const useCartAnimation = () => {
  const [animations, setAnimations] = useState<FlyItem[]>([]);
  
  const trigger = (x: number, y: number) => {
    const id = Math.random().toString(36);
    setAnimations(prev => [...prev, { id, startX: x, startY: y }]);
    setTimeout(() => {
      setAnimations(prev => prev.filter(a => a.id !== id));
    }, 1000);
  };

  return { animations, trigger };
};

export default function AddToCartAnimation({ animations }: { animations: FlyItem[] }) {
  const [cartPos, setCartPos] = useState({ x: 0, y: 0 });

  const updatePos = () => {
    // Find all potential cart icons
    const mobileIcon = document.getElementById('cart-icon-mobile');
    const desktopIcon = document.getElementById('cart-icon-desktop');
    
    let cartIcon = null;
    
    // Determine which one is actually visible
    if (window.innerWidth < 768) {
      cartIcon = mobileIcon || desktopIcon;
    } else {
      cartIcon = desktopIcon || mobileIcon;
    }

    if (cartIcon) {
      const rect = cartIcon.getBoundingClientRect();
      const newPos = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
      setCartPos(newPos);
      return newPos;
    }
    return { x: window.innerWidth - 50, y: 50 }; // Fallback
  };

  useEffect(() => {
    updatePos();
    window.addEventListener('resize', updatePos);
    return () => window.removeEventListener('resize', updatePos);
  }, []);

  // Update position whenever animations array changes to ensure target is fresh
  useEffect(() => {
    if (animations.length > 0) {
      updatePos();
    }
  }, [animations.length]);

  return (
    <div className="fixed inset-0 pointer-events-none z-[100]">
      <AnimatePresence>
        {animations.map(anim => (
          <motion.div
            key={anim.id}
            initial={{ 
              x: anim.startX, 
              y: anim.startY, 
              scale: 1,
              opacity: 1,
              rotate: 0,
              z: 0
            }}
            animate={{ 
              x: cartPos.x, 
              y: cartPos.y, 
              scale: 0.2,
              opacity: 0,
              rotate: 360,
              z: 100
            }}
            transition={{ 
              duration: 0.8, 
              ease: [0.34, 1.56, 0.64, 1] 
            }}
            className="absolute -translate-x-1/2 -translate-y-1/2"
          >
            <div className="w-12 h-12 bg-green-500 rounded-2xl flex items-center justify-center text-black shadow-2xl shadow-green-500/50">
              <ShoppingCart size={24} />
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
