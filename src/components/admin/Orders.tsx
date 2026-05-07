import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Filter, 
  MapPin, 
  Clock, 
  ChevronRight, 
  Phone, 
  Mail,
  Box,
  Truck,
  CheckCircle2,
  MoreVertical
} from 'lucide-react';
import { useAdminStore, OrderStatus } from '../../store';
import { cn } from '../../lib/utils';

export default function AdminOrders() {
  const { orders, updateOrderStatus } = useAdminStore();
  const [activeTab, setActiveTab] = useState<OrderStatus | 'all'>('all');

  const filteredOrders = activeTab === 'all' 
    ? orders 
    : orders.filter(o => o.status === activeTab);

  const statusColors = {
    'pending': 'bg-orange-500/10 text-orange-400',
    'packed': 'bg-blue-500/10 text-blue-400',
    'out-for-delivery': 'bg-purple-500/10 text-purple-400',
    'delivered': 'bg-green-500/10 text-green-400'
  };

  const statusIcons = {
    'pending': Clock,
    'packed': Box,
    'out-for-delivery': Truck,
    'delivered': CheckCircle2
  };

  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-4xl font-black text-white mb-2">Live Orders</h1>
        <p className="text-white/40 font-medium tracking-tight">Monitor and track all incoming requests in real-time.</p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {['all', 'pending', 'packed', 'out-for-delivery', 'delivered'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab as any)}
            className={cn(
              "px-6 py-3 rounded-2xl text-[10px] uppercase font-black tracking-widest transition-all",
              activeTab === tab 
                ? "bg-green-500 text-black shadow-lg shadow-green-500/20" 
                : "bg-white/5 text-white/40 hover:bg-white/10 hover:text-white"
            )}
          >
            {tab.replace(/-/g, ' ')} ({tab === 'all' ? orders.length : orders.filter(o => o.status === tab).length})
          </button>
        ))}
      </div>

      {/* Orders Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredOrders.map((order) => {
            const StatusIcon = statusIcons[order.status];
            return (
              <motion.div
                layout
                key={order.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="glass rounded-[32px] border border-white/5 overflow-hidden"
              >
                <div className="p-8 border-b border-white/5 flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <div className={cn("p-4 rounded-2xl", statusColors[order.status])}>
                      <StatusIcon size={24} />
                    </div>
                    <div>
                      <h3 className="text-lg font-black text-white">{order.id}</h3>
                      <p className="text-[10px] text-white/40 font-black uppercase tracking-widest">Placing {new Date(order.timestamp).toLocaleTimeString()}</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end">
                     <span className="text-xl font-black text-white">₹{order.total}</span>
                     <span className="text-[10px] text-white/40 font-bold uppercase">{order.items.length} Items</span>
                  </div>
                </div>

                <div className="p-8 space-y-6">
                  {/* Customer Info */}
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-1">
                       <p className="text-[10px] text-white/30 font-black uppercase tracking-widest">Customer</p>
                       <p className="text-sm font-bold text-white tracking-tight">{order.customerName}</p>
                    </div>
                    <div className="space-y-1">
                       <p className="text-[10px] text-white/30 font-black uppercase tracking-widest">Contact</p>
                       <p className="text-sm font-bold text-white/50 tracking-tight">{order.customerEmail}</p>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <p className="text-[10px] text-white/30 font-black uppercase tracking-widest">Delivery Address</p>
                    <div className="flex items-start gap-2">
                       <MapPin className="text-green-400 shrink-0" size={16} />
                       <p className="text-sm font-medium text-white/70 leading-relaxed truncate">{order.address}</p>
                    </div>
                  </div>

                  {/* Order Items Preview */}
                  <div className="flex -space-x-4">
                    {order.items.slice(0, 4).map((item, i) => (
                      <div key={i} className="w-12 h-12 rounded-xl border-2 border-black overflow-hidden bg-white/5 group relative">
                        <img src={item.image} alt="" className="w-full h-full object-cover" />
                        {order.items.length > 4 && i === 3 && (
                          <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-xs font-black text-white">
                             +{order.items.length - 3}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="px-8 pb-8 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => {
                        const nextStatuses: Record<OrderStatus, OrderStatus> = {
                          'pending': 'packed',
                          'packed': 'out-for-delivery',
                          'out-for-delivery': 'delivered',
                          'delivered': 'delivered'
                        };
                        updateOrderStatus(order.id, nextStatuses[order.status]);
                      }}
                      className="px-6 py-3 bg-white/5 hover:bg-white/10 text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all"
                    >
                      Update Status
                    </button>
                  </div>
                  <button className="p-3 text-white/40 hover:text-white hover:bg-white/5 rounded-xl transition-all">
                    <MoreVertical size={20} />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
