import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShoppingCart, Star, Clock, ShieldCheck, ArrowRight, MessageSquare, Send, User, ChevronRight, Box } from 'lucide-react';
import { useLocationStore, useCartStore, useAuthStore } from '../store';
import { cn } from '../lib/utils';
import { addReview, getReviews, getProductStats, Review } from '../services/reviewService';
import Product3DViewer from './Product3DViewer';

export default function QuickView() {
  const { quickViewProduct, setQuickViewProduct } = useLocationStore();
  const addItem = useCartStore((state) => state.addItem);
  const { isAuthenticated, user } = useAuthStore();
  
  const [reviews, setReviews] = useState<Review[]>([]);
  const [stats, setStats] = useState<{ rating: number; reviewCount: number } | null>(null);
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [viewMode, setViewMode] = useState<'2d' | '3d'>('2d');

  useEffect(() => {
    if (quickViewProduct) {
      loadData();
      setViewMode('2d');
    }
  }, [quickViewProduct]);

  const loadData = async () => {
    if (!quickViewProduct) return;
    const [fetchedReviews, fetchedStats] = await Promise.all([
      getReviews(quickViewProduct.id),
      getProductStats(quickViewProduct.id)
    ]);
    if (fetchedReviews) setReviews(fetchedReviews);
    if (fetchedStats) setStats(fetchedStats);
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickViewProduct || !isAuthenticated || !user) return;

    setIsSubmitting(true);
    try {
      await addReview(quickViewProduct.id, newRating, newComment, user.name);
      setNewComment('');
      setNewRating(5);
      await loadData();
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const [isAdding, setIsAdding] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    if (!quickViewProduct) return;
    setIsAdding(true);
    addItem(quickViewProduct);
    
    // Trigger flying animation
    const rect = e.currentTarget.getBoundingClientRect();
    window.dispatchEvent(new CustomEvent('trigger-cart-anim', { 
      detail: { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 } 
    }));

    setTimeout(() => setIsAdding(false), 800);
  };

  if (!quickViewProduct) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/80 backdrop-blur-md z-[100] flex items-center justify-center p-4 md:p-8"
        onClick={() => setQuickViewProduct(null)}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="bg-white border border-slate-100 rounded-[40px] overflow-hidden max-w-4xl w-full max-h-[90vh] overflow-y-auto relative shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <button 
            onClick={() => setQuickViewProduct(null)}
            className="absolute top-6 right-6 p-2 bg-slate-100 hover:bg-slate-200 rounded-full text-slate-400 hover:text-slate-900 transition-colors z-10"
          >
            <X size={24} />
          </button>

          <div className="grid md:grid-cols-2 gap-8 p-8 md:p-12">
            {/* Image side */}
            <div className="space-y-6">
              <div className="aspect-square rounded-[32px] overflow-hidden bg-slate-50 relative group border border-slate-100 shadow-inner">
                <AnimatePresence mode="wait">
                  {viewMode === '2d' ? (
                    <motion.img 
                      key="2d"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      src={quickViewProduct.image} 
                      alt={quickViewProduct.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <motion.div 
                      key="3d"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="w-full h-full"
                    >
                      <Product3DViewer product={quickViewProduct} />
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="absolute top-6 left-6 flex flex-col items-start gap-2 z-20">
                  <div className="flex flex-wrap gap-2">
                    {quickViewProduct.discount && (
                      <div className="bg-green-500 text-white text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest shadow-lg shadow-green-500/20">
                        Sale {quickViewProduct.discount} OFF
                      </div>
                    )}
                    {quickViewProduct.isNew && (
                      <div className="bg-blue-500 text-white text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest shadow-lg shadow-blue-500/20">
                        New
                      </div>
                    )}
                    {(quickViewProduct.bestSeller || quickViewProduct.isPopular) && (
                      <div className="bg-indigo-500 text-white text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest shadow-lg shadow-indigo-500/20">
                        {quickViewProduct.bestSeller ? 'Best Seller' : 'Popular'}
                      </div>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {quickViewProduct.tags.map(tag => (
                      <span key={tag} className="px-4 py-2 bg-white/90 backdrop-blur-md text-slate-500 text-[10px] font-black uppercase tracking-widest rounded-full border border-slate-100 shadow-sm">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* View Mode Toggle */}
                <div className="absolute bottom-6 right-6 flex bg-white border border-slate-100 p-1 rounded-2xl overflow-hidden shadow-xl">
                  <button 
                    onClick={() => setViewMode('2d')}
                    className={cn(
                      "px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all",
                      viewMode === '2d' ? "bg-slate-100 text-slate-900" : "text-slate-400 hover:text-slate-600"
                    )}
                  >
                    Image
                  </button>
                  <button 
                    onClick={() => setViewMode('3d')}
                    className={cn(
                      "px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2",
                      viewMode === '3d' ? "bg-green-500 text-white shadow-lg shadow-green-500/20" : "text-slate-400 hover:text-slate-600"
                    )}
                  >
                    <Box size={14} className={viewMode === '3d' ? "fill-white" : ""} />
                    3D View
                  </button>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="flex-1 p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-center gap-3">
                  <Star className="text-yellow-400 fill-yellow-400" size={18} />
                  <div>
                    <p className="text-slate-900 font-black text-sm">{stats?.rating || quickViewProduct.rating}</p>
                    <p className="text-slate-400 text-[10px] uppercase font-bold tracking-wider">{stats?.reviewCount || quickViewProduct.reviews} reviews</p>
                  </div>
                </div>
                <div className="flex-1 p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-center gap-3">
                  <Clock className="text-green-500" size={18} />
                  <div>
                    <p className="text-slate-900 font-black text-sm">{quickViewProduct.timeEstimate}</p>
                    <p className="text-slate-400 text-[10px] uppercase font-bold tracking-wider">Delivery</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Content side */}
            <div className="flex flex-col">
              <div className="mb-8">
                <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 tracking-tighter leading-none uppercase">
                  {quickViewProduct.name}
                </h2>
                <p className="text-slate-500 text-lg leading-relaxed">
                  {quickViewProduct.description}
                </p>
              </div>

              <div className="space-y-6 mb-auto">
                <div className="flex items-end gap-3">
                  <span className="text-5xl font-black text-green-600">₹{quickViewProduct.price}</span>
                  {quickViewProduct.originalPrice && (
                    <span className="text-xl text-slate-300 line-through mb-1">₹{quickViewProduct.originalPrice}</span>
                  )}
                  <span className="text-slate-400 font-bold mb-1 ml-2">{quickViewProduct.unit}</span>
                </div>

                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-2 text-green-600/70 text-xs font-bold uppercase tracking-widest">
                    <ShieldCheck size={14} />
                    Quality Guaranteed
                  </div>
                  <div className="flex items-center gap-2 text-slate-400 text-xs font-bold uppercase tracking-widest">
                    <ShieldCheck size={14} />
                    No Questions Asked Returns
                  </div>
                </div>
              </div>

              <div className="mt-8 flex gap-4">
                <button 
                  onClick={handleAddToCart}
                  disabled={isAdding}
                  className={cn(
                    "flex-[2] py-6 rounded-2xl font-black shadow-xl transition-all flex items-center justify-center gap-3",
                    isAdding 
                      ? "bg-slate-100 text-slate-400 cursor-default" 
                      : "bg-green-500 hover:bg-green-600 text-white shadow-green-500/20"
                  )}
                >
                  <AnimatePresence mode="wait">
                    {isAdding ? (
                      <motion.div
                        key="added"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="flex items-center gap-2"
                      >
                        <Star className="fill-white" size={20} />
                        Added to Cart
                      </motion.div>
                    ) : (
                      <motion.div
                        key="add"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="flex items-center gap-3"
                      >
                        <ShoppingCart size={20} />
                        Add to Cart
                        <motion.span
                          initial={{ x: 0 }}
                          whileHover={{ x: 5 }}
                        >
                          <ArrowRight size={20} />
                        </motion.span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              </div>

              {/* Reviews Section */}
              <div className="mt-12 pt-12 border-t border-slate-100">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-2xl font-black text-slate-900 flex items-center gap-3">
                    <MessageSquare className="text-green-500" size={24} />
                    Customer Reviews
                  </h3>
                  <div className="flex items-center gap-2">
                    <Star className="text-yellow-400 fill-yellow-400" size={18} />
                    <span className="text-slate-900 font-black">{stats?.rating || quickViewProduct.rating}</span>
                    <span className="text-slate-400 text-sm">({stats?.reviewCount || quickViewProduct.reviews})</span>
                  </div>
                </div>

                {/* Submit Review */}
                {isAuthenticated ? (
                  <form onSubmit={handleSubmitReview} className="bg-slate-50 rounded-3xl p-6 mb-8 border border-slate-100">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="text-sm font-black text-slate-400 uppercase tracking-widest">Rate this product:</div>
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setNewRating(star)}
                            className="transition-transform active:scale-95"
                          >
                            <Star 
                              size={24} 
                              className={cn(
                                "transition-colors",
                                star <= newRating ? "text-yellow-400 fill-yellow-400" : "text-slate-200"
                              )} 
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="relative">
                      <textarea
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        placeholder="Share your experience with this product..."
                        className="w-full bg-white border border-slate-200 rounded-2xl p-4 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-green-400/20 shadow-inner transition-all resize-none h-24 mb-4"
                        required
                      />
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-4 bg-slate-900 hover:bg-slate-800 text-white font-black rounded-xl transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                      >
                        {isSubmitting ? (
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                          <>
                            <Send size={18} />
                            Post Review
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="bg-slate-50 rounded-3xl p-8 mb-8 border border-slate-100 text-center">
                    <p className="text-slate-400 font-bold mb-4">Please sign in to leave a review</p>
                    <button 
                      onClick={() => useAuthStore.getState().setLoginModalOpen(true)}
                      className="text-green-600 font-black text-xs uppercase tracking-widest hover:underline"
                    >
                      Sign In Now
                    </button>
                  </div>
                )}

                {/* Review List */}
                <div className="space-y-6">
                  {reviews.length > 0 ? (
                    reviews.map((review) => (
                      <div key={review.id} className="p-6 bg-white border border-slate-100 rounded-3xl shadow-sm">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center text-green-600 border border-green-100">
                              <User size={20} />
                            </div>
                            <div>
                              <p className="text-slate-900 font-black text-sm">{review.userName}</p>
                              <p className="text-slate-400 text-[10px] uppercase font-bold tracking-wider">
                                {review.createdAt?.toDate ? review.createdAt.toDate().toLocaleDateString() : 'Just now'}
                              </p>
                            </div>
                          </div>
                          <div className="flex gap-0.5">
                            {[1, 2, 3, 4, 5].map((s) => (
                              <Star 
                                key={s} 
                                size={12} 
                                className={cn(s <= review.rating ? "text-yellow-400 fill-yellow-400" : "text-slate-200")} 
                              />
                            ))}
                          </div>
                        </div>
                        <p className="text-slate-600 text-sm leading-relaxed">{review.comment}</p>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8">
                      <p className="text-slate-300 text-sm font-bold uppercase tracking-widest">No reviews yet. Be the first!</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
