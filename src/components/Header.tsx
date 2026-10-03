import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { Search, Heart, ShoppingBag, Menu, X, Sparkles } from 'lucide-react';
import { toPersianDigits } from '../utils/formatPrice';

export const Header: React.FC = () => {
  const {
    currentPage,
    navigateTo,
    cartCount,
    favorites,
    setIsCartOpen,
    setIsSearchOpen,
  } = useShop();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'فروشگاه', page: 'shop' as const },
    { label: 'دسته‌بندی‌ها', page: 'categories' as const },
    { label: 'کالکشن‌ها', page: 'collections' as const },
    { label: 'راهنمای هدیه', page: 'gift-guide' as const },
    { label: 'درباره میمو', page: 'about' as const },
    { label: 'تماس و پشتیبانی', page: 'contact' as const },
  ];

  return (
    <>
      {/* Slim Top Notice Banner - dismissible or quiet */}
      <div className="bg-[#F4C95D]/20 border-b border-[#F4C95D]/30 py-1.5 px-4 text-center text-xs text-[#232120] font-medium flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5 text-[#E76F51] shrink-0" />
        <span>ارسال رایگان برای خریدهای بالای ۶۰۰ هزار تومان در سراسر کشور</span>
      </div>

      {/* Main Header adhering to the 3-zone contract */}
      <header className="sticky top-0 z-40 bg-[#FAF8F5]/90 backdrop-blur-md border-b border-[#E8E2DA] transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Zone 1: Brand Wordmark */}
          <div className="flex items-center gap-3">
            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-[#232120] hover:bg-[#F5EFEB] rounded-lg transition-colors"
              aria-label="منوی موبایل"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <button
              onClick={() => navigateTo('home')}
              className="group flex items-center gap-2 text-right focus:outline-none"
              aria-label="صفحه اصلی میمو"
            >
              <div className="w-9 h-9 rounded-xl bg-[#E76F51] text-white flex items-center justify-center font-bold text-lg shadow-sm group-hover:scale-105 transition-transform">
                M
              </div>
              <span className="text-xl font-extrabold tracking-tight text-[#232120]">
                MIMO <span className="text-[#E76F51] font-semibold text-base">| میمو</span>
              </span>
            </button>
          </div>

          {/* Zone 2: Navigation Links (Clean text with subtle underline) */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#736E6A]">
            {navLinks.map((link) => {
              const isActive = currentPage === link.page;
              return (
                <button
                  key={link.page}
                  onClick={() => navigateTo(link.page)}
                  className={`transition-colors whitespace-nowrap py-1 relative hover:text-[#232120] ${
                    isActive ? 'text-[#232120] font-semibold' : ''
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#E76F51] rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Primary Actions (Search, Favorites, Cart) */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Search Button */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="p-2.5 text-[#232120] hover:bg-[#F5EFEB] rounded-full transition-colors relative"
              aria-label="جستجوی محصولات"
              title="جستجو"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Favorites Button */}
            <button
              onClick={() => navigateTo('favorites')}
              className="p-2.5 text-[#232120] hover:bg-[#F5EFEB] rounded-full transition-colors relative"
              aria-label="لیست علاقه‌مندی‌ها"
              title="علاقه‌مندی‌ها"
            >
              <Heart className={`w-5 h-5 ${favorites.length > 0 ? 'text-[#E76F51]' : ''}`} />
              {favorites.length > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-[#E76F51] text-white text-[10px] font-bold rounded-full flex items-center justify-center font-tabular">
                  {toPersianDigits(favorites.length)}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="flex items-center gap-2 px-3 py-2 bg-[#232120] hover:bg-[#383533] text-white rounded-full text-xs font-semibold shadow-sm transition-all active:scale-95"
              aria-label="مشاهده سبد خرید"
            >
              <ShoppingBag className="w-4 h-4 text-[#F4C95D]" />
              <span className="hidden sm:inline">سبد خرید</span>
              <span className="bg-[#FAF8F5]/20 text-white px-1.5 py-0.5 rounded-full text-[11px] font-tabular">
                {toPersianDigits(cartCount)}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#FAF8F5] border-b border-[#E8E2DA] px-4 py-4 space-y-2 animate-in fade-in slide-in-from-top-2 duration-150">
            {navLinks.map((link) => (
              <button
                key={link.page}
                onClick={() => {
                  navigateTo(link.page);
                  setMobileMenuOpen(false);
                }}
                className={`w-full text-right px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  currentPage === link.page
                    ? 'bg-[#F4C95D]/20 text-[#232120] font-semibold'
                    : 'text-[#736E6A] hover:bg-[#F5EFEB]'
                }`}
              >
                {link.label}
              </button>
            ))}
            <div className="pt-2 border-t border-[#E8E2DA] flex justify-between text-xs text-[#736E6A]">
              <span>پشتیبانی: ۰۲۱-۸۸۴۵۰۰۰۰</span>
              <span>ساعات کاری: ۹ الی ۲۱</span>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
