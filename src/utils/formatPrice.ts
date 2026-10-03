/**
 * Utility functions for Persian number formatting and Toman currency display
 */

const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

export function toPersianDigits(n: number | string): string {
  return String(n).replace(/\d/g, (d) => PERSIAN_DIGITS[parseInt(d, 10)]);
}

export function formatPrice(price: number, showCurrency = true): string {
  // Format with thousand separators: e.g. 350,000
  const formatted = price.toLocaleString('en-US');
  const persianStr = toPersianDigits(formatted);
  return showCurrency ? `${persianStr} تومان` : persianStr;
}

export function calculateDiscount(price: number, oldPrice?: number): number {
  if (!oldPrice || oldPrice <= price) return 0;
  return Math.round(((oldPrice - price) / oldPrice) * 100);
}
