import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { GIFT_GUIDE_OPTIONS } from '../data/giftGuides';
import { PRODUCTS, GIFT_BOX_IMAGE } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { Gift, Sparkles, ArrowLeft, HeartHandshake } from 'lucide-react';
import { formatPrice } from '../utils/formatPrice';

export const GiftGuide: React.FC = () => {
  const { selectedGiftTag, navigateTo } = useShop();
  const [activeTabTag, setActiveTabTag] = useState<string>(selectedGiftTag || 'تولد');

  const activeOption =
    GIFT_GUIDE_OPTIONS.find((opt) => opt.filterTag === activeTabTag) ||
    GIFT_GUIDE_OPTIONS[0];

  const giftProducts = PRODUCTS.filter((p) => {
    if (activeOption.filterTag === 'تولد') {
      return p.tags.includes('تولد') || p.tags.includes('هدیه');
    }
    if (activeOption.filterTag === 'دوست') {
      return p.tags.includes('دوست') || p.category === 'جاکلیدی' || p.category === 'بازی فکری';
    }
    if (activeOption.filterTag === 'نوجوان') {
      return p.tags.includes('نوجوان') || p.category === 'استیکر' || p.category === 'اکشن فیگور';
    }
    if (activeOption.filterTag === 'کلکسیون') {
      return p.tags.includes('کلکسیون') || p.ageRange === 'برای کلکسیون';
    }
    if (activeOption.filterTag === 'اتاق') {
      return p.tags.includes('اتاق') || p.category === 'اکسسوری اتاق';
    }
    if (activeOption.filterTag === 'کوچک') {
      return p.price <= 400000;
    }
    return p.giftable;
  }).slice(0, 8);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Page Header */}
      <div className="border-b border-[#E8E2DA] pb-6 space-y-2">
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#E76F51]">
          <Gift className="w-4 h-4" />
          <span>هدیه دادن هنر است</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#232120]">
          راهنمای جامع انتخاب هدیه میمو
        </h1>
        <p className="text-xs sm:text-sm text-[#736E6A] max-w-2xl leading-relaxed">
          فرقی نمی‌کند به دنبال یک کادوی تولد پرشکوه باشید یا یک یادگاری کوچک بی‌مناسبت برای خوشحال کردن دوست صمیمی‌تان؛ ما کار انتخاب را برای شما آسان کرده‌ایم.
        </p>

        {/* Gift Target Selector Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pt-4 pb-2">
          {GIFT_GUIDE_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              onClick={() => setActiveTabTag(opt.filterTag)}
              className={`px-4 py-2.5 rounded-2xl whitespace-nowrap text-xs font-bold transition-all flex items-center gap-2 ${
                activeOption.id === opt.id
                  ? 'bg-[#E76F51] text-white shadow-sm'
                  : 'bg-white border border-[#E8E2DA] text-[#736E6A] hover:text-[#232120]'
              }`}
            >
              <span>{opt.title}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Active Guide Card */}
      <div className="bg-white rounded-3xl border border-[#E8E2DA] p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xs">
        <div className="space-y-3 max-w-xl">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E76F51]">
            <Sparkles className="w-4 h-4" />
            <span>{activeOption.subtitle}</span>
          </div>
          <h2 className="text-2xl font-extrabold text-[#232120]">
            پیشنهادات ویژه {activeOption.title}
          </h2>
          <p className="text-xs sm:text-sm text-[#736E6A] leading-relaxed">
            {activeOption.description}
          </p>
          <div className="pt-2 text-xs text-[#736E6A]">
            بازه قیمتی پیشنهادی:{' '}
            <strong className="text-[#232120] font-bold font-tabular">
              {activeOption.priceRange}
            </strong>
          </div>
        </div>

        <div className="shrink-0 w-full md:w-auto">
          <button
            onClick={() => navigateTo('shop', { giftTag: activeOption.filterTag })}
            className="w-full md:w-auto px-6 py-3.5 bg-[#232120] hover:bg-[#383533] text-white text-xs sm:text-sm font-bold rounded-2xl transition-all shadow-sm flex items-center justify-center gap-2"
          >
            <span>دیدن تمام آیتم‌های این رده</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
        {giftProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Gift Packaging Notice */}
      <div className="bg-[#FAF8F5] border border-[#E8E2DA] rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-6">
        <div className="w-14 h-14 rounded-2xl bg-[#E76F51]/10 text-[#E76F51] flex items-center justify-center shrink-0">
          <Gift className="w-8 h-8" />
        </div>
        <div className="space-y-1 flex-1 text-center sm:text-right">
          <h3 className="text-base font-bold text-[#232120]">
            ارسال با بسته‌بندی هدیه و کارت تبریک اختصاصی
          </h3>
          <p className="text-xs text-[#736E6A] leading-relaxed">
            شما می‌توانید در مرحله تسویه حساب، گزینه بسته‌بندی هدیه را انتخاب کرده و پیام محبت‌آمیزتان را بنویسید تا مستقیماً به دست گیرنده برسد.
          </p>
        </div>
      </div>
    </div>
  );
};
