import React from 'react';
import { Product } from '../types';
import { useShop } from '../context/ShopContext';
import { Heart, Plus, Sparkles, Gift } from 'lucide-react';
import { formatPrice, toPersianDigits } from '../utils/formatPrice';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { navigateTo, addToCart, toggleFavorite, isFavorite } = useShop();
  const favorited = isFavorite(product.id);

  const handleCardClick = () => {
    navigateTo('product-details', { productSlug: product.slug });
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, 1);
  };

  const handleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleFavorite(product.id);
  };

  // Determine top subtle badge (maximum 1 quiet badge)
  let statusBadge: { text: string; colorClass: string } | null = null;
  if (product.discount && product.discount > 0) {
    statusBadge = { text: `${toPersianDigits(product.discount)}٪ تخفیف`, colorClass: 'text-[#E76F51]' };
  } else if (product.newArrival) {
    statusBadge = { text: 'تازه رسیده', colorClass: 'text-[#6B9AC4]' };
  } else if (product.bestSeller) {
    statusBadge = { text: 'محبوب‌ترین', colorClass: 'text-[#F4C95D]' };
  }

  return (
    <article
      onClick={handleCardClick}
      className="group cursor-pointer flex flex-col h-full bg-white rounded-2xl border border-[#E8E2DA] overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
    >
      {/* Product Image Frame */}
      <div className="relative aspect-[4/3] bg-[#F7F3EE] overflow-hidden flex items-center justify-center p-3">
        <img
          src={product.images[0]}
          alt={product.persianName}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover rounded-xl transition-transform duration-300 group-hover:scale-105"
        />

        {/* Favorite Button */}
        <button
          onClick={handleFavorite}
          aria-label={favorited ? 'حذف از علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'}
          className={`absolute top-2.5 left-2.5 w-8 h-8 rounded-full flex items-center justify-center transition-all shadow-sm ${
            favorited
              ? 'bg-[#E76F51] text-white'
              : 'bg-white/90 text-[#736E6A] hover:text-[#E76F51] hover:bg-white'
          }`}
        >
          <Heart className={`w-4 h-4 ${favorited ? 'fill-current' : ''}`} />
        </button>

        {/* Quick Add Button on Hover / Mobile friendly */}
        <button
          onClick={handleAddToCart}
          aria-label="افزودن سریع به سبد خرید"
          className="absolute bottom-2.5 left-2.5 w-9 h-9 rounded-full bg-[#232120] text-white flex items-center justify-center shadow-md opacity-95 hover:bg-[#E76F51] active:scale-95 transition-all"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      {/* Card Content */}
      <div className="p-3.5 sm:p-4 flex flex-col flex-1 justify-between gap-2.5">
        <div>
          {/* Metadata line: Category · Age / Giftable */}
          <div className="flex items-center justify-between text-xs text-[#736E6A] mb-1">
            <div className="flex items-center gap-1.5 truncate">
              <span>{product.category}</span>
              <span aria-hidden="true" className="text-[#C4BCB1]">·</span>
              <span className="truncate">{product.ageRange}</span>
            </div>
            {statusBadge && (
              <span className={`text-[11px] font-bold shrink-0 ${statusBadge.colorClass}`}>
                {statusBadge.text}
              </span>
            )}
          </div>

          {/* Product Title */}
          <h3 className="text-sm sm:text-base font-bold text-[#232120] line-clamp-2 leading-snug group-hover:text-[#E76F51] transition-colors">
            {product.persianName}
          </h3>
        </div>

        {/* Price & Gift Indicator */}
        <div className="pt-2 border-t border-[#F5EFEB] flex items-center justify-between gap-2">
          <div className="flex flex-col">
            {product.oldPrice && (
              <span className="text-[11px] text-[#736E6A] line-through font-tabular">
                {formatPrice(product.oldPrice, false)}
              </span>
            )}
            <span className="text-sm sm:text-base font-bold text-[#232120] font-tabular">
              {formatPrice(product.price)}
            </span>
          </div>

          {product.giftable && (
            <div
              title="مناسب برای هدیه"
              className="flex items-center gap-1 text-[11px] text-[#67B99A] font-medium"
            >
              <Gift className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">مناسب هدیه</span>
            </div>
          )}
        </div>
      </div>
    </article>
  );
};
