import React, { useMemo } from 'react';
import { PRODUCTS } from '../constants';
import ProductCard from './ProductCard';
import { useLocationStore } from '../store';
import Filters from './Filters';
import Fuse from 'fuse.js';

export default function ProductList() {
  const { searchQuery, selectedCategory, selectedTag, sortBy, priceRange } = useLocationStore();
  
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

  const filteredProducts = useMemo(() => {
    let result = [...PRODUCTS];

    if (searchQuery) {
      result = fuse.search(searchQuery).map(r => r.item);
    }

    result = result.filter(product => {
      const matchesCategory = !selectedCategory || product.category === selectedCategory;
      const matchesPrice = product.price <= priceRange[1];
      
      let matchesTag = true;
      if (selectedTag) {
        if (selectedTag === 'Organic') matchesTag = product.tags.includes('Organic');
        if (selectedTag === 'Best Seller') matchesTag = product.bestSeller === true || product.tags.includes('Best Seller');
        if (selectedTag === 'New Arrival') matchesTag = product.isNew === true || product.tags.includes('New');
        if (selectedTag === 'Fresh') matchesTag = product.tags.includes('Fresh');
      }
      
      return matchesCategory && matchesPrice && matchesTag;
    });

    // Sorting
    // Only sort if we're not using fuzzy search relevance, or if a specific sort is selected
    // Fuse results are already sorted by relevance. If searchQuery is present and sortBy is default (popularity), we might want to keep Fuse's order.
    // However, the store has a default sortBy 'popularity'.
    
    if (sortBy === 'price-low') result.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-high') result.sort((a, b) => b.price - a.price);
    else if (sortBy === 'newest') result.sort((a, b) => (b.isNew ? 1 : -1));
    else if (sortBy === 'popularity' && !searchQuery) result.sort((a, b) => b.reviews - a.reviews);

    return result;
  }, [searchQuery, selectedCategory, selectedTag, sortBy, priceRange, fuse]);

  return (
    <div id="products" className="py-16 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-2 tracking-tighter">
              {searchQuery ? `Search for "${searchQuery}"` : 
               selectedCategory ? `${selectedCategory.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' & ')}` : 
               selectedTag ? `${selectedTag} Items` :
               "Daily Essentials"}
            </h2>
            <p className="text-slate-400 font-medium text-lg">Finest products delivered in minutes</p>
          </div>
          <div className="flex items-center gap-3 text-slate-400 text-sm">
            <span className="font-black text-slate-900">{filteredProducts.length}</span>
            <span className="font-medium uppercase tracking-widest text-[10px]">items listed</span>
          </div>
        </div>

        <Filters />

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 bg-slate-50/50 rounded-[40px] border border-dashed border-slate-200">
            <p className="text-slate-400 font-bold mb-4">No products found matching your criteria</p>
            <button 
              onClick={() => {
                useLocationStore.getState().setSearchQuery('');
                useLocationStore.getState().setSelectedCategory(null);
                useLocationStore.getState().setSelectedTag(null);
                useLocationStore.getState().setPriceRange([0, 2000]);
              }}
              className="px-6 py-3 bg-white text-slate-900 shadow-lg border border-slate-100 rounded-2xl hover:bg-slate-50 transition-all font-black text-xs uppercase"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
