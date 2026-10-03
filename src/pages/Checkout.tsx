import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import {
  ShieldCheck,
  Truck,
  Gift,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import { formatPrice, toPersianDigits } from '../utils/formatPrice';

export const Checkout: React.FC = () => {
  const { cart, finalTotal, subtotal, discountTotal, shippingFee, clearCart, navigateTo } = useShop();

  // Form Fields
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    province: 'تهران',
    city: 'تهران',
    address: '',
    postalCode: '',
    shippingMethod: 'پیشتاز',
    isGift: false,
    giftNote: '',
  });

  const [errorMsg, setErrorMsg] = useState('');
  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');

  const iranianProvinces = [
    'تهران',
    'اصفهان',
    'فارس',
    'خراسان رضوی',
    'آذربایجان شرقی',
    'مازندران',
    'گیلان',
    'البرز',
    'خوزستان',
    'قم',
    'کرمان',
    'یزد',
  ];

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.fullName.trim()) {
      setErrorMsg('لطفاً نام و نام خانوادگی تحویل‌گیرنده را وارد کنید.');
      return;
    }
    if (!formData.phone.trim() || formData.phone.length < 10) {
      setErrorMsg('لطفاً یک شماره موبایل معتبر (۱۱ رقمی) وارد نمایید.');
      return;
    }
    if (!formData.address.trim()) {
      setErrorMsg('لطفاً آدرس پستی کامل را مشخص کنید.');
      return;
    }

    setErrorMsg('');
    const generatedOrderNum = `MIMO-${Math.floor(10000 + Math.random() * 90000)}`;
    setOrderNumber(generatedOrderNum);
    setOrderConfirmed(true);
    clearCart();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Order Confirmed State
  if (orderConfirmed) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center space-y-6">
        <div className="w-20 h-20 rounded-full bg-[#67B99A]/15 text-[#67B99A] flex items-center justify-center mx-auto shadow-sm">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#67B99A] bg-[#67B99A]/10 px-3 py-1 rounded-full">
            <Sparkles className="w-3.5 h-3.5" />
            <span>سفارش شما با موفقیت ثبت گردید</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#232120]">
            بسیار سپاسگزاریم، {formData.fullName}!
          </h1>
          <p className="text-xs sm:text-sm text-[#736E6A] leading-relaxed max-w-lg mx-auto">
            سفارش شما به شماره{' '}
            <strong className="text-[#232120] font-bold font-tabular">{orderNumber}</strong> ثبت
            شد و پیامک رهگیری پستی به زودی به شماره{' '}
            <strong className="text-[#232120] font-tabular">{formData.phone}</strong> ارسال خواهد
            شد.
          </p>
        </div>

        {/* Invoice Summary Box */}
        <div className="bg-white p-6 rounded-3xl border border-[#E8E2DA] text-right space-y-4 shadow-xs">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#736E6A] pb-2 border-b border-[#E8E2DA]">
            مشخصات تحویل و بسته
          </h3>
          <div className="space-y-2 text-xs text-[#232120]">
            <div className="flex justify-between">
              <span className="text-[#736E6A]">آدرس تحویل:</span>
              <span className="font-medium">{formData.province}، {formData.city}، {formData.address}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#736E6A]">روش ارسال:</span>
              <span className="font-medium">پست پیشتاز سراسری</span>
            </div>
            {formData.isGift && (
              <div className="p-3 bg-[#FAF8F5] rounded-xl border border-[#E8E2DA] space-y-1">
                <span className="text-[#E76F51] font-bold flex items-center gap-1">
                  <Gift className="w-3.5 h-3.5" /> سفارش کادویی با کارت تبریک
                </span>
                {formData.giftNote && (
                  <p className="text-xs text-[#736E6A] italic">
                    متن کارت: «{formData.giftNote}»
                  </p>
                )}
              </div>
            )}
            <div className="pt-2 border-t border-[#F5EFEB] flex justify-between font-bold text-sm">
              <span>مبلغ کل پرداخت‌شده:</span>
              <span className="text-[#E76F51] font-tabular">{formatPrice(finalTotal)}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
          <button
            onClick={() => navigateTo('home')}
            className="w-full sm:w-auto px-6 py-3 bg-[#232120] hover:bg-[#383533] text-white text-xs sm:text-sm font-bold rounded-2xl transition-colors"
          >
            بازگشت به صفحه اصلی
          </button>
          <button
            onClick={() => navigateTo('shop')}
            className="w-full sm:w-auto px-6 py-3 bg-[#F7F3EE] hover:bg-[#EAE3DB] text-[#232120] text-xs sm:text-sm font-semibold rounded-2xl transition-colors"
          >
            مشاهده سایر محصولات
          </button>
        </div>
      </div>
    );
  }

  // If cart is empty and not confirmed
  if (cart.length === 0) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center space-y-4">
        <h2 className="text-lg font-bold text-[#232120]">سبد خرید شما برای تسویه حساب خالی است</h2>
        <button
          onClick={() => navigateTo('shop')}
          className="px-6 py-2.5 bg-[#232120] text-white text-xs font-bold rounded-full"
        >
          رفتن به فروشگاه
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="border-b border-[#E8E2DA] pb-6 flex items-center justify-between">
        <div>
          <button
            onClick={() => navigateTo('cart')}
            className="text-xs text-[#736E6A] hover:text-[#232120] flex items-center gap-1 mb-2 transition-colors"
          >
            <ArrowRight className="w-3.5 h-3.5" />
            <span>بازگشت به سبد خرید</span>
          </button>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#232120]">
            تسویه حساب و ثبت سفارش
          </h1>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-xs text-[#67B99A] font-bold">
          <ShieldCheck className="w-5 h-5" />
          <span>محیط امن ثبت سفارش</span>
        </div>
      </div>

      {errorMsg && (
        <div className="p-3 bg-[#E76F51]/10 border border-[#E76F51]/20 rounded-xl text-xs text-[#E76F51] flex items-center gap-2 font-medium">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Main Grid: Form Left / Summary Right */}
      <form onSubmit={handleSubmitOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form Fields */}
        <div className="lg:col-span-7 space-y-6">
          {/* Receiver Info */}
          <div className="bg-white p-6 rounded-3xl border border-[#E8E2DA] space-y-4">
            <h2 className="text-sm font-bold text-[#232120] flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#FAF8F5] border border-[#E8E2DA] text-xs font-bold flex items-center justify-center text-[#E76F51]">
                ۱
              </span>
              <span>اطلاعات گیرنده بسته</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-[#232120] block">
                  نام و نام خانوادگی *
                </label>
                <input
                  type="text"
                  required
                  placeholder="مثال: مریم سعادتی"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full bg-[#FAF8F5] border border-[#E8E2DA] rounded-xl px-3.5 py-2.5 text-xs text-[#232120] outline-none focus:border-[#232120]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-[#232120] block">
                  شماره موبایل *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="مثال: ۰۹۱۲۳۴۵۶۷۸۹"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-[#FAF8F5] border border-[#E8E2DA] rounded-xl px-3.5 py-2.5 text-xs text-[#232120] outline-none focus:border-[#232120]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-[#232120] block">استان *</label>
                <select
                  value={formData.province}
                  onChange={(e) => setFormData({ ...formData, province: e.target.value })}
                  className="w-full bg-[#FAF8F5] border border-[#E8E2DA] rounded-xl px-3.5 py-2.5 text-xs text-[#232120] outline-none focus:border-[#232120]"
                >
                  {iranianProvinces.map((prov) => (
                    <option key={prov} value={prov}>
                      {prov}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-[#232120] block">شهر *</label>
                <input
                  type="text"
                  required
                  placeholder="نام شهر"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full bg-[#FAF8F5] border border-[#E8E2DA] rounded-xl px-3.5 py-2.5 text-xs text-[#232120] outline-none focus:border-[#232120]"
                />
              </div>

              <div className="sm:col-span-2 space-y-1">
                <label className="text-xs font-bold text-[#232120] block">
                  نشانی پستی دقیق *
                </label>
                <textarea
                  rows={2}
                  required
                  placeholder="خیابان، کوچه، پلاک، واحد..."
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full bg-[#FAF8F5] border border-[#E8E2DA] rounded-xl px-3.5 py-2.5 text-xs text-[#232120] outline-none focus:border-[#232120]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-[#232120] block">کد پستی (۱۰ رقمی)</label>
                <input
                  type="text"
                  placeholder="اختیاری"
                  value={formData.postalCode}
                  onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                  className="w-full bg-[#FAF8F5] border border-[#E8E2DA] rounded-xl px-3.5 py-2.5 text-xs text-[#232120] outline-none focus:border-[#232120]"
                />
              </div>
            </div>
          </div>

          {/* Gift Wrapping Option */}
          <div className="bg-white p-6 rounded-3xl border border-[#E8E2DA] space-y-4">
            <h2 className="text-sm font-bold text-[#232120] flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#FAF8F5] border border-[#E8E2DA] text-xs font-bold flex items-center justify-center text-[#E76F51]">
                ۲
              </span>
              <span>بسته‌بندی هدیه و یادداشت اختصاصی</span>
            </h2>

            <label className="flex items-center gap-3 p-3 bg-[#FAF8F5] rounded-2xl border border-[#E8E2DA] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={formData.isGift}
                onChange={(e) => setFormData({ ...formData, isGift: e.target.checked })}
                className="w-4 h-4 accent-[#E76F51] rounded"
              />
              <div className="space-y-0.5">
                <span className="text-xs font-bold text-[#232120] flex items-center gap-1.5">
                  <Gift className="w-3.5 h-3.5 text-[#E76F51]" />
                  این سفارش را برای هدیه آماده کنید (رایگان)
                </span>
                <span className="text-[11px] text-[#736E6A] block">
                  جعبه کادویی میمو، کاغذ کشی رنگی و روبان بدون فاکتور قیمت درون بسته
                </span>
              </div>
            </label>

            {formData.isGift && (
              <div className="space-y-1.5 animate-in fade-in pt-1">
                <label className="text-xs font-bold text-[#232120] block">
                  متن کارت هدیه:
                </label>
                <textarea
                  rows={2}
                  placeholder="متن دلخواهتان را برای تبریک تولد، سالگرد یا آرزوی خوب بنویسید تا دست‌نویس شود..."
                  value={formData.giftNote}
                  onChange={(e) => setFormData({ ...formData, giftNote: e.target.value })}
                  className="w-full bg-[#FAF8F5] border border-[#E8E2DA] rounded-xl px-3.5 py-2.5 text-xs text-[#232120] outline-none focus:border-[#232120]"
                />
              </div>
            )}
          </div>
        </div>

        {/* Order Summary & Payment Button (Sidebar) */}
        <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-[#E8E2DA] space-y-6 sticky top-24">
          <h2 className="text-sm font-bold text-[#232120]">خلاصه اقلام سفارش</h2>

          {/* Mini Items List */}
          <div className="max-h-48 overflow-y-auto space-y-2.5 pr-1 divide-y divide-[#F5EFEB]">
            {cart.map((item) => (
              <div key={`${item.product.id}-${item.selectedColor}`} className="pt-2 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2.5 truncate">
                  <img
                    src={item.product.images[0]}
                    alt=""
                    className="w-10 h-10 object-cover rounded-lg bg-[#F7F3EE] shrink-0"
                  />
                  <div className="truncate">
                    <span className="font-bold text-[#232120] block truncate">
                      {item.product.persianName}
                    </span>
                    <span className="text-[10px] text-[#736E6A] font-tabular">
                      تعداد: {toPersianDigits(item.quantity)}
                    </span>
                  </div>
                </div>
                <span className="font-bold text-[#232120] font-tabular shrink-0">
                  {formatPrice(item.product.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          {/* Pricing calculations */}
          <div className="space-y-2.5 text-xs text-[#736E6A] pt-3 border-t border-[#E8E2DA]">
            <div className="flex justify-between">
              <span>مجموع اقلام</span>
              <span className="font-tabular text-[#232120] font-bold">{formatPrice(subtotal)}</span>
            </div>
            {discountTotal > 0 && (
              <div className="flex justify-between text-[#E76F51]">
                <span>تخفیف میمو</span>
                <span className="font-tabular font-bold">- {formatPrice(discountTotal)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span>هزینه پست پیشتاز</span>
              <span className="font-tabular text-[#232120] font-bold">
                {shippingFee === 0 ? 'رایگان' : formatPrice(shippingFee)}
              </span>
            </div>
            <div className="pt-3 border-t border-[#E8E2DA] flex justify-between text-base font-extrabold text-[#232120]">
              <span>مبلغ نهایی پرداخت</span>
              <span className="font-tabular text-lg text-[#E76F51]">
                {formatPrice(finalTotal)}
              </span>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-[#E76F51] hover:bg-[#d85e40] active:scale-[0.99] text-white font-bold text-sm rounded-2xl shadow-md transition-all flex items-center justify-center gap-2"
          >
            <CheckCircle2 className="w-5 h-5" />
            <span>ثبت نهایی سفارش</span>
          </button>

          <p className="text-[11px] text-[#736E6A] text-center leading-relaxed">
            این یک نسخه نمایشی فرانت‌اند از فروشگاه میمو برای ارزیابی پورتفولیو است. با کلیک بر روی ثبت نهایی، پیام تایید ثبت سفارش نمایش داده می‌شود.
          </p>
        </div>
      </form>
    </div>
  );
};
