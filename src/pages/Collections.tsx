import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { COLLECTIONS } from '../data/collections';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { Sparkles, ArrowLeft, Layers } from 'lucide-react';
import { toPersianDigits } from '../utils/formatPrice';

export const Collections: React.FC = () => {
  const { selectedCollection } = useShop();
  const initialCollection =
    COLLECTIONS.find((c) => c.slug === selectedCollection) || COLLECTIONS[0];
  const [activeCollection, setActiveCollection] = useState(initialCollection);

  const collectionProducts = PRODUCTS.filter(activeCollection.filterCriteria);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Header */}
      <div className="border-b border-[#E8E2DA] pb-6 space-y-2">
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#E76F51]">
          <Layers className="w-4 h-4" />
          <span>کالکشن‌های اختصاصی</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#232120]">
          مجموعه‌های کیوریت‌شده میمو
        </h1>
        <p className="text-xs sm:text-sm text-[#736E6A] max-w-2xl leading-relaxed">
          داستان‌هایی پیرامون فضاهای زندگی، هدیه دادن و سبک شخصی. هر کالکشن با نگاهی یکپارچه چیده شده است.
        </p>

        {/* Collections Tab Selector */}
        <div className="flex items-center gap-2 overflow-x-auto pt-4 pb-2">
          {COLLECTIONS.map((col) => (
            <button
              key={col.id}
              onClick={() => setActiveCollection(col)}
              className={`px-4 py-2 rounded-2xl whitespace-nowrap text-xs font-bold transition-all ${
                activeCollection.id === col.id
                  ? 'bg-[#232120] text-white shadow-sm'
                  : 'bg-white border border-[#E8E2DA] text-[#736E6A] hover:text-[#232120]'
              }`}
            >
              {col.name}
            </button>
          ))}
        </div>
      </div>

      {/* Active Collection Spotlight Banner */}
      <div className="bg-gradient-to-r from-[#F7F3EE] via-white to-[#F7F3EE] p-6 sm:p-8 rounded-3xl border border-[#E8E2DA] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E76F51]">
            <Sparkles className="w-4 h-4" />
            <span>{activeCollection.tagline}</span>
          </div>
          <h2 className="text-2xl font-extrabold text-[#232120]">
            {activeCollection.name}
          </h2>
          <p className="text-xs sm:text-sm text-[#736E6A] leading-relaxed">
            {activeCollection.description}
          </p>
        </div>

        <div className="shrink-0 bg-white px-4 py-3 rounded-2xl border border-[#E8E2DA] text-xs text-[#736E6A]">
          شامل{' '}
          <strong className="text-[#232120] font-bold font-tabular text-sm">
            {toPersianDigits(collectionProducts.length)}
          </strong>{' '}
          آیتم منتخب
        </div>
      </div>

      {/* Collection Products Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
        {collectionProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};
