export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  unit: string;
  discount?: string;
  timeEstimate: string;
  rating: number;
  reviews: number;
  tags: string[];
  isPopular?: boolean;
  isNew?: boolean;
  bestSeller?: boolean;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export const CATEGORIES: Category[] = [
  { id: 'fruits-veg', name: 'Fruits & Veg', icon: 'Apple', color: 'from-green-400 to-green-600' },
  { id: 'dairy-bread', name: 'Dairy & Bakery', icon: 'Milk', color: 'from-blue-400 to-blue-600' },
  { id: 'beverages', name: 'Beverages', icon: 'CupSoda', color: 'from-blue-500 to-indigo-600' },
  { id: 'snacks', name: 'Snacks & Packaged', icon: 'Cookie', color: 'from-yellow-400 to-orange-500' },
  { id: 'personal-care', name: 'Personal Care', icon: 'User', color: 'from-pink-400 to-rose-500' },
  { id: 'household', name: 'Household', icon: 'Home', color: 'from-purple-400 to-purple-600' },
  { id: 'frozen', name: 'Frozen Foods', icon: 'Snowflake', color: 'from-cyan-400 to-blue-500' },
];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Fresh Alphonso Mango',
    description: 'Sweet and aromatic King of Mangoes, direct from the orchards of Ratnagiri.',
    price: 499,
    originalPrice: 599,
    image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&q=80&w=800',
    category: 'fruits-veg',
    unit: '1 kg',
    discount: '16%',
    timeEstimate: '9 mins',
    rating: 4.8,
    reviews: 124,
    tags: ['Fresh', 'Organic', 'Best Seller'],
    bestSeller: true
  },
  {
    id: '2',
    name: 'Organic Whole Milk',
    description: 'Farm-fresh organic whole milk, rich in nutrients and flavor.',
    price: 68,
    image: 'https://images.unsplash.com/photo-1550583724-125581f77833?auto=format&fit=crop&q=80&w=800',
    category: 'dairy-bread',
    unit: '1 L',
    timeEstimate: '11 mins',
    rating: 4.5,
    reviews: 89,
    tags: ['Organic', 'Fresh']
  },
  {
    id: '3',
    name: 'Truffle Potato Chips',
    description: 'Gourmet potato chips infused with the aromatic essence of black truffles.',
    price: 199,
    image: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&q=80&w=800',
    category: 'snacks',
    unit: '150 g',
    timeEstimate: '12 mins',
    rating: 4.9,
    reviews: 215,
    tags: ['Best Seller', 'Gourmet'],
    bestSeller: true
  },
  {
    id: '4',
    name: 'Organic Avocados',
    description: 'Creamy and ripe avocados, perfect for your healthy toast or guacamole.',
    price: 299,
    originalPrice: 349,
    image: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&q=80&w=800',
    category: 'fruits-veg',
    unit: '2 pcs',
    discount: '14%',
    timeEstimate: '10 mins',
    rating: 4.7,
    reviews: 56,
    tags: ['Fresh', 'Organic']
  },
  {
    id: '5',
    name: 'Sparkling Water',
    description: 'Refreshingly crisp sparkling mineral water with natural electrolytes.',
    price: 45,
    image: 'https://images.unsplash.com/photo-1625772290748-39126dca965d?auto=format&fit=crop&q=80&w=800',
    category: 'beverages',
    unit: '500 ml',
    timeEstimate: '8 mins',
    rating: 4.3,
    reviews: 312,
    tags: ['Refreshing']
  },
  {
    id: '6',
    name: 'Fresh Sourdough Bread',
    description: 'Artisanal sourdough bread with a perfect crust and tangy center.',
    price: 120,
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=800',
    category: 'dairy-bread',
    unit: '400 g',
    timeEstimate: '15 mins',
    rating: 4.6,
    reviews: 178,
    tags: ['Fresh', 'Baked Today']
  },
  {
    id: '7',
    name: 'Premium Greek Yogurt',
    description: 'Thick and creamy classic Greek yogurt, high in protein.',
    price: 145,
    originalPrice: 175,
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&q=80&w=800',
    category: 'dairy-bread',
    unit: '500 g',
    discount: '17%',
    timeEstimate: '10 mins',
    rating: 4.8,
    reviews: 95,
    tags: ['Healthy', 'New'],
    isNew: true
  },
  {
    id: '8',
    name: 'Cold Pressed Orange Juice',
    description: '100% pure Valencia oranges, never from concentrate.',
    price: 180,
    image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&q=80&w=800',
    category: 'beverages',
    unit: '250 ml',
    timeEstimate: '10 mins',
    rating: 4.7,
    reviews: 245,
    tags: ['Natural', 'Best Seller'],
    bestSeller: true
  },
  {
    id: '9',
    name: 'Mixed Berries Pack',
    description: 'A vibrant mix of fresh strawberries, blueberries, and raspberries.',
    price: 350,
    originalPrice: 450,
    image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&q=80&w=800',
    category: 'fruits-veg',
    unit: '250 g',
    discount: '22%',
    timeEstimate: '12 mins',
    rating: 4.9,
    reviews: 167,
    tags: ['Fresh', 'Limited Offer'],
  },
  {
    id: '10',
    name: 'Lavender Hand Wash',
    description: 'Soothing lavender essential oil hand wash with moisturizing aloe.',
    price: 249,
    image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&q=80&w=800',
    category: 'personal-care',
    unit: '300 ml',
    timeEstimate: '18 mins',
    rating: 4.4,
    reviews: 82,
    tags: ['Premium']
  },
  {
    id: '11',
    name: 'Eco-Friendly Detergent',
    description: 'Plant-based laundry detergent, tough on stains but gentle on the planet.',
    price: 899,
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800',
    category: 'household',
    unit: '2 L',
    timeEstimate: '20 mins',
    rating: 4.2,
    reviews: 54,
    tags: ['Eco', 'Best Seller'],
    bestSeller: true
  },
  {
    id: '12',
    name: 'Frozen Mixed Pizza',
    description: 'Classic thin crust pizza topped with premium mozzarella and fresh herbs.',
    price: 549,
    originalPrice: 699,
    image: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&q=80&w=800',
    category: 'frozen',
    unit: '400 g',
    discount: '21%',
    timeEstimate: '25 mins',
    rating: 4.5,
    reviews: 134,
    tags: ['Quick Meal', 'New'],
    isNew: true
  },
  {
    id: '13',
    name: 'Artisanal Dark Chocolate',
    description: '70% Cocoa single-origin dark chocolate with sea salt flakes.',
    price: 320,
    image: 'https://images.unsplash.com/photo-1549007994-0df5771746f3?auto=format&fit=crop&q=80&w=800',
    category: 'snacks',
    unit: '80 g',
    timeEstimate: '11 mins',
    rating: 4.9,
    reviews: 88,
    tags: ['Gourmet']
  },
  {
    id: '14',
    name: 'Almond Breeze Milk',
    description: 'Unsweetened vanilla almond milk, a perfect dairy alternative.',
    price: 280,
    image: 'https://images.unsplash.com/photo-1550583724-125581f77833?auto=format&fit=crop&q=80&w=800',
    category: 'dairy-bread',
    unit: '1 L',
    timeEstimate: '13 mins',
    rating: 4.6,
    reviews: 112,
    tags: ['Vegan', 'Healthy']
  },
  {
    id: '15',
    name: 'Microgreens Salad Mix',
    description: 'Nutrient-dense baby greens including kale, arugula and radish.',
    price: 199,
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800',
    category: 'fruits-veg',
    unit: '100 g',
    timeEstimate: '9 mins',
    rating: 4.8,
    reviews: 45,
    tags: ['Organic', 'Superfood']
  }
];
