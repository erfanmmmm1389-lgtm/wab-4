import React, { useState } from 'react';
import { FAQS } from '../data/faqs';
import { ChevronDown, HelpCircle, MessageCircle } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const FAQ: React.FC = () => {
  const { navigateTo } = useShop();
  const [openId, setOpenId] = useState<string | null>('faq-1');
  const [activeCategory, setActiveCategory] = useState<string>('همه');

  const categories = ['همه', 'سفارش و ارسال', 'هدیه و بسته‌بندی', 'محصولات و اصالت', 'مرجوعی'];

  const filteredFaqs =
    activeCategory === 'همه'
      ? FAQS
      : FAQS.filter((f) => f.category === activeCategory);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Header */}
      <div className="border-b border-[#E8E2DA] pb-6 space-y-2 text-center">
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#E76F51] bg-[#E76F51]/10 px-3 py-1.5 rounded-full">
          <HelpCircle className="w-3.5 h-3.5" />
          <span>مرکز پرسش‌ها و راهنما</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#232120]">
          پرسش‌های متداول خریداران میمو
        </h1>
        <p className="text-xs sm:text-sm text-[#736E6A] max-w-lg mx-auto">
          پاسخ سریع به رایج‌ترین سوالات پیرامون نحوه سفارش، بسته‌بندی کادو، زمان تحویل و اصالت کالاها.
        </p>

        {/* Category Tabs */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pt-4 pb-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                activeCategory === cat
                  ? 'bg-[#232120] text-white shadow-xs'
                  : 'bg-white border border-[#E8E2DA] text-[#736E6A] hover:text-[#232120]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Accordion List */}
      <div className="space-y-3">
        {filteredFaqs.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <div
              key={faq.id}
              className="bg-white rounded-2xl border border-[#E8E2DA] overflow-hidden transition-all"
            >
              <button
                onClick={() => toggleItem(faq.id)}
                className="w-full text-right p-5 flex items-center justify-between gap-4 focus:outline-none"
              >
                <div className="space-y-1">
                  <span className="text-[11px] font-bold text-[#E76F51] block">
                    {faq.category}
                  </span>
                  <h3 className="text-sm sm:text-base font-bold text-[#232120]">
                    {faq.question}
                  </h3>
                </div>
                <div
                  className={`w-8 h-8 rounded-full bg-[#FAF8F5] border border-[#E8E2DA] flex items-center justify-center text-[#736E6A] transition-transform duration-200 shrink-0 ${
                    isOpen ? 'rotate-180 text-[#232120]' : ''
                  }`}
                >
                  <ChevronDown className="w-4 h-4" />
                </div>
              </button>

              {isOpen && (
                <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#736E6A] leading-relaxed border-t border-[#F5EFEB] animate-in fade-in duration-150">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Direct support CTA */}
      <div className="bg-[#FAF8F5] p-6 rounded-3xl border border-[#E8E2DA] text-center space-y-3">
        <MessageCircle className="w-8 h-8 text-[#6B9AC4] mx-auto" />
        <h3 className="text-base font-bold text-[#232120]">پاسخ سوالتان را پیدا نکردید؟</h3>
        <p className="text-xs text-[#736E6A] max-w-sm mx-auto">
          تیم پشتیبانی میمو هر روز از ساعت ۹ صبح الی ۲۱ شب در تلگرام و تلفن پاسخگوی شماست.
        </p>
        <button
          onClick={() => navigateTo('contact')}
          className="px-5 py-2.5 bg-[#232120] hover:bg-[#383533] text-white text-xs font-bold rounded-xl transition-colors inline-block"
        >
          ارتباط با پشتیبانی
        </button>
      </div>
    </div>
  );
};
