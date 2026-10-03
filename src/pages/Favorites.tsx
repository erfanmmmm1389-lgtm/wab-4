import React from 'react';
import { useShop } from '../context/ShopContext';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { Heart, Sparkles, ArrowLeft, Trash2 } from 'lucide-react';
import { toPersianDigits } from '../utils/formatPrice';

export const Favorites: React.FC = () => {
  const { favorites, navigateTo } = useShop();

  const favoriteProducts = PRODUCTS.filter((p) => favorites.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="border-b border-[#E8E2DA] pb-6 flex items-center justify-between">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#E76F51] mb-1">
            <Heart className="w-4 h-4 fill-current" />
            <span>لیست علاقه‌مندی‌ها</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#232120]">
            محصولات مورد علاقه شما
          </h1>
        </div>

        {favoriteProducts.length > 0 && (
          <span className="text-xs text-[#736E6A] font-tabular bg-white px-3 py-1.5 rounded-full border border-[#E8E2DA]">
            {toPersianDigits(favoriteProducts.length)} آیتم ذخیره‌شده
          </span>
        )}
      </div>

      {/* Main Content */}
      {favoriteProducts.length === 0 ? (
        <div className="py-20 text-center max-w-md mx-auto space-y-5 bg-white p-8 rounded-3xl border border-[#E8E2DA]">
          <div className="w-16 h-16 rounded-full bg-[#FAF8F5] border border-[#E8E2DA] flex items-center justify-center mx-auto text-[#E76F51]">
            <Heart className="w-8 h-8 stroke-1" />
          </div>
          <div className="space-y-1.5">
            <h2 className="text-base sm:text-lg font-bold text-[#232120]">
              هنوز چیزی را به علاقه‌مندی‌ها اضافه نکرده‌ای.
            </h2>
            <p className="text-xs text-[#736E6A] leading-relaxed">
              با کلیک روی آیکون قلب در کنار هر محصول، می‌توانید آن را برای بررسی یا خرید در آینده اینجا ذخیره کنید.
            </p>
          </div>
          <button
            onClick={() => navigateTo('shop')}
            className="px-6 py-3 bg-[#232120] hover:bg-[#383533] text-white text-xs sm:text-sm font-bold rounded-full transition-colors inline-flex items-center gap-2"
          >
            <span>بریم خرید</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
          {favoriteProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};
