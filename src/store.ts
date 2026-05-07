import { create } from 'zustand';
import { Product, PRODUCTS } from './constants';

export type OrderStatus = 'pending' | 'packed' | 'out-for-delivery' | 'delivered';

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  customerName: string;
  customerEmail: string;
  address: string;
  timestamp: Date;
}

interface CartItem extends Product {
  quantity: number;
}

interface CartStore {
  items: CartItem[];
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, delta: number) => void;
  clearCart: () => void;
  totalPrice: () => number;
}

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],
  addItem: (product: Product) => set((state) => {
    console.log('Adding product to cart:', product);
    const existing = state.items.find((i) => i.id === product.id);
    if (existing) {
      console.log('Product already in cart, incrementing quantity');
      return {
        items: state.items.map((i) =>
          i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        ),
      };
    }
    console.log('Product not in cart, adding new item');
    return { items: [...state.items, { ...product, quantity: 1 }] };
  }),
  removeItem: (productId: string) => set((state) => ({
    items: state.items.filter((i) => i.id !== productId),
  })),
  updateQuantity: (productId: string, delta: number) => set((state) => ({
    items: state.items.map((i) =>
      i.id === productId ? { ...i, quantity: Math.max(0, i.quantity + delta) } : i
    ).filter((i) => i.quantity > 0),
  })),
  clearCart: () => set({ items: [] }),
  totalPrice: () => {
    return get().items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  },
}));

interface LocationStore {
  address: string;
  searchQuery: string;
  selectedCategory: string | null;
  selectedTag: string | null;
  sortBy: 'popularity' | 'newest' | 'price-low' | 'price-high';
  priceRange: [number, number];
  quickViewProduct: Product | null;
  activeOrderId: string | null;
  setAddress: (address: string) => void;
  setSearchQuery: (query: string) => void;
  setSelectedCategory: (category: string | null) => void;
  setSelectedTag: (tag: string | null) => void;
  setSortBy: (sortBy: 'popularity' | 'newest' | 'price-low' | 'price-high') => void;
  setPriceRange: (range: [number, number]) => void;
  setQuickViewProduct: (product: Product | null) => void;
  setActiveOrderId: (id: string | null) => void;
}

export const useLocationStore = create<LocationStore>((set) => ({
  address: 'Select Location',
  searchQuery: '',
  selectedCategory: null,
  selectedTag: null,
  sortBy: 'popularity',
  priceRange: [0, 2000],
  quickViewProduct: null,
  activeOrderId: null,
  setAddress: (address) => set({ address }),
  setSearchQuery: (searchQuery) => set({ searchQuery, selectedCategory: null, selectedTag: null }),
  setSelectedCategory: (selectedCategory) => set({ selectedCategory, searchQuery: '', selectedTag: null }),
  setSelectedTag: (selectedTag) => set((state) => ({ 
    selectedTag: state.selectedTag === selectedTag ? null : selectedTag,
    searchQuery: '',
    selectedCategory: null 
  })),
  setSortBy: (sortBy) => set({ sortBy }),
  setPriceRange: (priceRange) => set({ priceRange }),
  setQuickViewProduct: (quickViewProduct) => set({ quickViewProduct }),
  setActiveOrderId: (activeOrderId) => set({ activeOrderId }),
}));

interface AuthStore {
  user: { name: string; email: string; uid: string } | null;
  isAuthenticated: boolean;
  isLoginModalOpen: boolean;
  login: (email: string, name: string, uid: string) => void;
  logout: () => void;
  setLoginModalOpen: (isOpen: boolean) => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoginModalOpen: false,
  login: (email, name, uid) => set({ user: { email, name, uid }, isAuthenticated: true, isLoginModalOpen: false }),
  logout: () => set({ user: null, isAuthenticated: false }),
  setLoginModalOpen: (isLoginModalOpen) => set({ isLoginModalOpen }),
}));

interface AdminStore {
  products: Product[];
  orders: Order[];
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;
  addOrder: (order: Order) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
}

export const useAdminStore = create<AdminStore>((set) => ({
  products: PRODUCTS,
  orders: [
    {
      id: 'ORD-001',
      items: [{ ...PRODUCTS[1], quantity: 2 }],
      total: 136,
      status: 'delivered',
      customerName: 'John Doe',
      customerEmail: 'john@example.com',
      address: '123 Pixel Street, Tech City',
      timestamp: new Date(Date.now() - 86400000)
    },
    {
      id: 'ORD-002',
      items: [{ ...PRODUCTS[0], quantity: 1 }],
      total: 499,
      status: 'pending',
      customerName: 'Jane Smith',
      customerEmail: 'jane@example.com',
      address: '456 Matrix Avenue, Cyber Hub',
      timestamp: new Date()
    }
  ],
  addProduct: (product) => set((state) => ({ products: [product, ...state.products] })),
  updateProduct: (product) => set((state) => ({
    products: state.products.map(p => p.id === product.id ? product : p)
  })),
  deleteProduct: (id) => set((state) => ({
    products: state.products.filter(p => p.id !== id)
  })),
  addOrder: (order) => set((state) => ({ orders: [order, ...state.orders] })),
  updateOrderStatus: (orderId, status) => set((state) => ({
    orders: state.orders.map(o => o.id === orderId ? { ...o, status } : o)
  })),
}));
