import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { Sparkles, Heart, Send, CheckCircle2, ShieldCheck, Truck, RefreshCw } from 'lucide-react';

export const Footer: React.FC = () => {
  const { navigateTo } = useShop();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-white border-t border-[#E8E2DA] pt-12 pb-24 lg:pb-12 text-[#232120]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Trust Badges Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pb-12 border-b border-[#E8E2DA]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#FAF8F5] border border-[#E8E2DA] flex items-center justify-center text-[#E76F51] shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold">ارسال سریع و مطمئن</h4>
              <p className="text-[11px] text-[#736E6A]">پست پیشتاز به سراسر کشور</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#FAF8F5] border border-[#E8E2DA] flex items-center justify-center text-[#67B99A] shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold">ضمانت سلامت فیزیکی</h4>
              <p className="text-[11px] text-[#736E6A]">بسته‌بندی ایمن ضدضربه</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#FAF8F5] border border-[#E8E2DA] flex items-center justify-center text-[#F4C95D] shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold">بسته‌بندی اختصاصی هدیه</h4>
              <p className="text-[11px] text-[#736E6A]">همراه با کارت تبریک دست‌ساز</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#FAF8F5] border border-[#E8E2DA] flex items-center justify-center text-[#6B9AC4] shrink-0">
              <RefreshCw className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold">۴۸ ساعت مهلت بررسی</h4>
              <p className="text-[11px] text-[#736E6A]">پشتیبانی آنلاین و پاسخگو</p>
            </div>
          </div>
        </div>

        {/* Main Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 py-12">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-[#E76F51] text-white flex items-center justify-center font-bold text-base shadow-sm">
                M
              </div>
              <span className="text-lg font-extrabold tracking-tight">
                MIMO <span className="text-[#E76F51]">| میمو</span>
              </span>
            </div>
            <p className="text-xs text-[#736E6A] leading-relaxed max-w-sm">
              میمو یک فروشگاه بوتیک و کیوریت‌شده برای اسباب‌بازی‌های دیزاینری، فیگورهای کلکسیونی و اکسسوری‌های کوچکی است که باور داریم می‌توانند لحظات خوشحالی بزرگ در روزمرگی خلق کنند.
            </p>
            <div className="pt-2">
              <span className="text-xs font-semibold text-[#232120] block mb-2">عضویت در خبرنامه میمو:</span>
              {subscribed ? (
                <div className="flex items-center gap-2 text-xs text-[#67B99A] font-medium bg-[#67B99A]/10 p-2.5 rounded-xl">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>ایمیل شما با موفقیت ثبت شد! از کدهای تخفیف باخبر خواهید شد.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2 max-w-sm">
                  <input
                    type="email"
                    required
                    placeholder="ایمیل خود را بنویسید..."
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-1 bg-[#FAF8F5] border border-[#E8E2DA] rounded-xl px-3 py-2 text-xs outline-none focus:border-[#232120]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#232120] hover:bg-[#383533] text-white rounded-xl text-xs font-semibold transition-colors flex items-center gap-1.5"
                  >
                    <span>عضویت</span>
                    <Send className="w-3 h-3" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#736E6A] mb-3">
              دسترسی سریع
            </h4>
            <ul className="space-y-2 text-xs text-[#736E6A]">
              <li>
                <button
                  onClick={() => navigateTo('shop')}
                  className="hover:text-[#232120] transition-colors"
                >
                  همه محصولات
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('categories')}
                  className="hover:text-[#232120] transition-colors"
                >
                  دسته‌بندی‌ها
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('collections')}
                  className="hover:text-[#232120] transition-colors"
                >
                  کالکشن‌های اختصاصی
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('gift-guide')}
                  className="hover:text-[#232120] transition-colors"
                >
                  راهنمای خرید هدیه
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('favorites')}
                  className="hover:text-[#232120] transition-colors"
                >
                  لیست علاقه‌مندی‌ها
                </button>
              </li>
            </ul>
          </div>

          {/* Popular Categories */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#736E6A] mb-3">
              دسته‌های محبوب
            </h4>
            <ul className="space-y-2 text-xs text-[#736E6A]">
              <li>
                <button
                  onClick={() => navigateTo('shop', { category: 'فیگور' })}
                  className="hover:text-[#232120] transition-colors"
                >
                  فیگور و آرت توی
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('shop', { category: 'عروسک' })}
                  className="hover:text-[#232120] transition-colors"
                >
                  عروسک‌های پولیشی
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('shop', { category: 'اکسسوری اتاق' })}
                  className="hover:text-[#232120] transition-colors"
                >
                  اکسسوری و چراغ خواب
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('shop', { category: 'لوازم رومیزی' })}
                  className="hover:text-[#232120] transition-colors"
                >
                  لوازم رومیزی فانتزی
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('shop', { category: 'جاکلیدی' })}
                  className="hover:text-[#232120] transition-colors"
                >
                  جاکلیدی و آویز کوله
                </button>
              </li>
            </ul>
          </div>

          {/* Customer Service & Brand */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#736E6A] mb-3">
              خدمات مشتریان
            </h4>
            <ul className="space-y-2 text-xs text-[#736E6A]">
              <li>
                <button
                  onClick={() => navigateTo('about')}
                  className="hover:text-[#232120] transition-colors"
                >
                  داستان برند میمو
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('faq')}
                  className="hover:text-[#232120] transition-colors"
                >
                  پرسش‌های متداول
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('contact')}
                  className="hover:text-[#232120] transition-colors"
                >
                  تماس با پشتیبانی
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo('faq')}
                  className="hover:text-[#232120] transition-colors"
                >
                  شرایط ارسال و مرجوعی
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="pt-8 border-t border-[#E8E2DA] flex flex-col sm:flex-row items-center justify-between text-xs text-[#736E6A] gap-4">
          <p>© ۲۰۲۶ تمامی حقوق برای فروشگاه بوتیک میمو (MIMO) محفوظ است.</p>
          <div className="flex items-center gap-1 text-[11px]">
            <span>طراحی با</span>
            <Heart className="w-3.5 h-3.5 text-[#E76F51] fill-current" />
            <span>برای خوشحال کردن لحظه‌ها</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
