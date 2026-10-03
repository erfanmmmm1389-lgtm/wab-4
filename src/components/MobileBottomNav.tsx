import React from 'react';
import { useShop } from '../context/ShopContext';
import { Home, ShoppingBag, Grid, Heart, ShoppingCart } from 'lucide-react';
import { toPersianDigits } from '../utils/formatPrice';

export const MobileBottomNav: React.FC = () => {
  const {
    currentPage,
    navigateTo,
    cartCount,
    favorites,
    setIsCartOpen,
  } = useShop();

  const items = [
    {
      id: 'home',
      label: 'خانه',
      icon: Home,
      action: () => navigateTo('home'),
      active: currentPage === 'home',
    },
    {
      id: 'shop',
      label: 'فروشگاه',
      icon: ShoppingBag,
      action: () => navigateTo('shop'),
      active: currentPage === 'shop',
    },
    {
      id: 'categories',
      label: 'دسته‌ها',
      icon: Grid,
      action: () => navigateTo('categories'),
      active: currentPage === 'categories',
    },
    {
      id: 'favorites',
      label: 'علاقه‌مندی',
      icon: Heart,
      action: () => navigateTo('favorites'),
      active: currentPage === 'favorites',
      badge: favorites.length > 0 ? favorites.length : null,
    },
    {
      id: 'cart',
      label: 'سبد',
      icon: ShoppingCart,
      action: () => setIsCartOpen(true),
      active: false,
      badge: cartCount > 0 ? cartCount : null,
    },
  ];

  return (
    <nav
      aria-label="منوی دسترسی سریع موبایل"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-md border-t border-[#E8E2DA] pb-safe"
    >
      <div className="grid grid-cols-5 h-16 max-w-md mx-auto items-center px-1">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={item.action}
              className={`flex flex-col items-center justify-center gap-1 py-1 px-1 relative transition-colors focus:outline-none ${
                item.active ? 'text-[#E76F51]' : 'text-[#736E6A] hover:text-[#232120]'
              }`}
            >
              <div className="relative">
                <Icon className={`w-5 h-5 ${item.active ? 'stroke-[2.5px]' : 'stroke-2'}`} />
                {item.badge !== null && item.badge !== undefined && (
                  <span className="absolute -top-1.5 -right-2 bg-[#E76F51] text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center font-tabular shadow-sm">
                    {toPersianDigits(item.badge)}
                  </span>
                )}
              </div>
              <span className={`text-[11px] leading-none ${item.active ? 'font-bold' : 'font-medium'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
