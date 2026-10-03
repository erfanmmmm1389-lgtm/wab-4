import React, { useState, useEffect, useRef } from 'react';
import { useShop } from '../context/ShopContext';
import { PRODUCTS } from '../data/products';
import { Search, X, ArrowLeft, Sparkles } from 'lucide-react';
import { formatPrice } from '../utils/formatPrice';

export const SearchOverlay: React.FC = () => {
  const { isSearchOpen, setIsSearchOpen, navigateTo } = useShop();
  const [searchTerm, setSearchTerm] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    } else {
      setSearchTerm('');
    }
  }, [isSearchOpen]);

  if (!isSearchOpen) return null;

  const quickTags = [
    'فیگور',
    'چراغ خواب',
    'عروسک پولیشی',
    'استیکر',
    'جاکلیدی',
    'میز کار',
    'پازل چوبی',
    'هدیه تولد',
  ];

  const filteredProducts = searchTerm.trim()
    ? PRODUCTS.filter((product) => {
        const query = searchTerm.toLowerCase().trim();
        return (
          product.persianName.toLowerCase().includes(query) ||
          product.englishName.toLowerCase().includes(query) ||
          product.category.toLowerCase().includes(query) ||
          product.subcategory.toLowerCase().includes(query) ||
          product.tags.some((tag) => tag.toLowerCase().includes(query)) ||
          product.description.toLowerCase().includes(query)
        );
      }).slice(0, 8)
    : [];

  const handleSelectProduct = (slug: string) => {
    setIsSearchOpen(false);
    navigateTo('product-details', { productSlug: slug });
  };

  const handleSelectTag = (tag: string) => {
    setSearchTerm(tag);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#232120]/40 backdrop-blur-xs flex items-start justify-center p-3 sm:p-6 animate-in fade-in">
      <div
        className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-[#E8E2DA] overflow-hidden my-6 animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="p-4 sm:p-5 border-b border-[#E8E2DA] flex items-center gap-3 bg-[#FAF8F5]">
          <Search className="w-5 h-5 text-[#736E6A] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="جستجو در میان اسباب‌بازی‌ها، فیگورها، اکسسوری‌ها..."
            className="flex-1 bg-transparent text-[#232120] text-sm sm:text-base outline-none placeholder:text-[#736E6A]"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="p-1 text-[#736E6A] hover:text-[#232120] rounded-full"
              aria-label="پاک کردن متن"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={() => setIsSearchOpen(false)}
            className="px-3 py-1.5 text-xs font-semibold text-[#736E6A] hover:text-[#232120] bg-white rounded-lg border border-[#E8E2DA] transition-colors"
          >
            بستن (Esc)
          </button>
        </div>

        {/* Quick Suggestion Tags */}
        <div className="px-5 py-3 bg-[#F7F3EE] border-b border-[#E8E2DA] flex items-center gap-2 overflow-x-auto text-xs text-[#736E6A]">
          <span className="shrink-0 flex items-center gap-1 font-medium">
            <Sparkles className="w-3.5 h-3.5 text-[#F4C95D]" /> پیشنهادات جستجو:
          </span>
          <div className="flex items-center gap-1.5 flex-nowrap">
            {quickTags.map((tag) => (
              <button
                key={tag}
                onClick={() => handleSelectTag(tag)}
                className="px-2.5 py-1 bg-white hover:bg-[#FAF8F5] border border-[#E8E2DA] rounded-full whitespace-nowrap text-[#232120] transition-colors text-[11px]"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Search Results */}
        <div className="max-h-96 overflow-y-auto p-4">
          {searchTerm.trim() === '' ? (
            <div className="text-center py-10 text-xs text-[#736E6A]">
              نام محصول، دسته‌بندی یا ویژگی مورد نظر خود را تایپ کنید.
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="text-center py-10 space-y-2">
              <p className="text-sm font-bold text-[#232120]">نتیجه‌ای برای «{searchTerm}» پیدا نشد</p>
              <p className="text-xs text-[#736E6A]">
                املا را بررسی کنید یا کلمات کلی‌تری مانند «فیگور» یا «چراغ» را جستجو کنید.
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              <p className="text-xs font-medium text-[#736E6A] mb-2">
                نتایج یافت شده ({filteredProducts.length} مورد):
              </p>
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  onClick={() => handleSelectProduct(product.slug)}
                  className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#FAF8F5] cursor-pointer transition-colors border border-transparent hover:border-[#E8E2DA]"
                >
                  <img
                    src={product.images[0]}
                    alt={product.persianName}
                    className="w-14 h-14 object-cover rounded-lg bg-[#F7F3EE] shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs sm:text-sm font-bold text-[#232120] truncate">
                      {product.persianName}
                    </h4>
                    <div className="flex items-center gap-2 text-[11px] text-[#736E6A] mt-0.5">
                      <span>{product.category}</span>
                      <span>·</span>
                      <span>{product.ageRange}</span>
                    </div>
                  </div>
                  <div className="text-left shrink-0">
                    <span className="text-xs sm:text-sm font-bold text-[#232120] font-tabular">
                      {formatPrice(product.price)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
