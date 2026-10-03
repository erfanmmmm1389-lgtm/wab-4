import React from 'react';
import { useShop } from '../context/ShopContext';
import { Sparkles } from 'lucide-react';

export const Toast: React.FC = () => {
  const { toastMessage } = useShop();

  if (!toastMessage) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 md:bottom-8 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2.5 px-4 py-2.5 bg-[#232120] text-white text-sm font-medium rounded-full shadow-lg transition-all animate-in fade-in slide-in-from-bottom-2 duration-200 pointer-events-none"
    >
      <Sparkles className="w-4 h-4 text-[#F4C95D] shrink-0" />
      <span>{toastMessage}</span>
    </div>
  );
};
