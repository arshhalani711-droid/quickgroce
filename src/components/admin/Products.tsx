import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Filter, 
  Plus, 
  MoreVertical, 
  Edit2, 
  Trash2, 
  Image as ImageIcon,
  Check,
  X,
  Package
} from 'lucide-react';
import { useAdminStore } from '../../store';
import { cn } from '../../lib/utils';

export default function AdminProducts() {
  const { products, deleteProduct, addProduct } = useAdminStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-8 space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black text-white mb-2">Product Library</h1>
          <p className="text-white/40 font-medium tracking-tight">Manage your inventory, prices and availability.</p>
        </div>
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="bg-green-500 hover:bg-green-400 text-black px-8 py-4 rounded-2xl font-black flex items-center justify-center gap-3 transition-all shadow-xl shadow-green-500/20"
        >
          <Plus size={20} /> Add New Product
        </button>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1 group w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-green-400 transition-colors" size={20} />
          <input 
            type="text" 
            placeholder="Search products by name or category..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white/5 border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-green-500/50 focus:ring-4 focus:ring-green-500/10 transition-all font-medium"
          />
        </div>
        <button className="h-[60px] px-6 glass rounded-2xl text-white/40 hover:text-white flex items-center gap-3 transition-all">
          <Filter size={18} /> Filters
        </button>
      </div>

      {/* Product List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <AnimatePresence>
          {filteredProducts.map((product) => (
            <motion.div
              layout
              key={product.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="glass rounded-[32px] overflow-hidden group border border-white/5"
            >
              <div className="relative aspect-video overflow-hidden bg-white/5">
                 <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform group-hover:scale-110" referrerPolicy="no-referrer" />
                 <div className="absolute top-4 right-4 flex gap-2">
                    <button className="w-8 h-8 rounded-lg bg-black/60 backdrop-blur-md flex items-center justify-center text-white/60 hover:text-white transition-all">
                      <Edit2 size={14} />
                    </button>
                    <button 
                      onClick={() => {
                        if(confirm('Delete this product?')) deleteProduct(product.id);
                      }}
                      className="w-8 h-8 rounded-lg bg-red-500/20 backdrop-blur-md flex items-center justify-center text-red-400 hover:bg-red-500 transition-all"
                    >
                      <Trash2 size={14} />
                    </button>
                 </div>
                 <div className="absolute top-4 left-4">
                    <span className="px-2 py-1 rounded-lg bg-green-500 text-black text-[10px] font-black uppercase tracking-wider">
                      {product.category}
                    </span>
                 </div>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-white font-black tracking-tight truncate flex-1">{product.name}</h3>
                  <div className="text-green-400 font-black ml-2">₹{product.price}</div>
                </div>
                <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-widest text-white/40">
                   <span>Unit: {product.unit}</span>
                   <span className="text-green-400/60">In Stock</span>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Add Modal Placeholder */}
      <AnimatePresence>
        {isAddModalOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsAddModalOpen(false)} className="fixed inset-0 bg-black/80 backdrop-blur-md z-[100]" />
            <motion.div initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }} className="fixed inset-0 flex items-center justify-center p-4 z-[110] pointer-events-none">
               <div className="w-full max-w-xl glass rounded-[40px] p-8 pointer-events-auto border border-white/10 shadow-2xl">
                 <div className="flex items-center justify-between mb-8">
                    <h3 className="text-2xl font-black text-white">Add New Product</h3>
                    <button onClick={() => setIsAddModalOpen(false)} className="p-2 hover:bg-white/5 rounded-xl text-white/40"><X size={24} /></button>
                 </div>
                 <form className="space-y-6" onSubmit={(e) => {
                    e.preventDefault();
                    // Simple demo add
                    addProduct({
                      id: Date.now().toString(),
                      name: 'Sample Product',
                      description: 'Fresh and premium quality product selected for you.',
                      price: 299,
                      image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=400',
                      category: 'fruits-veg',
                      unit: '1 kg',
                      timeEstimate: '10 mins',
                      rating: 4.5,
                      reviews: 0,
                      tags: ['Premium']
                    });
                    setIsAddModalOpen(false);
                 }}>
                   <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2 col-span-2">
                        <label className="text-[10px] uppercase font-black text-white/40 tracking-widest">Product Name</label>
                        <input type="text" className="w-full bg-white/5 border border-white/5 rounded-xl p-4 text-white font-bold outline-none focus:border-green-500/50" placeholder="e.g. Organic Strawberries" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase font-black text-white/40 tracking-widest">Price (₹)</label>
                        <input type="number" className="w-full bg-white/5 border border-white/5 rounded-xl p-4 text-white font-bold outline-none focus:border-green-500/50" placeholder="0.00" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase font-black text-white/40 tracking-widest">Unit</label>
                        <input type="text" className="w-full bg-white/5 border border-white/5 rounded-xl p-4 text-white font-bold outline-none focus:border-green-500/50" placeholder="e.g. 500g" />
                      </div>
                   </div>
                   <button type="submit" className="w-full h-16 bg-green-500 text-black font-black rounded-2xl shadow-xl shadow-green-500/20">Save Product</button>
                 </form>
               </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
