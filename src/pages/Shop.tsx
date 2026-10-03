import React, { useState, useMemo, useEffect } from 'react';
import { useShop } from '../context/ShopContext';
import { PRODUCTS } from '../data/products';
import { CATEGORIES } from '../data/categories';
import { ProductGrid } from '../components/ProductGrid';
import { FilterDrawer, FilterState } from '../components/FilterDrawer';
import { SlidersHorizontal, ArrowUpDown, Search, X } from 'lucide-react';
import { toPersianDigits } from '../utils/formatPrice';

export const Shop: React.FC = () => {
  const {
    selectedCategory,
    selectedCollection,
    selectedGiftTag,
    setIsFilterOpen,
  } = useShop();

  // Search input inside shop page
  const [keyword, setKeyword] = useState('');

  // Sorting
  type SortOption = 'newest' | 'best-seller' | 'rating' | 'price-asc' | 'price-desc' | 'discount';
  const [sortBy, setSortBy] = useState<SortOption>('newest');

  // Filter state
  const [filters, setFilters] = useState<FilterState>({
    category: selectedCategory,
    ageRange: null,
    maxPrice: 1600000,
    giftableOnly: selectedGiftTag !== null,
    collectibleOnly: false,
    inStockOnly: false,
    discountedOnly: false,
  });

  // Keep in sync if selectedCategory changes externally
  useEffect(() => {
    if (selectedCategory !== undefined) {
      setFilters((prev) => ({ ...prev, category: selectedCategory }));
    }
  }, [selectedCategory]);

  const handleResetFilters = () => {
    setFilters({
      category: null,
      ageRange: null,
      maxPrice: 1600000,
      giftableOnly: false,
      collectibleOnly: false,
      inStockOnly: false,
      discountedOnly: false,
    });
    setKeyword('');
    setSortBy('newest');
  };

  // Filter & Sort logic
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      // Keyword search
      if (keyword.trim()) {
        const q = keyword.toLowerCase().trim();
        const matches =
          product.persianName.toLowerCase().includes(q) ||
          product.englishName.toLowerCase().includes(q) ||
          product.tags.some((t) => t.toLowerCase().includes(q)) ||
          product.category.toLowerCase().includes(q);
        if (!matches) return false;
      }

      // Category filter
      if (filters.category && product.category !== filters.category) {
        return false;
      }

      // Age group filter
      if (filters.ageRange && product.ageRange !== filters.ageRange) {
        return false;
      }

      // Price filter
      if (product.price > filters.maxPrice) {
        return false;
      }

      // Giftable
      if (filters.giftableOnly && !product.giftable) {
        return false;
      }

      // Collectible
      if (filters.collectibleOnly && product.ageRange !== 'برای کلکسیون' && !product.tags.includes('کلکسیون')) {
        return false;
      }

      // In stock
      if (filters.inStockOnly && product.stock <= 0) {
        return false;
      }

      // Discounted
      if (filters.discountedOnly && (!product.discount || product.discount <= 0)) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return (b.newArrival ? 1 : 0) - (a.newArrival ? 1 : 0);
        case 'best-seller':
          return (b.bestSeller ? 1 : 0) - (a.bestSeller ? 1 : 0);
        case 'rating':
          return b.rating - a.rating;
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'discount':
          return (b.discount || 0) - (a.discount || 0);
        default:
          return 0;
      }
    });
  }, [keyword, filters, sortBy]);

  // Active filter count calculation
  const activeFiltersCount =
    (filters.category ? 1 : 0) +
    (filters.ageRange ? 1 : 0) +
    (filters.maxPrice < 1600000 ? 1 : 0) +
    (filters.giftableOnly ? 1 : 0) +
    (filters.collectibleOnly ? 1 : 0) +
    (filters.inStockOnly ? 1 : 0) +
    (filters.discountedOnly ? 1 : 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header section */}
      <div className="border-b border-[#E8E2DA] pb-6">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#232120]">فروشگاه میمو</h1>
        <p className="text-xs sm:text-sm text-[#736E6A] mt-1.5">
          از چیزهای کوچک و بامزه تا آیتم‌های خاص برای کلکسیون.
        </p>

        {/* Category Horizontal Quick-Tabs (Interactive buttons) */}
        <div className="flex items-center gap-2 overflow-x-auto pt-4 pb-1 text-xs">
          <button
            onClick={() => setFilters({ ...filters, category: null })}
            className={`px-3 py-1.5 rounded-full whitespace-nowrap transition-colors ${
              filters.category === null
                ? 'bg-[#232120] text-white font-bold'
                : 'bg-white border border-[#E8E2DA] text-[#736E6A] hover:text-[#232120]'
            }`}
          >
            همه محصولات
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilters({ ...filters, category: cat.slug })}
              className={`px-3 py-1.5 rounded-full whitespace-nowrap transition-colors ${
                filters.category === cat.slug
                  ? 'bg-[#232120] text-white font-bold'
                  : 'bg-white border border-[#E8E2DA] text-[#736E6A] hover:text-[#232120]'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Controls Bar: Search, Mobile filter trigger, Sorting, Count */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white p-3 sm:p-4 rounded-2xl border border-[#E8E2DA]">
        {/* Search inside shop */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#736E6A] absolute right-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="جستجو در این بخش..."
            className="w-full bg-[#FAF8F5] border border-[#E8E2DA] rounded-xl pr-9 pl-8 py-2 text-xs text-[#232120] outline-none focus:border-[#232120]"
          />
          {keyword && (
            <button
              onClick={() => setKeyword('')}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#736E6A] hover:text-[#232120]"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 justify-between sm:justify-end">
          {/* Mobile Filter Button */}
          <button
            onClick={() => setIsFilterOpen(true)}
            className="lg:hidden flex items-center gap-2 px-3 py-2 bg-[#FAF8F5] border border-[#E8E2DA] text-[#232120] text-xs font-semibold rounded-xl"
          >
            <SlidersHorizontal className="w-4 h-4 text-[#E76F51]" />
            <span>فیلترها</span>
            {activeFiltersCount > 0 && (
              <span className="w-4 h-4 bg-[#E76F51] text-white text-[10px] rounded-full flex items-center justify-center font-tabular font-bold">
                {toPersianDigits(activeFiltersCount)}
              </span>
            )}
          </button>

          {/* Sorting Dropdown */}
          <div className="flex items-center gap-1.5 text-xs text-[#736E6A]">
            <ArrowUpDown className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden sm:inline">مرتب‌سازی:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="bg-[#FAF8F5] border border-[#E8E2DA] text-[#232120] rounded-xl px-2.5 py-2 text-xs font-medium outline-none cursor-pointer"
            >
              <option value="newest">جدیدترین</option>
              <option value="best-seller">پرفروش‌ترین</option>
              <option value="rating">محبوب‌ترین (امتیاز)</option>
              <option value="price-asc">ارزان‌ترین</option>
              <option value="price-desc">گران‌ترین</option>
              <option value="discount">بیشترین تخفیف</option>
            </select>
          </div>

          {/* Product Count */}
          <div className="text-xs text-[#736E6A] font-medium hidden md:block">
            <span className="font-bold text-[#232120] font-tabular">
              {toPersianDigits(filteredProducts.length)}
            </span>{' '}
            محصول
          </div>
        </div>
      </div>

      {/* Main Content Layout (Sidebar on Desktop + Product Grid) */}
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* Filter Drawer / Sidebar */}
        <FilterDrawer
          filters={filters}
          onChange={setFilters}
          onReset={handleResetFilters}
        />

        {/* Product Grid Area */}
        <div className="flex-1 w-full">
          <ProductGrid
            products={filteredProducts}
            onResetFilters={handleResetFilters}
          />
        </div>
      </div>
    </div>
  );
};
