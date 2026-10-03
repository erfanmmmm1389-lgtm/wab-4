import React from 'react';
import { Product } from '../types';
import { ProductCard } from './ProductCard';
import { Sparkles } from 'lucide-react';

interface ProductGridProps {
  products: Product[];
  emptyMessage?: string;
  onResetFilters?: () => void;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  emptyMessage = 'محصولی با این مشخصات یافت نشد.',
  onResetFilters,
}) => {
  if (products.length === 0) {
    return (
      <div className="py-16 text-center bg-white rounded-2xl border border-[#E8E2DA] p-8 max-w-lg mx-auto my-8">
        <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-[#FAF8F5] flex items-center justify-center text-[#736E6A]">
          <Sparkles className="w-6 h-6 text-[#F4C95D]" />
        </div>
        <h3 className="text-base font-bold text-[#232120] mb-2">{emptyMessage}</h3>
        <p className="text-xs text-[#736E6A] mb-6">
          می‌توانید فیلترها را تغییر دهید یا واژه جستجوی دیگری را امتحان کنید.
        </p>
        {onResetFilters && (
          <button
            onClick={onResetFilters}
            className="px-5 py-2.5 bg-[#232120] hover:bg-[#383533] text-white text-xs font-semibold rounded-full transition-colors"
          >
            پاک کردن تمام فیلترها
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};
