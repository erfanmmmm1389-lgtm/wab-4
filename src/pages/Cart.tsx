import React from 'react';
import { useShop } from '../context/ShopContext';
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowLeft,
  ShieldCheck,
  Gift,
  Truck,
} from 'lucide-react';
import { formatPrice, toPersianDigits } from '../utils/formatPrice';

export const Cart: React.FC = () => {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    clearCart,
    subtotal,
    discountTotal,
    shippingFee,
    finalTotal,
    navigateTo,
  } = useShop();

  const FREE_SHIPPING_THRESHOLD = 600000;
  const currentTotal = finalTotal - shippingFee;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - currentTotal);
  const progressPercent = Math.min(100, Math.round((currentTotal / FREE_SHIPPING_THRESHOLD) * 100));

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-md mx-auto text-center bg-white p-8 sm:p-12 rounded-3xl border border-[#E8E2DA] space-y-5">
          <div className="w-16 h-16 rounded-full bg-[#FAF8F5] border border-[#E8E2DA] flex items-center justify-center mx-auto text-[#736E6A]">
            <ShoppingBag className="w-8 h-8 stroke-1 text-[#C4BCB1]" />
          </div>
          <div className="space-y-1">
            <h1 className="text-lg sm:text-xl font-bold text-[#232120]">سبد خرید شما در حال حاضر خالی است</h1>
            <p className="text-xs text-[#736E6A]">
              محصولات فانتزی و دوست‌داشتنی میمو را مرور کنید و سبد خود را پر کنید!
            </p>
          </div>
          <button
            onClick={() => navigateTo('shop')}
            className="px-6 py-3 bg-[#232120] hover:bg-[#383533] text-white text-xs sm:text-sm font-bold rounded-full transition-colors inline-flex items-center gap-2"
          >
            <span>دیدن فروشگاه</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="border-b border-[#E8E2DA] pb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#232120]">سبد خرید شما</h1>
          <p className="text-xs text-[#736E6A] mt-1 font-tabular">
            شامل {toPersianDigits(cart.length)} قلم کالا
          </p>
        </div>
        <button
          onClick={clearCart}
          className="text-xs text-[#736E6A] hover:text-[#E76F51] flex items-center gap-1 transition-colors"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>خالی کردن سبد</span>
        </button>
      </div>

      {/* Free Shipping Alert Box */}
      <div className="p-4 bg-white rounded-2xl border border-[#E8E2DA] space-y-2">
        <div className="flex justify-between items-center text-xs font-semibold">
          {remainingForFreeShipping > 0 ? (
            <span className="text-[#232120]">
              تنها{' '}
              <strong className="text-[#E76F51] font-bold font-tabular">
                {formatPrice(remainingForFreeShipping)}
              </strong>{' '}
              تا ارسال رایگان پست پیشتاز باقی مانده است.
            </span>
          ) : (
            <span className="text-[#67B99A] font-bold flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" /> تبریک! سفارش شما شامل ارسال رایگان به سراسر کشور شد.
            </span>
          )}
          <span className="text-[#736E6A] font-tabular">
            {toPersianDigits(progressPercent)}٪
          </span>
        </div>
        <div className="w-full h-2 bg-[#FAF8F5] rounded-full overflow-hidden border border-[#E8E2DA]">
          <div
            className="h-full bg-[#67B99A] transition-all duration-300 rounded-full"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Layout Grid: Items List + Order Summary Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Cart Items List */}
        <div className="lg:col-span-8 space-y-4">
          {cart.map((item) => (
            <div
              key={`${item.product.id}-${item.selectedColor || 'def'}`}
              className="bg-white p-4 sm:p-5 rounded-2xl border border-[#E8E2DA] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4">
                <img
                  src={item.product.images[0]}
                  alt={item.product.persianName}
                  className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-xl bg-[#F7F3EE] shrink-0"
                />
                <div className="space-y-1">
                  <span className="text-[11px] text-[#736E6A]">{item.product.category}</span>
                  <h3
                    onClick={() => navigateTo('product-details', { productSlug: item.product.slug })}
                    className="text-sm sm:text-base font-bold text-[#232120] hover:text-[#E76F51] cursor-pointer transition-colors"
                  >
                    {item.product.persianName}
                  </h3>
                  {item.selectedColor && (
                    <span className="text-xs text-[#736E6A] block">
                      رنگ: <strong className="text-[#232120]">{item.selectedColor}</strong>
                    </span>
                  )}
                  <span className="text-xs font-semibold text-[#736E6A] font-tabular sm:hidden block pt-1">
                    قیمت واحد: {formatPrice(item.product.price)}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-0 border-[#F5EFEB]">
                {/* Stepper */}
                <div className="flex items-center border border-[#E8E2DA] rounded-xl bg-[#FAF8F5]">
                  <button
                    onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                    className="p-2 hover:bg-[#F5EFEB] rounded-r-xl text-[#232120]"
                    aria-label="کاهش تعداد"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-3 text-xs sm:text-sm font-bold font-tabular text-[#232120]">
                    {toPersianDigits(item.quantity)}
                  </span>
                  <button
                    onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                    className="p-2 hover:bg-[#F5EFEB] rounded-l-xl text-[#232120]"
                    aria-label="افزایش تعداد"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Total Line Price */}
                <div className="text-left">
                  <span className="text-sm sm:text-base font-bold text-[#232120] font-tabular block">
                    {formatPrice(item.product.price * item.quantity)}
                  </span>
                </div>

                {/* Remove */}
                <button
                  onClick={() => removeFromCart(item.product.id)}
                  className="text-[#C4BCB1] hover:text-[#E76F51] p-1.5 transition-colors"
                  aria-label="حذف این کالا"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Sidebar Summary */}
        <div className="lg:col-span-4 bg-white p-6 rounded-3xl border border-[#E8E2DA] space-y-5 sticky top-24">
          <h2 className="text-base font-bold text-[#232120]">خلاصه سفارش</h2>

          <div className="space-y-3 text-xs text-[#736E6A]">
            <div className="flex justify-between">
              <span>مجموع قیمت کالاها</span>
              <span className="font-tabular font-bold text-[#232120]">{formatPrice(subtotal)}</span>
            </div>
            {discountTotal > 0 && (
              <div className="flex justify-between text-[#E76F51]">
                <span>سود شما از خرید (تخفیف)</span>
                <span className="font-tabular font-bold">- {formatPrice(discountTotal)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span>هزینه ارسال با پیشتاز</span>
              <span className="font-tabular font-bold text-[#232120]">
                {shippingFee === 0 ? 'رایگان' : formatPrice(shippingFee)}
              </span>
            </div>
            <div className="pt-3 border-t border-[#E8E2DA] flex justify-between text-sm sm:text-base font-extrabold text-[#232120]">
              <span>مبلغ نهایی پرداخت</span>
              <span className="font-tabular text-lg text-[#E76F51]">
                {formatPrice(finalTotal)}
              </span>
            </div>
          </div>

          <button
            onClick={() => navigateTo('checkout')}
            className="w-full py-3.5 bg-[#E76F51] hover:bg-[#d85e40] active:scale-[0.99] text-white font-bold text-sm rounded-2xl shadow-sm transition-all flex items-center justify-center gap-2"
          >
            <span>ادامه فرایند خرید و ثبت اطلاعات</span>
            <ArrowLeft className="w-4 h-4" />
          </button>

          <button
            onClick={() => navigateTo('shop')}
            className="w-full py-2.5 bg-[#F7F3EE] hover:bg-[#EAE3DB] text-[#232120] text-xs font-semibold rounded-2xl transition-colors"
          >
            بازگشت به فروشگاه و ادامه خرید
          </button>
        </div>
      </div>
    </div>
  );
};
