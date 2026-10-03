import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product, CartItem, PageType } from '../types';
import { PRODUCTS } from '../data/products';

interface ShopContextType {
  // Navigation
  currentPage: PageType;
  selectedProduct: Product | null;
  selectedCategory: string | null;
  selectedCollection: string | null;
  selectedGiftTag: string | null;
  navigateTo: (
    page: PageType,
    params?: {
      productSlug?: string;
      category?: string;
      collection?: string;
      giftTag?: string;
    }
  ) => void;

  // Cart
  cart: CartItem[];
  cartCount: number;
  subtotal: number;
  discountTotal: number;
  shippingFee: number;
  finalTotal: number;
  addToCart: (product: Product, quantity?: number, selectedColor?: string) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;

  // Favorites
  favorites: string[];
  isFavorite: (productId: string) => boolean;
  toggleFavorite: (productId: string) => void;

  // Search
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;

  // Mobile Filters
  isFilterOpen: boolean;
  setIsFilterOpen: (open: boolean) => void;

  // Toast
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

const FREE_SHIPPING_THRESHOLD = 600000;
const STANDARD_SHIPPING_FEE = 45000;

export const ShopProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Current page state
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedCollection, setSelectedCollection] = useState<string | null>(null);
  const [selectedGiftTag, setSelectedGiftTag] = useState<string | null>(null);

  // Overlays
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Cart state initialized from localStorage
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('mimo_cart');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // Ignore localStorage errors
    }
    // Default starter items for an alive, ready-to-test shopping experience
    const starter1 = PRODUCTS.find((p) => p.id === 'mimo-01');
    const starter2 = PRODUCTS.find((p) => p.id === 'mimo-04');
    return [
      ...(starter1 ? [{ product: starter1, quantity: 1, selectedColor: starter1.colors?.[0] }] : []),
      ...(starter2 ? [{ product: starter2, quantity: 1, selectedColor: starter2.colors?.[0] }] : []),
    ];
  });

  // Favorites state initialized from localStorage
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('mimo_favorites');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // Ignore
    }
    return ['mimo-01', 'mimo-02', 'mimo-06'];
  });

  // Sync cart to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('mimo_cart', JSON.stringify(cart));
    } catch {
      // Ignore
    }
  }, [cart]);

  // Sync favorites to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('mimo_favorites', JSON.stringify(favorites));
    } catch {
      // Ignore
    }
  }, [favorites]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
    }, 2800);
  };

  const navigateTo: ShopContextType['navigateTo'] = (page, params) => {
    if (params?.productSlug) {
      const found = PRODUCTS.find((p) => p.slug === params.productSlug);
      if (found) {
        setSelectedProduct(found);
      }
    }

    if (params?.category !== undefined) {
      setSelectedCategory(params.category || null);
    }
    if (params?.collection !== undefined) {
      setSelectedCollection(params.collection || null);
    }
    if (params?.giftTag !== undefined) {
      setSelectedGiftTag(params.giftTag || null);
    }

    setCurrentPage(page);
    setIsCartOpen(false);
    setIsSearchOpen(false);
    setIsFilterOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addToCart = (product: Product, quantity = 1, selectedColor?: string) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id && item.selectedColor === selectedColor
      );
      if (existingIndex > -1) {
        const next = [...prev];
        next[existingIndex] = {
          ...next[existingIndex],
          quantity: next[existingIndex].quantity + quantity,
        };
        return next;
      }
      return [...prev, { product, quantity, selectedColor: selectedColor || product.colors?.[0] }];
    });
    showToast(`«${product.persianName}» به سبد خرید اضافه شد ✨`);
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
    showToast('محصول از سبد خرید حذف شد');
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.product.id === productId ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const toggleFavorite = (productId: string) => {
    setFavorites((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast('از علاقه‌مندی‌ها برداشته شد');
        return prev.filter((id) => id !== productId);
      } else {
        const item = PRODUCTS.find((p) => p.id === productId);
        showToast(`«${item?.persianName || 'محصول'}» به علاقه‌مندی‌ها اضافه شد 💖`);
        return [...prev, productId];
      }
    });
  };

  const isFavorite = (productId: string) => favorites.includes(productId);

  // Cart calculations
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const subtotal = cart.reduce((acc, item) => {
    const originalPrice = item.product.oldPrice || item.product.price;
    return acc + originalPrice * item.quantity;
  }, 0);

  const totalPayableProducts = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  const discountTotal = Math.max(0, subtotal - totalPayableProducts);

  const shippingFee =
    totalPayableProducts === 0 ? 0 : totalPayableProducts >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;

  const finalTotal = totalPayableProducts + shippingFee;

  return (
    <ShopContext.Provider
      value={{
        currentPage,
        selectedProduct,
        selectedCategory,
        selectedCollection,
        selectedGiftTag,
        navigateTo,
        cart,
        cartCount,
        subtotal,
        discountTotal,
        shippingFee,
        finalTotal,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        favorites,
        isFavorite,
        toggleFavorite,
        searchQuery,
        setSearchQuery,
        isSearchOpen,
        setIsSearchOpen,
        isFilterOpen,
        setIsFilterOpen,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};
