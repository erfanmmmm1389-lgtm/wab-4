import React from 'react';
import { useShop } from '../context/ShopContext';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowLeft, Gift, ShieldCheck } from 'lucide-react';
import { formatPrice, toPersianDigits } from '../utils/formatPrice';

export const CartDrawer: React.FC = () => {
  const {
    isCartOpen,
    setIsCartOpen,
    cart,
    removeFromCart,
    updateQuantity,
    subtotal,
    discountTotal,
    shippingFee,
    finalTotal,
    navigateTo,
  } = useShop();

  if (!isCartOpen) return null;

  const FREE_SHIPPING_THRESHOLD = 600000;
  const currentTotal = finalTotal - shippingFee;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - currentTotal);
  const progressPercent = Math.min(100, Math.round((currentTotal / FREE_SHIPPING_THRESHOLD) * 100));

  const handleCheckoutClick = () => {
    setIsCartOpen(false);
    navigateTo('checkout');
  };

  const handleViewCartPage = () => {
    setIsCartOpen(false);
    navigateTo('cart');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={() => setIsCartOpen(false)}
        className="absolute inset-0 bg-[#232120]/40 backdrop-blur-xs transition-opacity animate-in fade-in"
      />

      <div className="fixed inset-y-0 left-0 max-w-full flex pl-0 md:pl-10">
        <aside
          aria-label="سبد خرید"
          className="w-screen max-w-md bg-[#FAF8F5] shadow-2xl flex flex-col border-r border-[#E8E2DA] animate-in slide-in-from-left duration-200"
        >
          {/* Header */}
          <div className="px-5 py-4 bg-white border-b border-[#E8E2DA] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#E76F51]" />
              <h2 className="text-base font-bold text-[#232120]">سبد خرید شما</h2>
              <span className="text-xs text-[#736E6A] font-tabular">
                ({toPersianDigits(cart.length)} قلم کالا)
              </span>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-2 text-[#736E6A] hover:text-[#232120] hover:bg-[#F5EFEB] rounded-full transition-colors"
              aria-label="بستن سبد خرید"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress bar */}
          <div className="px-5 py-3 bg-[#F7F3EE] border-b border-[#E8E2DA]">
            <div className="flex justify-between items-center text-xs mb-1.5 font-medium">
              {remainingForFreeShipping > 0 ? (
                <span>
                  تنها{' '}
                  <strong className="text-[#E76F51] font-bold font-tabular">
                    {formatPrice(remainingForFreeShipping)}
                  </strong>{' '}
                  تا ارسال رایگان
                </span>
              ) : (
                <span className="text-[#67B99A] font-bold flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4" /> تبریک! سفارش شما شامل ارسال رایگان شد
                </span>
              )}
              <span className="text-[#736E6A] font-tabular">
                {toPersianDigits(progressPercent)}٪
              </span>
            </div>
            <div className="w-full h-2 bg-[#E8E2DA] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#67B99A] transition-all duration-300 rounded-full"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Items List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#F5EFEB] flex items-center justify-center text-[#736E6A]">
                  <ShoppingBag className="w-8 h-8 stroke-1 text-[#C4BCB1]" />
                </div>
                <div>
                  <p className="text-base font-bold text-[#232120]">سبد خرید شما در حال حاضر خالی است</p>
                  <p className="text-xs text-[#736E6A] mt-1">
                    چیزهای دوست‌داشتنی زیادی در میمو منتظر شما هستند!
                  </p>
                </div>
                <button
                  onClick={() => {
                    setIsCartOpen(false);
                    navigateTo('shop');
                  }}
                  className="px-6 py-2.5 bg-[#232120] text-white text-xs font-semibold rounded-full hover:bg-[#383533] transition-colors"
                >
                  دیدن فروشگاه
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={`${item.product.id}-${item.selectedColor || 'default'}`}
                  className="flex gap-3 bg-white p-3 rounded-xl border border-[#E8E2DA]"
                >
                  <img
                    src={item.product.images[0]}
                    alt={item.product.persianName}
                    className="w-20 h-20 rounded-lg object-cover bg-[#F7F3EE] shrink-0"
                  />
                  <div className="flex-1 flex flex-col justify-between">
                    <div className="flex justify-between items-start gap-1">
                      <div>
                        <h4 className="text-xs sm:text-sm font-bold text-[#232120] line-clamp-1">
                          {item.product.persianName}
                        </h4>
                        {item.selectedColor && (
                          <span className="text-[11px] text-[#736E6A] block mt-0.5">
                            رنگ: {item.selectedColor}
                          </span>
                        )}
                      </div>
                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="text-[#C4BCB1] hover:text-[#E76F51] p-1 transition-colors"
                        aria-label="حذف کالا"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex justify-between items-center mt-2">
                      {/* Quantity Stepper */}
                      <div className="flex items-center border border-[#E8E2DA] rounded-lg bg-[#FAF8F5]">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="p-1 hover:bg-[#F5EFEB] rounded-r-lg text-[#232120]"
                          aria-label="کاهش تعداد"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-2 text-xs font-bold font-tabular text-[#232120]">
                          {toPersianDigits(item.quantity)}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="p-1 hover:bg-[#F5EFEB] rounded-l-lg text-[#232120]"
                          aria-label="افزایش تعداد"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Item Total Price */}
                      <span className="text-xs sm:text-sm font-bold text-[#232120] font-tabular">
                        {formatPrice(item.product.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Summary */}
          {cart.length > 0 && (
            <div className="p-5 bg-white border-t border-[#E8E2DA] space-y-3">
              <div className="space-y-1.5 text-xs text-[#736E6A]">
                <div className="flex justify-between">
                  <span>مجموع کالاها</span>
                  <span className="font-tabular text-[#232120]">{formatPrice(subtotal)}</span>
                </div>
                {discountTotal > 0 && (
                  <div className="flex justify-between text-[#E76F51]">
                    <span>تخفیف محصولات</span>
                    <span className="font-tabular">- {formatPrice(discountTotal)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>هزینه ارسال</span>
                  <span className="font-tabular text-[#232120]">
                    {shippingFee === 0 ? 'رایگان' : formatPrice(shippingFee)}
                  </span>
                </div>
                <div className="pt-2 border-t border-[#F5EFEB] flex justify-between text-sm font-bold text-[#232120]">
                  <span>مبلغ قابل پرداخت</span>
                  <span className="font-tabular text-base text-[#E76F51]">
                    {formatPrice(finalTotal)}
                  </span>
                </div>
              </div>

              <div className="pt-2 flex flex-col gap-2">
                <button
                  onClick={handleCheckoutClick}
                  className="w-full py-3 bg-[#E76F51] hover:bg-[#d85e40] active:scale-[0.99] text-white font-bold text-sm rounded-xl shadow-sm transition-all flex items-center justify-center gap-2"
                >
                  <span>ادامه فرایند خرید</span>
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleViewCartPage}
                  className="w-full py-2 bg-[#F7F3EE] hover:bg-[#EFE8E1] text-[#232120] text-xs font-semibold rounded-xl transition-colors"
                >
                  مشاهده سبد خرید کامل
                </button>
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
};
