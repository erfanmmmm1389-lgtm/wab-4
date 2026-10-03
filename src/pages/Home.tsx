import React from 'react';
import { useShop } from '../context/ShopContext';
import { PRODUCTS, HERO_IMAGE, CUTE_SMALL_IMAGE, ROOM_DECOR_IMAGE, GIFT_BOX_IMAGE } from '../data/products';
import { CATEGORIES } from '../data/categories';
import { REVIEWS } from '../data/reviews';
import { GIFT_GUIDE_OPTIONS } from '../data/giftGuides';
import { ProductCard } from '../components/ProductCard';
import { ArrowLeft, Sparkles, Heart, Gift, Star, ShieldCheck, Box, ChevronLeft } from 'lucide-react';
import { formatPrice } from '../utils/formatPrice';

export const Home: React.FC = () => {
  const { navigateTo } = useShop();

  const newArrivals = PRODUCTS.filter((p) => p.newArrival).slice(0, 4);
  const bestSellers = PRODUCTS.filter((p) => p.bestSeller).slice(0, 4);
  const cuteSmallItems = PRODUCTS.filter(
    (p) =>
      p.tags.includes('کوچک') ||
      p.category === 'جاکلیدی' ||
      p.category === 'استیکر' ||
      p.category === 'هدیه‌های کوچک'
  ).slice(0, 4);

  // Key 8 featured categories for home
  const featuredCategories = CATEGORIES.slice(0, 8);

  return (
    <div className="space-y-16 sm:space-y-24 pb-12">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F7F3EE] to-[#FAF8F5] pt-8 pb-12 sm:pt-14 sm:pb-20 border-b border-[#E8E2DA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Content Column (Text & CTAs) */}
            <div className="lg:col-span-6 space-y-6 text-right">
              {/* Quiet brand tagline kicker */}
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#E76F51] bg-[#E76F51]/10 px-3 py-1.5 rounded-full">
                <Sparkles className="w-3.5 h-3.5" />
                <span>فروشگاه بوتیک اسباب‌بازی و هدایای خاص میمو</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#232120] leading-tight sm:leading-tight">
                چیزهای کوچیک، <br />
                <span className="text-[#E76F51]">حال خوب بزرگ.</span>
              </h1>

              <p className="text-sm sm:text-base text-[#736E6A] leading-relaxed max-w-lg">
                اسباب‌بازی‌ها، فیگورها و اکسسوری‌های خاص برای هدیه دادن یا خوشحال کردن خودت. دنیایی از جزییات شیرین، طراحی‌های لطیف و حال‌وهوای شاد.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  onClick={() => navigateTo('shop')}
                  className="px-6 py-3.5 bg-[#232120] hover:bg-[#383533] text-white text-sm font-bold rounded-2xl shadow-sm hover:shadow transition-all active:scale-95 flex items-center gap-2"
                >
                  <span>دیدن محصولات</span>
                  <ArrowLeft className="w-4 h-4" />
                </button>

                <button
                  onClick={() => navigateTo('gift-guide')}
                  className="px-6 py-3.5 bg-white hover:bg-[#F5EFEB] text-[#232120] border border-[#E8E2DA] text-sm font-semibold rounded-2xl transition-all flex items-center gap-2"
                >
                  <Gift className="w-4 h-4 text-[#E76F51]" />
                  <span>پیشنهادهای هدیه</span>
                </button>
              </div>

              {/* Quiet Trust stats */}
              <div className="pt-4 flex items-center gap-6 text-xs text-[#736E6A] border-t border-[#E8E2DA]/60">
                <div>
                  <span className="block font-bold text-[#232120] text-sm font-tabular">۱۰۰٪ اصل</span>
                  <span>تضمین اصالت متریال</span>
                </div>
                <div className="h-6 w-px bg-[#E8E2DA]" />
                <div>
                  <span className="block font-bold text-[#232120] text-sm font-tabular">ارسال فوری</span>
                  <span>پست پیشتاز سراسری</span>
                </div>
                <div className="h-6 w-px bg-[#E8E2DA]" />
                <div>
                  <span className="block font-bold text-[#232120] text-sm font-tabular">بسته‌بندی کادویی</span>
                  <span>کارت تبریک رایگان</span>
                </div>
              </div>
            </div>

            {/* Right Showcase Image Frame */}
            <div className="lg:col-span-6 relative">
              <div className="relative mx-auto rounded-3xl overflow-hidden border border-[#E8E2DA] shadow-xl bg-white aspect-[16/10] sm:aspect-[16/10]">
                <img
                  src={HERO_IMAGE}
                  alt="مجموعه اسباب‌بازی‌ها و فیگورهای بوتیک میمو"
                  className="w-full h-full object-cover"
                />
                {/* Floating mini badge card */}
                <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-md border border-[#E8E2DA] p-3 rounded-2xl shadow-lg flex items-center gap-3 max-w-xs animate-bounce-subtle">
                  <div className="w-10 h-10 rounded-xl bg-[#F4C95D]/30 flex items-center justify-center text-[#232120] shrink-0 font-bold">
                    ✨
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#232120]">طراحی‌های آرتیستیک</h4>
                    <p className="text-[11px] text-[#736E6A]">برای کلکسیونرها و اتاق‌های دنج</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURED CATEGORIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <div className="text-xs font-semibold text-[#E76F51] mb-1">دسته‌بندی‌ها</div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#232120]">
              دسته‌بندی‌های محبوب میمو
            </h2>
          </div>
          <button
            onClick={() => navigateTo('categories')}
            className="text-xs font-bold text-[#232120] hover:text-[#E76F51] flex items-center gap-1 transition-colors self-start sm:self-auto"
          >
            <span>دیدن همه دسته‌ها</span>
            <ChevronLeft className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          {featuredCategories.map((category) => (
            <div
              key={category.id}
              onClick={() => navigateTo('shop', { category: category.slug })}
              className="group cursor-pointer bg-white rounded-2xl p-4 border border-[#E8E2DA] hover:border-[#232120] transition-all hover:-translate-y-1 hover:shadow-sm flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-4">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm shadow-xs transition-transform group-hover:scale-110"
                  style={{ backgroundColor: `${category.color}25`, color: category.color }}
                >
                  <Sparkles className="w-5 h-5" />
                </div>
                <span className="text-[11px] text-[#736E6A] font-tabular">
                  {category.englishName}
                </span>
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#232120] group-hover:text-[#E76F51] transition-colors">
                  {category.name}
                </h3>
                <p className="text-[11px] text-[#736E6A] line-clamp-1 mt-1">
                  {category.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. NEW ARRIVALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <div className="text-xs font-semibold text-[#6B9AC4] mb-1">جدیدترین‌های این فصل</div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#232120]">تازه رسیده‌ها</h2>
          </div>
          <button
            onClick={() => navigateTo('shop')}
            className="text-xs font-bold text-[#232120] hover:text-[#E76F51] flex items-center gap-1 transition-colors"
          >
            <span>مشاهده همه</span>
            <ChevronLeft className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 4. CUTE & SMALL SECTION (Distinctive Brand Section) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-[#F4C95D]/20 via-[#F7F3EE] to-[#67B99A]/20 rounded-3xl p-6 sm:p-10 border border-[#E8E2DA]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-8">
            <div className="lg:col-span-7 space-y-3">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#232120] bg-white px-3 py-1 rounded-full border border-[#E8E2DA]">
                <span>کالکشن ویژه</span>
                <span>·</span>
                <span className="text-[#E76F51]">کوچولوهای دوست‌داشتنی</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#232120]">
                چیزهای کوچک با جذابیت‌های بی‌پایان
              </h2>
              <p className="text-xs sm:text-sm text-[#736E6A] leading-relaxed max-w-xl">
                جاکلیدی‌های سیلیکونی، استیکرهای وینیل ضدآب، مینی فیگورهای رومیزی و اکسسوری‌های ریزی که همراه همیشگی کیف، کلیدها یا لپ‌تاپ شما می‌شوند.
              </p>
            </div>
            <div className="lg:col-span-5 flex justify-end">
              <button
                onClick={() => navigateTo('collections', { collection: 'کوچولوهای-دوست‌داشتنی' })}
                className="px-5 py-2.5 bg-[#232120] hover:bg-[#383533] text-white text-xs font-bold rounded-xl transition-all"
              >
                دیدن کل این مجموعه
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5">
            {cuteSmallItems.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. BEST SELLERS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <div className="text-xs font-semibold text-[#E76F51] mb-1">مورد علاقه مشتریان میمو</div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#232120]">محبوب‌ترین‌ها</h2>
          </div>
          <button
            onClick={() => navigateTo('shop')}
            className="text-xs font-bold text-[#232120] hover:text-[#E76F51] flex items-center gap-1 transition-colors"
          >
            <span>مشاهده همه</span>
            <ChevronLeft className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 6. GIFT GUIDE DISCOVERY SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <div className="text-xs font-semibold text-[#E76F51]">راهنمای هدیه میمو</div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#232120]">
            برای چه کسی هدیه می‌خوای؟
          </h2>
          <p className="text-xs sm:text-sm text-[#736E6A]">
            با انتخاب مخاطب مورد نظرتان، گلچینی از بهترین گزینه‌ها را در کمتر از چند ثانیه ببینید.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {GIFT_GUIDE_OPTIONS.map((guide) => (
            <div
              key={guide.id}
              onClick={() => navigateTo('gift-guide', { giftTag: guide.filterTag })}
              className="group cursor-pointer bg-white rounded-2xl p-4 border border-[#E8E2DA] hover:border-[#232120] text-center transition-all hover:-translate-y-1 hover:shadow-sm flex flex-col items-center justify-between"
            >
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center mb-3 transition-transform group-hover:scale-110"
                style={{ backgroundColor: `${guide.color}20`, color: guide.color }}
              >
                <Gift className="w-5 h-5" />
              </div>
              <h3 className="text-xs sm:text-sm font-bold text-[#232120] group-hover:text-[#E76F51] transition-colors">
                {guide.title}
              </h3>
              <span className="text-[10px] text-[#736E6A] mt-1 block">
                {guide.priceRange}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 7. ROOM & DESK ACCESSORIES SPOTLIGHT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1: Room Decor */}
          <div
            onClick={() => navigateTo('shop', { category: 'اکسسوری اتاق' })}
            className="group cursor-pointer relative rounded-3xl overflow-hidden border border-[#E8E2DA] bg-white aspect-[16/10] flex flex-col justify-end p-6 sm:p-8"
          >
            <img
              src={ROOM_DECOR_IMAGE}
              alt="اکسسوری و دکور اتاق خواب"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
            <div className="relative z-10 text-white space-y-2">
              <span className="text-xs font-semibold text-[#F4C95D]">فضای دنج و دلنشین</span>
              <h3 className="text-xl sm:text-2xl font-bold">اکسسوری و چراغ‌های اتاق</h3>
              <p className="text-xs text-white/80 line-clamp-2">
                روشنایی‌های ملایم، چراغ‌خواب‌های سیلیکونی و دکوری‌های گرما‌بخش برای اتاق خواب.
              </p>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-white pt-1">
                <span>مشاهده کالکشن اتاق</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>

          {/* Card 2: Desk Accessories */}
          <div
            onClick={() => navigateTo('shop', { category: 'لوازم رومیزی' })}
            className="group cursor-pointer relative rounded-3xl overflow-hidden border border-[#E8E2DA] bg-white aspect-[16/10] flex flex-col justify-end p-6 sm:p-8"
          >
            <img
              src={CUTE_SMALL_IMAGE}
              alt="لوازم رومیزی و ارگانایزر میز کار"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
            <div className="relative z-10 text-white space-y-2">
              <span className="text-xs font-semibold text-[#67B99A]">انرژی در ساعات کار و درس</span>
              <h3 className="text-xl sm:text-2xl font-bold">لوازم رومیزی و استندها</h3>
              <p className="text-xs text-white/80 line-clamp-2">
                پایه‌های موبایل سرامیکی، کی‌کپ‌های فانتزی و ساعت‌های رومیزی رباتیک برای یک میز الهام‌بخش.
              </p>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-white pt-1">
                <span>مشاهده کالکشن رومیزی</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. PROMOTIONAL GIFT BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#232120] text-white rounded-3xl p-6 sm:p-10 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-3 z-10 max-w-xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#F4C95D] bg-white/10 px-3 py-1 rounded-full">
              <Gift className="w-3.5 h-3.5" />
              <span>سفارش‌های کادویی میمو</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold leading-snug">
              بسته‌بندی هدیه با روبان و یادداشت تبریک اختصاصی
            </h2>
            <p className="text-xs sm:text-sm text-[#FAF8F5]/80 leading-relaxed">
              هنگام تسویه حساب، کافیست گزینه بسته‌بندی هدیه را علامت بزنید و پیام دلخواهتان را بنویسید تا کادو به زیباترین شکل آماده و به دست عزیزانتان برسد.
            </p>
          </div>

          <div className="z-10 shrink-0">
            <button
              onClick={() => navigateTo('gift-guide')}
              className="px-6 py-3.5 bg-[#E76F51] hover:bg-[#d85e40] text-white text-xs sm:text-sm font-bold rounded-2xl transition-colors shadow-lg"
            >
              راهنمای انتخاب هدیه
            </button>
          </div>
        </div>
      </section>

      {/* 9. REALISTIC CUSTOMER REVIEWS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-10 space-y-2">
          <div className="text-xs font-semibold text-[#67B99A]">تجربه خریداران</div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#232120]">
            دیدگاه‌های همراهان میمو
          </h2>
          <p className="text-xs sm:text-sm text-[#736E6A]">
            نظرات واقعی خریداران درباره بسته‌بندی، کیفیت کالا و تجربه ارسال میمو
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {REVIEWS.slice(0, 3).map((review) => (
            <div
              key={review.id}
              className="bg-white p-5 rounded-2xl border border-[#E8E2DA] flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-[#F4C95D]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < review.rating ? 'fill-current' : 'text-[#E8E2DA]'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-[11px] text-[#736E6A] font-tabular">{review.date}</span>
                </div>
                <p className="text-xs sm:text-sm text-[#232120] leading-relaxed">
                  «{review.comment}»
                </p>
              </div>

              <div className="pt-3 border-t border-[#F5EFEB] flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-[#232120]">{review.author}</h4>
                  <span className="text-[10px] text-[#736E6A] block mt-0.5">
                    خرید: {review.productName}
                  </span>
                </div>
                <div className="text-[10px] text-[#67B99A] font-medium flex items-center gap-1 bg-[#67B99A]/10 px-2 py-0.5 rounded-full">
                  <ShieldCheck className="w-3 h-3" />
                  <span>خریدار تاییدشده</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
