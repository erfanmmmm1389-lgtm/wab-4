import React from 'react';
import { useShop } from '../context/ShopContext';
import { HERO_IMAGE, CUTE_SMALL_IMAGE, ROOM_DECOR_IMAGE, GIFT_BOX_IMAGE } from '../data/products';
import { Sparkles, Heart, Smile, Coffee, Gift, ArrowLeft } from 'lucide-react';

export const About: React.FC = () => {
  const { navigateTo } = useShop();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      {/* Hero Editorial Header */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 text-xs font-bold text-[#E76F51] bg-[#E76F51]/10 px-3 py-1.5 rounded-full">
          <Heart className="w-3.5 h-3.5 fill-current" />
          <span>داستان میمو (MIMO)</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#232120] leading-snug">
          ما باور داریم چیزهای کوچک، <br />
          می‌توانند لبخندهای واقعی بسازند.
        </h1>
        <p className="text-xs sm:text-sm text-[#736E6A] leading-relaxed">
          میمو در سال ۱۴۰۳ با یک ایده ساده متولد شد: چرا وسایل دوروبرمان در اتاق و روی میز کار نباید حس گرما، شوخ‌طبعی و شگفتی داشته باشند؟
        </p>
      </div>

      {/* Visual Collage Frame */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="rounded-3xl overflow-hidden border border-[#E8E2DA] aspect-[4/3] bg-white shadow-xs">
          <img
            src={HERO_IMAGE}
            alt="اسباب‌بازی‌ها و فیگورهای بوتیک میمو"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="rounded-3xl overflow-hidden border border-[#E8E2DA] aspect-[4/3] bg-white shadow-xs">
          <img
            src={ROOM_DECOR_IMAGE}
            alt="دکور اتاق خواب و چراغ‌های ملایم"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Brand Philosophy / Four Pillars */}
      <div className="space-y-6">
        <div className="text-center">
          <span className="text-xs font-semibold text-[#67B99A]">فلسفه میمو</span>
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#232120] mt-1">
            چهار اصل ما در انتخاب هر محصول
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="bg-white p-6 rounded-3xl border border-[#E8E2DA] space-y-2">
            <div className="w-10 h-10 rounded-2xl bg-[#F4C95D]/20 text-[#232120] flex items-center justify-center font-bold">
              <Smile className="w-5 h-5 text-[#F4C95D]" />
            </div>
            <h3 className="text-base font-bold text-[#232120]">طراحی‌های پر از کاراکتر و لبخند</h3>
            <p className="text-xs text-[#736E6A] leading-relaxed">
              ما محصولات بی‌روح و تجاری انبوه را نمی‌پذیریم. هر عروسک، فیگور یا جاکلیدی باید هویت، چشم‌های مهربان و داستانی کوچک در نگاه اول داشته باشد.
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-[#E8E2DA] space-y-2">
            <div className="w-10 h-10 rounded-2xl bg-[#E76F51]/20 text-[#E76F51] flex items-center justify-center font-bold">
              <Gift className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-[#232120]">ارزش هدیه دادن و به یاد آوردن</h3>
            <p className="text-xs text-[#736E6A] leading-relaxed">
              هدیه خوب حتماً نباید گران‌قیمت یا رسمی باشد؛ مهم این است نشان دهد به فکر کسی بوده‌ایم و سلیقه‌اش را با یک انتخاب ظریف ارج نهاده‌ایم.
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-[#E8E2DA] space-y-2">
            <div className="w-10 h-10 rounded-2xl bg-[#6B9AC4]/20 text-[#6B9AC4] flex items-center justify-center font-bold">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-[#232120]">کلکسیون‌های ماندگار</h3>
            <p className="text-xs text-[#736E6A] leading-relaxed">
              اسباب‌بازی تنها برای کودکان نیست. فیگورهای آرتیست توی، بلوک‌های چوبی و پازل‌ها می‌توانند همراه آرامش‌بخش دوران جوانی و بزرگسالی باشند.
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-[#E8E2DA] space-y-2">
            <div className="w-10 h-10 rounded-2xl bg-[#67B99A]/20 text-[#67B99A] flex items-center justify-center font-bold">
              <Coffee className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-[#232120]">خلق گوشه دنج و شخصی</h3>
            <p className="text-xs text-[#736E6A] leading-relaxed">
              میز کار یا اتاق خواب شما پناهگاه شخصی شماست. اکسسوری‌های میمو این فضا را گرم‌تر، خوش‌رنگ‌تر و متصل به انرژی مثبت روزمره می‌کنند.
            </p>
          </div>
        </div>
      </div>

      {/* CTA Box */}
      <div className="bg-[#232120] text-white p-8 sm:p-12 rounded-3xl text-center space-y-4">
        <h2 className="text-xl sm:text-2xl font-extrabold">
          آماده‌ای حال‌وهوای میز یا اتاقت را عوض کنی؟
        </h2>
        <p className="text-xs sm:text-sm text-white/80 max-w-md mx-auto">
          محصولات گلچین‌شده میمو را ورق بزنید و آیتم محبوب خود را پیدا کنید.
        </p>
        <button
          onClick={() => navigateTo('shop')}
          className="px-6 py-3 bg-[#E76F51] hover:bg-[#d85e40] text-white text-xs sm:text-sm font-bold rounded-2xl transition-colors inline-flex items-center gap-2"
        >
          <span>دیدن فروشگاه میمو</span>
          <ArrowLeft className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
