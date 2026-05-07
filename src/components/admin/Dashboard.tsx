import { motion } from 'motion/react';
import { 
  Users, 
  ShoppingBag, 
  DollarSign, 
  ArrowUpRight, 
  ArrowDownRight,
  Package,
  Clock,
  CheckCircle2
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer
} from 'recharts';
import { useAdminStore } from '../../store';
import { cn } from '../../lib/utils';

const data = [
  { name: 'Mon', sales: 4000, orders: 24 },
  { name: 'Tue', sales: 3000, orders: 18 },
  { name: 'Wed', sales: 2000, orders: 12 },
  { name: 'Thu', sales: 2780, orders: 20 },
  { name: 'Fri', sales: 1890, orders: 15 },
  { name: 'Sat', sales: 2390, orders: 22 },
  { name: 'Sun', sales: 3490, orders: 30 },
];

const StatCard = ({ title, value, icon: Icon, trend, color }: any) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="glass p-6 rounded-[32px] border border-white/5"
  >
    <div className="flex items-center justify-between mb-4">
      <div className={cn("p-4 rounded-2xl", `bg-${color}-500/10 text-${color}-400`)}>
        <Icon size={24} />
      </div>
      {trend && (
        <div className={cn("flex items-center gap-1 text-xs font-bold", trend > 0 ? 'text-green-400' : 'text-red-400')}>
          {trend > 0 ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
          {Math.abs(trend)}%
        </div>
      )}
    </div>
    <div className="text-white/40 text-xs font-bold uppercase tracking-widest mb-1">{title}</div>
    <div className="text-3xl font-black text-white">{value}</div>
  </motion.div>
);

export default function AdminDashboard() {
  const { orders } = useAdminStore();
  const recentOrders = orders.slice(0, 5);

  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-black text-white mb-2">Operations Dashboard</h1>
          <p className="text-white/40 font-medium tracking-tight">Real-time metrics for QuickGroce platform.</p>
        </div>
        <div className="flex items-center gap-4">
           <div className="text-right">
             <div className="text-white/40 text-[10px] font-bold uppercase tracking-widest">Platform Status</div>
             <div className="text-green-400 text-sm font-black flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                Operational
             </div>
           </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Revenue" value="₹1,28,450" icon={DollarSign} trend={12} color="green" />
        <StatCard title="Active Orders" value={orders.length} icon={ShoppingBag} trend={8} color="blue" />
        <StatCard title="Total Customers" value="1,240" icon={Users} trend={15} color="purple" />
        <StatCard title="Pending Deliveries" value="14" icon={Clock} trend={-2} color="orange" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sales Chart */}
        <div className="lg:col-span-2 glass p-8 rounded-[40px] border border-white/5 h-[450px] flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold text-white">Weekly Performance</h3>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-2 text-xs font-bold text-white/40">
                <div className="w-3 h-3 rounded-full bg-green-500" /> Sales
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-white/40 ml-4">
                <div className="w-3 h-3 rounded-full bg-blue-500" /> Orders
              </div>
            </div>
          </div>
          <div className="flex-1 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: 'rgba(255,255,255,0.4)', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: 'rgba(255,255,255,0.4)', fontSize: 12}} dx={-10} />
                <Tooltip 
                  contentStyle={{backgroundColor: '#000', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px'}}
                  itemStyle={{color: '#fff'}}
                />
                <Area type="monotone" dataKey="sales" stroke="#22c55e" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Categories Bar Chart or something similar */}
        <div className="glass p-8 rounded-[40px] border border-white/5 flex flex-col">
          <h3 className="text-xl font-bold text-white mb-8">Top Categories</h3>
          <div className="space-y-6 flex-1">
             {[
               { name: 'Fruits & Veg', value: 45, color: 'bg-green-500' },
               { name: 'Dairy & Bread', value: 30, color: 'bg-blue-500' },
               { name: 'Snacks', value: 15, color: 'bg-orange-500' },
               { name: 'Beverages', value: 10, color: 'bg-purple-500' },
             ].map((cat) => (
               <div key={cat.name} className="space-y-2">
                 <div className="flex justify-between text-sm">
                   <span className="text-white/60 font-bold">{cat.name}</span>
                   <span className="text-white font-black">{cat.value}%</span>
                 </div>
                 <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                   <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${cat.value}%` }}
                    className={cn("h-full", cat.color)} 
                   />
                 </div>
               </div>
             ))}
          </div>
        </div>
      </div>

      {/* Recent Orders Table */}
      <div className="glass rounded-[40px] border border-white/5 overflow-hidden">
        <div className="p-8 border-b border-white/5 flex items-center justify-between">
          <h3 className="text-xl font-bold text-white">Recent Orders</h3>
          <button className="text-green-400 font-bold text-sm tracking-tight px-4 py-2 hover:bg-green-500/10 rounded-xl transition-all">View All Orders</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-white/[0.02] text-white/40 text-[10px] font-black uppercase tracking-widest">
                <th className="px-8 py-4">Order ID</th>
                <th className="px-8 py-4">Customer</th>
                <th className="px-8 py-4">Status</th>
                <th className="px-8 py-4">Total</th>
                <th className="px-8 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {recentOrders.map((order) => (
                <tr key={order.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="px-8 py-5 text-sm font-black text-white">{order.id}</td>
                  <td className="px-8 py-5">
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-white tracking-tight">{order.customerName}</span>
                      <span className="text-[10px] text-white/40 font-bold uppercase">{order.customerEmail}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <span className={cn(
                      "px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider",
                      order.status === 'delivered' ? "bg-green-500/10 text-green-400" : "bg-orange-500/10 text-orange-400"
                    )}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-sm font-black text-white">₹{order.total}</td>
                  <td className="px-8 py-5">
                    <button className="p-2 hover:bg-white/5 rounded-xl text-white/40 hover:text-white transition-all">
                      <ArrowUpRight size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
