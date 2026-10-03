import React from 'react';
import { useShop } from '../context/ShopContext';
import { CATEGORIES } from '../data/categories';
import { ArrowLeft, Sparkles, Grid } from 'lucide-react';
import { toPersianDigits } from '../utils/formatPrice';

export const Categories: React.FC = () => {
  const { navigateTo } = useShop();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Page Header */}
      <div className="border-b border-[#E8E2DA] pb-6 space-y-2">
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#E76F51]">
          <Grid className="w-4 h-4" />
          <span>دسته‌بندی‌های موضوعی</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#232120]">
          جهان اسباب‌بازی و اکسسوری‌های میمو
        </h1>
        <p className="text-xs sm:text-sm text-[#736E6A] max-w-2xl leading-relaxed">
          هر دسته‌بندی با دقت و وسواس گلچین شده است تا بهترین ترکیب از هنر طراحی اسباب‌بازی، حس خوب و ماندگاری را به شما ارائه دهد.
        </p>
      </div>

      {/* Categories Grid (All 12 Categories) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {CATEGORIES.map((category) => (
          <div
            key={category.id}
            onClick={() => navigateTo('shop', { category: category.slug })}
            className="group cursor-pointer bg-white rounded-3xl p-6 border border-[#E8E2DA] hover:border-[#232120] transition-all hover:-translate-y-1 hover:shadow-md flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-base shadow-xs transition-transform group-hover:scale-110"
                  style={{ backgroundColor: `${category.color}25`, color: category.color }}
                >
                  <Sparkles className="w-6 h-6" />
                </div>
                <span className="text-xs text-[#736E6A] font-tabular bg-[#FAF8F5] px-2.5 py-1 rounded-full border border-[#E8E2DA]">
                  {toPersianDigits(category.itemCount)} محصول
                </span>
              </div>

              <div className="space-y-1">
                <span className="text-[11px] font-bold text-[#736E6A] tracking-wider uppercase">
                  {category.englishName}
                </span>
                <h3 className="text-lg font-extrabold text-[#232120] group-hover:text-[#E76F51] transition-colors">
                  {category.name}
                </h3>
                <p className="text-xs text-[#736E6A] leading-relaxed pt-2">
                  {category.description}
                </p>
              </div>
            </div>

            <div className="pt-6 border-t border-[#F5EFEB] mt-6 flex items-center justify-between text-xs font-bold text-[#232120] group-hover:text-[#E76F51]">
              <span>مشاهده محصولات این دسته</span>
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
