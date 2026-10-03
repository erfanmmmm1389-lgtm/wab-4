import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import {
  Heart,
  ShoppingBag,
  Plus,
  Minus,
  Sparkles,
  Gift,
  ShieldCheck,
  Truck,
  Star,
  ChevronRight,
  Package,
  Layers,
  Clock,
} from 'lucide-react';
import { formatPrice, toPersianDigits } from '../utils/formatPrice';

export const ProductDetails: React.FC = () => {
  const {
    selectedProduct,
    addToCart,
    toggleFavorite,
    isFavorite,
    navigateTo,
    setIsCartOpen,
  } = useShop();

  // If no product is selected, fallback to the first featured product
  const product = selectedProduct || PRODUCTS[0];
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0] || '');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'desc' | 'specs' | 'reviews'>('desc');

  const favorited = isFavorite(product.id);

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedColor);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity, selectedColor);
    setIsCartOpen(false);
    navigateTo('checkout');
  };

  // Related products
  const relatedProducts = PRODUCTS.filter(
    (p) => p.id !== product.id && (p.category === product.category || p.tags.some((t) => product.tags.includes(t)))
  ).slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      {/* Breadcrumb */}
      <nav aria-label="موقعیت فعلی در سایت" className="flex items-center gap-2 text-xs text-[#736E6A]">
        <button
          onClick={() => navigateTo('home')}
          className="hover:text-[#232120] transition-colors"
        >
          خانه
        </button>
        <span aria-hidden="true">/</span>
        <button
          onClick={() => navigateTo('shop')}
          className="hover:text-[#232120] transition-colors"
        >
          فروشگاه
        </button>
        <span aria-hidden="true">/</span>
        <button
          onClick={() => navigateTo('shop', { category: product.category })}
          className="hover:text-[#232120] transition-colors"
        >
          {product.category}
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-[#232120] font-semibold truncate max-w-xs">{product.persianName}</span>
      </nav>

      {/* Main PDP Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Gallery Column (Sticky left on desktop) */}
        <div className="lg:col-span-6 space-y-4">
          {/* Main Large Image */}
          <div className="relative aspect-[4/3] bg-white rounded-3xl border border-[#E8E2DA] overflow-hidden p-4 flex items-center justify-center shadow-xs">
            <img
              src={product.images[selectedImageIndex] || product.images[0]}
              alt={product.persianName}
              className="w-full h-full object-cover rounded-2xl transition-all duration-300"
            />
            {product.giftable && (
              <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-full border border-[#E8E2DA] text-xs font-bold text-[#67B99A] flex items-center gap-1.5 shadow-sm">
                <Gift className="w-4 h-4 text-[#67B99A]" />
                <span>مناسب برای هدیه</span>
              </div>
            )}
            <button
              onClick={() => toggleFavorite(product.id)}
              className={`absolute top-4 left-4 w-10 h-10 rounded-full flex items-center justify-center transition-all shadow-sm ${
                favorited
                  ? 'bg-[#E76F51] text-white'
                  : 'bg-white/90 text-[#736E6A] hover:text-[#E76F51] hover:bg-white'
              }`}
              aria-label={favorited ? 'حذف از علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'}
            >
              <Heart className={`w-5 h-5 ${favorited ? 'fill-current' : ''}`} />
            </button>
          </div>

          {/* Thumbnails row */}
          {product.images.length > 1 && (
            <div className="flex gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all p-1 bg-white ${
                    selectedImageIndex === idx ? 'border-[#E76F51] scale-95' : 'border-[#E8E2DA]'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover rounded-xl" />
                </button>
              ))}
            </div>
          )}

          {/* Trust Guarantees under Gallery */}
          <div className="grid grid-cols-3 gap-3 p-4 bg-[#F7F3EE] rounded-2xl border border-[#E8E2DA] text-center text-xs text-[#736E6A]">
            <div className="space-y-1">
              <Truck className="w-4 h-4 mx-auto text-[#E76F51]" />
              <span className="block font-bold text-[#232120]">ارسال فوری</span>
              <span className="text-[10px]">پست پیشتاز سراسری</span>
            </div>
            <div className="space-y-1">
              <ShieldCheck className="w-4 h-4 mx-auto text-[#67B99A]" />
              <span className="block font-bold text-[#232120]">سلامت فیزیکی</span>
              <span className="text-[10px]">ضمانت تحویل سالم</span>
            </div>
            <div className="space-y-1">
              <Gift className="w-4 h-4 mx-auto text-[#F4C95D]" />
              <span className="block font-bold text-[#232120]">بسته‌بندی کادویی</span>
              <span className="text-[10px]">امکان درج یادداشت</span>
            </div>
          </div>
        </div>

        {/* Purchase Module Column */}
        <div className="lg:col-span-6 bg-white p-6 sm:p-8 rounded-3xl border border-[#E8E2DA] space-y-6">
          {/* Metadata & Title */}
          <div>
            <div className="flex items-center gap-2 text-xs text-[#736E6A] mb-2">
              <span className="font-semibold text-[#E76F51]">{product.category}</span>
              <span>·</span>
              <span>{product.subcategory}</span>
              <span>·</span>
              <span className="bg-[#FAF8F5] px-2 py-0.5 rounded-full border border-[#E8E2DA] text-[11px]">
                {product.ageRange}
              </span>
            </div>

            <h1 className="text-xl sm:text-2xl font-extrabold text-[#232120] leading-snug">
              {product.persianName}
            </h1>
            <p className="text-xs text-[#736E6A] font-medium mt-1">
              {product.englishName}
            </p>

            {/* Rating & Reviews Count */}
            <div className="flex items-center gap-3 mt-3 text-xs text-[#736E6A]">
              <div className="flex items-center gap-1 text-[#F4C95D]">
                <Star className="w-4 h-4 fill-current" />
                <span className="font-bold text-[#232120] font-tabular">
                  {toPersianDigits(product.rating)}
                </span>
              </div>
              <span>·</span>
              <span className="font-tabular text-[#736E6A]">
                {toPersianDigits(product.reviewCount)} نظر ثبت‌شده
              </span>
              <span>·</span>
              <span className="text-[#67B99A] font-bold">
                {product.stock > 0 ? `موجود در انبار (${toPersianDigits(product.stock)} عدد)` : 'ناموجود'}
              </span>
            </div>
          </div>

          {/* Pricing Box */}
          <div className="p-4 bg-[#FAF8F5] rounded-2xl border border-[#E8E2DA] flex items-center justify-between">
            <div>
              <span className="text-xs text-[#736E6A] block mb-1">قیمت نهایی:</span>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-extrabold text-[#232120] font-tabular">
                  {formatPrice(product.price)}
                </span>
                {product.oldPrice && (
                  <span className="text-sm text-[#736E6A] line-through font-tabular">
                    {formatPrice(product.oldPrice, false)}
                  </span>
                )}
              </div>
            </div>

            {product.discount && product.discount > 0 && (
              <div className="bg-[#E76F51] text-white px-3 py-1.5 rounded-xl font-bold text-xs font-tabular">
                {toPersianDigits(product.discount)}٪ تخفیف ویژه
              </div>
            )}
          </div>

          {/* Color Selector */}
          {product.colors && product.colors.length > 0 && (
            <div className="space-y-2">
              <label className="text-xs font-bold text-[#232120] block">
                انتخاب رنگ یا طرح: <span className="text-[#E76F51]">{selectedColor}</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((c) => (
                  <button
                    key={c}
                    onClick={() => setSelectedColor(c)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-medium border transition-colors ${
                      selectedColor === c
                        ? 'border-[#232120] bg-[#232120] text-white font-bold'
                        : 'border-[#E8E2DA] bg-white text-[#736E6A] hover:border-[#232120]'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity & CTA Buttons */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-3">
              {/* Stepper */}
              <div className="flex items-center border border-[#E8E2DA] rounded-xl bg-[#FAF8F5] p-1">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2 hover:bg-[#F5EFEB] rounded-lg text-[#232120]"
                  aria-label="کاهش تعداد"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-4 text-sm font-bold font-tabular text-[#232120]">
                  {toPersianDigits(quantity)}
                </span>
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="p-2 hover:bg-[#F5EFEB] rounded-lg text-[#232120]"
                  aria-label="افزایش تعداد"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              {/* Add to Cart CTA */}
              <button
                onClick={handleAddToCart}
                className="flex-1 py-3.5 px-6 bg-[#232120] hover:bg-[#383533] active:scale-[0.99] text-white text-xs sm:text-sm font-bold rounded-xl transition-all shadow-sm flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4 text-[#F4C95D]" />
                <span>افزودن به سبد خرید</span>
              </button>
            </div>

            {/* Direct Buy Now Button */}
            <button
              onClick={handleBuyNow}
              className="w-full py-3 bg-[#E76F51] hover:bg-[#d85e40] active:scale-[0.99] text-white text-xs sm:text-sm font-bold rounded-xl transition-all shadow-sm"
            >
              خرید فوری و تسویه حساب
            </button>
          </div>

          {/* Key Quick Highlights */}
          <div className="pt-4 border-t border-[#E8E2DA] space-y-2 text-xs text-[#736E6A]">
            <div className="flex items-center gap-2">
              <Package className="w-4 h-4 text-[#6B9AC4] shrink-0" />
              <span>جنس متریال: <strong className="text-[#232120]">{product.material}</strong></span>
            </div>
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#F4C95D] shrink-0" />
              <span>ابعاد محصول: <strong className="text-[#232120]">{product.size}</strong></span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs / Detailed Specs & Description */}
      <div className="bg-white rounded-3xl border border-[#E8E2DA] p-6 sm:p-8 space-y-6">
        <div className="flex border-b border-[#E8E2DA] gap-6 text-sm font-bold">
          <button
            onClick={() => setActiveTab('desc')}
            className={`pb-3 border-b-2 transition-colors ${
              activeTab === 'desc'
                ? 'border-[#E76F51] text-[#232120]'
                : 'border-transparent text-[#736E6A] hover:text-[#232120]'
            }`}
          >
            توضیحات و داستان محصول
          </button>
          <button
            onClick={() => setActiveTab('specs')}
            className={`pb-3 border-b-2 transition-colors ${
              activeTab === 'specs'
                ? 'border-[#E76F51] text-[#232120]'
                : 'border-transparent text-[#736E6A] hover:text-[#232120]'
            }`}
          >
            مشخصات فنی و محتویات
          </button>
          <button
            onClick={() => setActiveTab('reviews')}
            className={`pb-3 border-b-2 transition-colors ${
              activeTab === 'reviews'
                ? 'border-[#E76F51] text-[#232120]'
                : 'border-transparent text-[#736E6A] hover:text-[#232120]'
            }`}
          >
            نظرات خریداران ({toPersianDigits(product.reviewCount)})
          </button>
        </div>

        {/* Tab 1: Description */}
        {activeTab === 'desc' && (
          <div className="space-y-6 text-xs sm:text-sm text-[#232120] leading-relaxed max-w-3xl">
            <p className="text-sm sm:text-base leading-relaxed text-[#736E6A]">
              {product.description}
            </p>
            <div>
              <h4 className="font-bold text-sm text-[#232120] mb-3">ویژگی‌های برجسته محصول:</h4>
              <ul className="space-y-2">
                {product.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-2 text-[#736E6A]">
                    <Sparkles className="w-4 h-4 text-[#F4C95D] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Tab 2: Specs */}
        {activeTab === 'specs' && (
          <div className="max-w-2xl divide-y divide-[#E8E2DA] text-xs sm:text-sm">
            <div className="py-3 flex justify-between">
              <span className="text-[#736E6A]">رده سنی پیشنهادی</span>
              <span className="font-bold text-[#232120]">{product.ageRange}</span>
            </div>
            <div className="py-3 flex justify-between">
              <span className="text-[#736E6A]">متریال و ساخت</span>
              <span className="font-bold text-[#232120]">{product.material}</span>
            </div>
            <div className="py-3 flex justify-between">
              <span className="text-[#736E6A]">ابعاد دقیق</span>
              <span className="font-bold text-[#232120] font-tabular">{product.size}</span>
            </div>
            <div className="py-3 flex justify-between">
              <span className="text-[#736E6A]">دسته‌بندی اصلی</span>
              <span className="font-bold text-[#232120]">{product.category} ({product.subcategory})</span>
            </div>
            {product.packageContents && (
              <div className="py-3">
                <span className="text-[#736E6A] block mb-2">محتویات داخل جعبه:</span>
                <ul className="list-disc list-inside space-y-1 text-[#232120] font-medium pr-2">
                  {product.packageContents.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* Tab 3: Reviews */}
        {activeTab === 'reviews' && (
          <div className="space-y-4 max-w-3xl">
            <div className="p-4 bg-[#FAF8F5] rounded-2xl border border-[#E8E2DA] flex items-center justify-between">
              <div>
                <span className="text-xl font-extrabold text-[#232120] font-tabular">
                  {toPersianDigits(product.rating)} از ۵
                </span>
                <p className="text-xs text-[#736E6A] mt-0.5">
                  بر اساس {toPersianDigits(product.reviewCount)} تجربه خرید ثبت‌شده
                </p>
              </div>
              <div className="flex items-center gap-1 text-[#F4C95D]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
            </div>
            <p className="text-xs text-[#736E6A]">
              تمامی نظرات توسط خریداران واقعی ثبت شده و پیش از انتشار بررسی شده‌اند.
            </p>
          </div>
        )}
      </div>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <section className="space-y-6 pt-6 border-t border-[#E8E2DA]">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs font-semibold text-[#E76F51]">پیشنهادهای مکمل</div>
              <h2 className="text-lg sm:text-xl font-extrabold text-[#232120]">
                شاید این محصولات را هم دوست داشته باشید
              </h2>
            </div>
            <button
              onClick={() => navigateTo('shop', { category: product.category })}
              className="text-xs font-bold text-[#232120] hover:text-[#E76F51] transition-colors"
            >
              دیدن همه این دسته
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
