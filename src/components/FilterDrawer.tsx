import React from 'react';
import { useShop } from '../context/ShopContext';
import { CATEGORIES } from '../data/categories';
import { AgeGroup } from '../types';
import { X, Check, RotateCcw } from 'lucide-react';
import { formatPrice } from '../utils/formatPrice';

export interface FilterState {
  category: string | null;
  ageRange: AgeGroup | null;
  maxPrice: number;
  giftableOnly: boolean;
  collectibleOnly: boolean;
  inStockOnly: boolean;
  discountedOnly: boolean;
}

interface FilterProps {
  filters: FilterState;
  onChange: (next: FilterState) => void;
  onReset: () => void;
}

export const FilterDrawer: React.FC<FilterProps> = ({ filters, onChange, onReset }) => {
  const { isFilterOpen, setIsFilterOpen } = useShop();

  const ageGroups: AgeGroup[] = [
    '۳ تا ۵ سال',
    '۶ تا ۸ سال',
    '۹ تا ۱۲ سال',
    '۱۳ تا ۱۶ سال',
    '۱۷ سال به بالا',
    'برای کلکسیون',
  ];

  const content = (
    <div className="space-y-6 text-sm text-[#232120]">
      {/* Category selection */}
      <div>
        <h4 className="font-bold text-xs uppercase tracking-wider text-[#736E6A] mb-3">
          دسته‌بندی‌ها
        </h4>
        <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
          <button
            onClick={() => onChange({ ...filters, category: null })}
            className={`w-full text-right px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center justify-between ${
              filters.category === null
                ? 'bg-[#E76F51]/10 text-[#E76F51] font-bold'
                : 'hover:bg-[#F5EFEB] text-[#232120]'
            }`}
          >
            <span>همه دسته‌ها</span>
            {filters.category === null && <Check className="w-3.5 h-3.5" />}
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onChange({ ...filters, category: cat.slug })}
              className={`w-full text-right px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center justify-between ${
                filters.category === cat.slug
                  ? 'bg-[#E76F51]/10 text-[#E76F51] font-bold'
                  : 'hover:bg-[#F5EFEB] text-[#232120]'
              }`}
            >
              <span>{cat.name}</span>
              {filters.category === cat.slug && <Check className="w-3.5 h-3.5" />}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <h4 className="font-bold text-xs uppercase tracking-wider text-[#736E6A]">
            سقف قیمت
          </h4>
          <span className="text-xs font-bold text-[#E76F51] font-tabular">
            تا {formatPrice(filters.maxPrice)}
          </span>
        </div>
        <input
          type="range"
          min={100000}
          max={1600000}
          step={50000}
          value={filters.maxPrice}
          onChange={(e) => onChange({ ...filters, maxPrice: Number(e.target.value) })}
          className="w-full accent-[#E76F51] cursor-pointer"
        />
        <div className="flex justify-between text-[11px] text-[#736E6A] mt-1 font-tabular">
          <span>۱۰۰,۰۰۰ تومان</span>
          <span>۱,۶۰۰,۰۰۰ تومان</span>
        </div>
      </div>

      {/* Age Group */}
      <div>
        <h4 className="font-bold text-xs uppercase tracking-wider text-[#736E6A] mb-2.5">
          رده سنی و کاربری
        </h4>
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => onChange({ ...filters, ageRange: null })}
            className={`px-3 py-1.5 rounded-lg text-xs transition-colors ${
              filters.ageRange === null
                ? 'bg-[#232120] text-white font-semibold'
                : 'bg-[#F7F3EE] text-[#736E6A] hover:bg-[#EAE3DB]'
            }`}
          >
            همه سنین
          </button>
          {ageGroups.map((age) => (
            <button
              key={age}
              onClick={() => onChange({ ...filters, ageRange: filters.ageRange === age ? null : age })}
              className={`px-3 py-1.5 rounded-lg text-xs transition-colors ${
                filters.ageRange === age
                  ? 'bg-[#232120] text-white font-semibold'
                  : 'bg-[#F7F3EE] text-[#736E6A] hover:bg-[#EAE3DB]'
              }`}
            >
              {age}
            </button>
          ))}
        </div>
      </div>

      {/* Quick Toggles */}
      <div className="space-y-3 pt-2 border-t border-[#E8E2DA]">
        <label className="flex items-center justify-between cursor-pointer select-none">
          <span className="text-xs font-medium">فقط مناسب برای هدیه</span>
          <input
            type="checkbox"
            checked={filters.giftableOnly}
            onChange={(e) => onChange({ ...filters, giftableOnly: e.target.checked })}
            className="w-4 h-4 accent-[#E76F51] rounded"
          />
        </label>

        <label className="flex items-center justify-between cursor-pointer select-none">
          <span className="text-xs font-medium">فقط محصولات کلکسیونی</span>
          <input
            type="checkbox"
            checked={filters.collectibleOnly}
            onChange={(e) => onChange({ ...filters, collectibleOnly: e.target.checked })}
            className="w-4 h-4 accent-[#E76F51] rounded"
          />
        </label>

        <label className="flex items-center justify-between cursor-pointer select-none">
          <span className="text-xs font-medium">فقط کالاهای موجود در انبار</span>
          <input
            type="checkbox"
            checked={filters.inStockOnly}
            onChange={(e) => onChange({ ...filters, inStockOnly: e.target.checked })}
            className="w-4 h-4 accent-[#E76F51] rounded"
          />
        </label>

        <label className="flex items-center justify-between cursor-pointer select-none">
          <span className="text-xs font-medium">فقط کالاهای دارای تخفیف</span>
          <input
            type="checkbox"
            checked={filters.discountedOnly}
            onChange={(e) => onChange({ ...filters, discountedOnly: e.target.checked })}
            className="w-4 h-4 accent-[#E76F51] rounded"
          />
        </label>
      </div>

      {/* Reset Filter Button */}
      <button
        onClick={onReset}
        className="w-full py-2.5 px-4 bg-[#F7F3EE] hover:bg-[#EAE3DB] text-[#232120] text-xs font-semibold rounded-xl transition-colors flex items-center justify-center gap-2"
      >
        <RotateCcw className="w-3.5 h-3.5" />
        <span>پاک کردن فیلترها</span>
      </button>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar Container */}
      <aside className="hidden lg:block w-64 bg-white p-5 rounded-2xl border border-[#E8E2DA] h-fit sticky top-24">
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#E8E2DA]">
          <h3 className="text-sm font-bold text-[#232120]">فیلترهای پیشرفته</h3>
          <button
            onClick={onReset}
            className="text-[11px] text-[#736E6A] hover:text-[#E76F51] transition-colors"
          >
            بازنشانی
          </button>
        </div>
        {content}
      </aside>

      {/* Mobile Drawer (Bottom Sheet) */}
      {isFilterOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex items-end">
          <div
            onClick={() => setIsFilterOpen(false)}
            className="fixed inset-0 bg-[#232120]/40 backdrop-blur-xs animate-in fade-in"
          />
          <div className="relative w-full max-h-[85vh] bg-white rounded-t-3xl p-6 shadow-2xl overflow-y-auto animate-in slide-in-from-bottom duration-200">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#E8E2DA]">
              <h3 className="text-base font-bold text-[#232120]">فیلتر محصولات</h3>
              <button
                onClick={() => setIsFilterOpen(false)}
                className="p-1.5 text-[#736E6A] hover:text-[#232120] rounded-full"
                aria-label="بستن فیلترها"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {content}

            <div className="mt-6 pt-4 border-t border-[#E8E2DA] sticky bottom-0 bg-white">
              <button
                onClick={() => setIsFilterOpen(false)}
                className="w-full py-3 bg-[#232120] text-white text-sm font-bold rounded-xl shadow-sm"
              >
                اعمال فیلترها
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
