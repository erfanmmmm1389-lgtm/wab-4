import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  MessageSquare,
  Sparkles,
} from 'lucide-react';

export const Contact: React.FC = () => {
  const { navigateTo } = useShop();
  const [formData, setFormData] = useState({
    name: '',
    contactInfo: '',
    subject: 'پیگیری سفارش',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.message) {
      setSubmitted(true);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      {/* Header */}
      <div className="border-b border-[#E8E2DA] pb-6 space-y-2">
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#E76F51]">
          <MessageSquare className="w-4 h-4" />
          <span>همیشه پاسخگوی شما هستیم</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#232120]">
          تماس با تیم پشتیبانی میمو
        </h1>
        <p className="text-xs sm:text-sm text-[#736E6A] max-w-xl">
          هر سوالی در مورد انتخاب محصول، سفارش‌های هدیه، بسته‌بندی یا همکاری دارید، با ما در میان بگذارید.
        </p>
      </div>

      {/* Grid: Contact Info Cards + Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Info Cards Column */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white p-5 rounded-2xl border border-[#E8E2DA] flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-[#FAF8F5] border border-[#E8E2DA] text-[#E76F51] flex items-center justify-center shrink-0">
              <Phone className="w-5 h-5" />
            </div>
            <div className="space-y-1 text-xs">
              <h3 className="font-bold text-[#232120] text-sm">شماره تلفن و پشتیبانی</h3>
              <p className="text-[#736E6A] font-tabular">۰۲۱-۸۸۴۵۰۰۰۰</p>
              <p className="text-[#736E6A] font-tabular">۰۹۱۲۳۴۵۶۷۸۹ (پشتیبانی تلگرام و واتساپ)</p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-[#E8E2DA] flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-[#FAF8F5] border border-[#E8E2DA] text-[#6B9AC4] flex items-center justify-center shrink-0">
              <Mail className="w-5 h-5" />
            </div>
            <div className="space-y-1 text-xs">
              <h3 className="font-bold text-[#232120] text-sm">ایمیل سازمانی</h3>
              <p className="text-[#736E6A] font-tabular">hello@mimostore.ir</p>
              <p className="text-[#736E6A]">پاسخگویی حداکثر ظرف ۴ ساعت کاری</p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-[#E8E2DA] flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-[#FAF8F5] border border-[#E8E2DA] text-[#67B99A] flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div className="space-y-1 text-xs">
              <h3 className="font-bold text-[#232120] text-sm">دفتر مرکزی و شوروم</h3>
              <p className="text-[#736E6A] leading-relaxed">
                تهران، خیابان ولیعصر، نرسیده به میدان ونک، پلاک ۲۴، استودیو میمو
              </p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-[#E8E2DA] flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-[#FAF8F5] border border-[#E8E2DA] text-[#F4C95D] flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div className="space-y-1 text-xs">
              <h3 className="font-bold text-[#232120] text-sm">ساعات پاسخگویی تلفنی</h3>
              <p className="text-[#736E6A]">شنبه تا چهارشنبه: ۹ صبح الی ۲۱ شب</p>
              <p className="text-[#736E6A]">پنجشنبه‌ها: ۹ صبح الی ۱۶ عصر</p>
            </div>
          </div>
        </div>

        {/* Contact Form Column */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-[#E8E2DA]">
          {submitted ? (
            <div className="text-center py-12 space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#67B99A]/15 text-[#67B99A] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-[#232120]">پیام شما با موفقیت دریافت شد!</h3>
              <p className="text-xs text-[#736E6A] max-w-sm mx-auto leading-relaxed">
                از ارتباط شما سپاسگزاریم. همکاران ما در بخش پشتیبانی میمو به زودی از طریق شماره یا ایمیل ثبت‌شده با شما تماس خواهند گرفت.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="px-5 py-2.5 bg-[#FAF8F5] border border-[#E8E2DA] rounded-xl text-xs font-semibold text-[#232120]"
              >
                ارسال پیام دیگر
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="text-base font-bold text-[#232120] mb-2">فرم ارسال پیام مستقیم</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-[#232120] block">نام شما *</label>
                  <input
                    type="text"
                    required
                    placeholder="مثال: کیارش امینی"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-[#FAF8F5] border border-[#E8E2DA] rounded-xl px-3.5 py-2.5 text-xs text-[#232120] outline-none focus:border-[#232120]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-[#232120] block">شماره تماس یا ایمیل *</label>
                  <input
                    type="text"
                    required
                    placeholder="موبایل یا ایمیل"
                    value={formData.contactInfo}
                    onChange={(e) => setFormData({ ...formData, contactInfo: e.target.value })}
                    className="w-full bg-[#FAF8F5] border border-[#E8E2DA] rounded-xl px-3.5 py-2.5 text-xs text-[#232120] outline-none focus:border-[#232120]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-[#232120] block">موضوع پیام</label>
                <select
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full bg-[#FAF8F5] border border-[#E8E2DA] rounded-xl px-3.5 py-2.5 text-xs text-[#232120] outline-none focus:border-[#232120]"
                >
                  <option value="پیگیری سفارش">پیگیری وضعیت سفارش پستی</option>
                  <option value="مشاوره هدیه">مشاوره برای انتخاب کادو</option>
                  <option value="پرسش درباره محصول">پرسش درباره متریال یا موجودی کالا</option>
                  <option value="همکاری و انتقاد">پیشنهاد همکاری یا انتقاد</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-[#232120] block">متن پیام *</label>
                <textarea
                  rows={4}
                  required
                  placeholder="متن پیام، کد سفارش یا توضیحات خود را اینجا بنویسید..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-[#FAF8F5] border border-[#E8E2DA] rounded-xl px-3.5 py-2.5 text-xs text-[#232120] outline-none focus:border-[#232120]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-[#232120] hover:bg-[#383533] text-white text-xs sm:text-sm font-bold rounded-xl transition-colors flex items-center justify-center gap-2"
              >
                <span>ارسال پیام</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
