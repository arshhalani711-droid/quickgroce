import React, { useState, useEffect } from 'react';
import { Star } from 'lucide-react';
import { getProductStats } from '../services/reviewService';

export default function RatingBadge({ productId, initialRating, initialReviews }: { productId: string, initialRating: number, initialReviews: number }) {
  const [stats, setStats] = useState<{ rating: number; reviewCount: number } | null>(null);

  useEffect(() => {
    let isMounted = true;
    getProductStats(productId).then(s => {
      if (s && isMounted) setStats(s);
    });
    return () => { isMounted = false; };
  }, [productId]);

  const rating = stats?.rating || initialRating;
  const count = stats?.reviewCount || initialReviews;

  return (
    <div className="flex items-center gap-1 bg-white/10 px-2 py-1 rounded-lg shrink-0">
      <Star size={10} className="text-yellow-400 fill-yellow-400" />
      <span className="text-[10px] font-black text-white">{rating}</span>
    </div>
  );
}
