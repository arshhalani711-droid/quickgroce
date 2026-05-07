import { 
  LayoutDashboard, 
  Package, 
  ShoppingBag, 
  Users, 
  Settings, 
  LogOut, 
  ChevronLeft, 
  ChevronRight,
  TrendingUp,
  Map as MapIcon,
  TicketPercent
} from 'lucide-react';
import { motion } from 'motion/react';
import { NavLink } from 'react-router-dom';
import { cn } from '../../lib/utils';
import { useState } from 'react';

export default function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/admin/dashboard' },
    { icon: ShoppingBag, label: 'Orders', path: '/admin/orders' },
    { icon: Package, label: 'Products', path: '/admin/products' },
    { icon: Users, label: 'Customers', path: '/admin/customers' },
    { icon: MapIcon, label: 'Delivery Zones', path: '/admin/delivery' },
    { icon: TicketPercent, label: 'Coupons', path: '/admin/coupons' },
    { icon: TrendingUp, label: 'Analytics', path: '/admin/analytics' },
    { icon: Settings, label: 'Settings', path: '/admin/settings' },
  ];

  return (
    <motion.aside 
      animate={{ width: isCollapsed ? 80 : 280 }}
      className="h-screen bg-black/50 backdrop-blur-3xl border-r border-white/10 flex flex-col sticky top-0"
    >
      <div className="p-6 flex items-center justify-between">
        {!isCollapsed && (
          <div className="text-xl font-black bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent tracking-tighter">
            ADMIN PANEL
          </div>
        )}
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-2 hover:bg-white/5 rounded-xl text-white/40 hover:text-white transition-all"
        >
          {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>
      </div>

      <nav className="flex-1 px-4 mt-6 space-y-2">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => cn(
              "flex items-center gap-4 px-4 py-3 rounded-2xl transition-all group",
              isActive ? "bg-green-500 text-black shadow-lg shadow-green-500/20" : "text-white/40 hover:bg-white/5 hover:text-white"
            )}
          >
            <item.icon size={22} />
            {!isCollapsed && <span className="font-bold text-sm tracking-tight">{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 mt-auto">
        <button className={cn(
          "w-full flex items-center gap-4 px-4 py-3 rounded-2xl text-red-400 hover:bg-red-500/10 transition-all group",
          isCollapsed && "justify-center"
        )}>
          <LogOut size={22} />
          {!isCollapsed && <span className="font-bold text-sm">Logout</span>}
        </button>
      </div>
    </motion.aside>
  );
}
