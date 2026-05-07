import { motion, AnimatePresence } from 'motion/react';
import { X, ShoppingBag, Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
import { useCartStore, useAdminStore, useLocationStore } from '../store';

export default function Cart({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { items, updateQuantity, totalPrice, clearCart } = useCartStore();
  const { addOrder } = useAdminStore();
  const { address, setActiveOrderId } = useLocationStore();
  const total = totalPrice();

  const handleCheckout = () => {
    const orderId = `ORD-${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`;
    const newOrder = {
      id: orderId,
      items: [...items],
      total,
      status: 'out-for-delivery' as const,
      customerName: 'Current User',
      customerEmail: 'user@example.com',
      address: address,
      timestamp: new Date()
    };
    addOrder(newOrder);
    clearCart();
    setActiveOrderId(orderId);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white border-l border-slate-100 z-[70] shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-white/90 backdrop-blur-xl sticky top-0 z-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-500/10 rounded-xl flex items-center justify-center text-green-600">
                  <ShoppingBag size={20} />
                </div>
                <div>
                  <h3 className="text-slate-900 font-black">My Cart</h3>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{items.length} Items</p>
                </div>
              </div>
              <button 
                onClick={onClose}
                className="p-2 bg-slate-100 hover:bg-slate-200 rounded-xl text-slate-400 hover:text-slate-900 transition-all"
              >
                <X size={20} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center text-slate-200 mb-6">
                    <ShoppingBag size={40} />
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 mb-2">Your cart is empty</h4>
                  <p className="text-slate-400 text-sm max-w-[200px]">Looks like you haven't added anything yet.</p>
                </div>
              ) : (
                items.map((item) => (
                  <motion.div 
                    layout
                    key={item.id}
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-20 h-20 rounded-2xl overflow-hidden bg-slate-50 border border-slate-100">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-slate-900 font-bold text-sm truncate mb-1">{item.name}</h4>
                      <p className="text-slate-400 text-[10px] font-bold uppercase mb-2">{item.unit}</p>
                      <div className="flex items-center justify-between">
                         <div className="text-slate-900 font-black text-sm">₹{item.price * item.quantity}</div>
                         <div className="flex items-center gap-1 bg-slate-50 rounded-xl p-1 border border-slate-100">
                            <button 
                              onClick={() => updateQuantity(item.id, -1)}
                              className="p-1 text-slate-400 hover:text-slate-900 hover:bg-white rounded-lg transition-all"
                            >
                              <Minus size={14} />
                            </button>
                            <span className="w-6 text-center text-xs font-black text-slate-900">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.id, 1)}
                              className="p-1 text-slate-400 hover:text-slate-900 hover:bg-white rounded-lg transition-all"
                            >
                              <Plus size={14} />
                            </button>
                         </div>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-6 border-t border-slate-100 bg-white/90 backdrop-blur-xl">
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400 font-medium">Subtotal</span>
                    <span className="text-slate-900 font-bold">₹{total}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400 font-medium">Delivery Fee</span>
                    <span className="text-green-600 font-bold uppercase text-[10px] tracking-widest">FREE</span>
                  </div>
                  <div className="pt-3 border-t border-slate-100 flex justify-between">
                    <span className="text-slate-900 text-lg font-black tracking-tight">Total</span>
                    <span className="text-slate-900 text-lg font-black tracking-tight">₹{total}</span>
                  </div>
                </div>
                <button 
                  onClick={handleCheckout}
                  className="w-full h-16 bg-green-500 hover:bg-green-600 text-white rounded-2xl font-black text-lg flex items-center justify-center gap-3 shadow-xl shadow-green-500/20 transition-all"
                >
                  Place Order <ArrowRight size={20} />
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
