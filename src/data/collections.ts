import { Collection, Product } from '../types';

export const COLLECTIONS: Collection[] = [
  {
    id: 'cute-and-small',
    slug: 'کوچولوهای-دوست‌داشتنی',
    name: 'کوچولوهای دوست‌داشتنی',
    englishName: 'Cute & Small Wonders',
    tagline: 'چیزهای ریز با جذابیت بی‌پایان',
    description: 'مجموعه‌ای گلچین‌شده از جاکلیدی‌ها، فیگورهای بندانگشتی، عروسک‌های مینی و استیکرهای ناز که هر روز لبخند روی لبتان می‌آورند.',
    color: '#F4C95D',
    filterCriteria: (p: Product) =>
      p.tags.includes('کوچک') ||
      p.category === 'جاکلیدی' ||
      p.category === 'استیکر' ||
      p.category === 'هدیه‌های کوچک' ||
      p.subcategory === 'مینیاتوری',
  },
  {
    id: 'under-500k',
    slug: 'هدیه‌های-زیر-۵۰۰-هزار-تومان',
    name: 'هدیه‌های زیر ۵۰۰ هزار تومان',
    englishName: 'Sweet Gifts Under 500k',
    tagline: 'هدیه‌های اقتصادی، باکیفیت و دوست‌داشتنی',
    description: 'ایده‌های عالی برای کادو دادن بدون نگرانی از بودجه؛ مناسب برای سورپرایز دوستان، پارتنر و همکاران.',
    color: '#67B99A',
    filterCriteria: (p: Product) => p.price <= 500000,
  },
  {
    id: 'desk-aesthetic',
    slug: 'برای-میز-کار',
    name: 'برای میز کار و مطالعه',
    englishName: 'Desk & Study Sanctuary',
    tagline: 'فضای کاریت رو گرم و بانشاط کن',
    description: 'نگهدارنده‌های موبایل، فیگورهای رومیزی، پایه‌های قلم و چراغ‌های مینی برای الهام‌بخشی در ساعات کار و درس.',
    color: '#6B9AC4',
    filterCriteria: (p: Product) =>
      p.category === 'لوازم رومیزی' || p.tags.includes('میز کار') || p.tags.includes('دکور'),
  },
  {
    id: 'room-cozy',
    slug: 'برای-اتاق',
    name: 'دکور و اکسسوری اتاق',
    englishName: 'Cozy Room Vibes',
    tagline: 'گوشه دنج و شخصی خودت رو بساز',
    description: 'چراغ‌خواب‌های لمسی نرم، آویزهای فانتزی، پاف‌ها و دکوری‌های ملایم با رنگ‌های آرامش‌بخش برای اتاق خواب.',
    color: '#A288E3',
    filterCriteria: (p: Product) =>
      p.category === 'اکسسوری اتاق' || p.tags.includes('چراغ خواب') || p.tags.includes('اتاق'),
  },
  {
    id: 'figures-world',
    slug: 'دنیای-فیگورها',
    name: 'دنیای فیگور و کلکسیون',
    englishName: 'Art Figures & Collectibles',
    tagline: 'برای دوستداران هنر اسباب‌بازی و کاراکترها',
    description: 'فیگورهای آرتیست توی، شخصیت‌های نوستالژیک و اکشن فیگورهای مفصل‌دار با جزییات رنگ‌آمیزی دقیق.',
    color: '#E76F51',
    filterCriteria: (p: Product) =>
      p.category === 'فیگور' || p.category === 'اکشن فیگور' || p.ageRange === 'برای کلکسیون',
  },
  {
    id: 'mini-accessories',
    slug: 'اکسسوری‌های-کوچک',
    name: 'اکسسوری‌های کوچک و همراه',
    englishName: 'Everyday Little Charms',
    tagline: 'همیشه یک قطعه از حس خوب همراهت باشه',
    description: 'آویزهای کوله‌پشتی، بوک‌مارک‌های فلزی، بندهای سیلیکونی هندزفری و پچ‌های پارچه‌ای اتویی.',
    color: '#6B9AC4',
    filterCriteria: (p: Product) =>
      p.category === 'جاکلیدی' || p.category === 'استیکر' || p.tags.includes('اکسسوری'),
  },
  {
    id: 'new-drops',
    slug: 'پیشنهادهای-جدید',
    name: 'پیشنهادهای تازه رسیده',
    englishName: 'Fresh Arrivals & Drops',
    tagline: 'جدیدترین آیتم‌های اضافه شده به میمو',
    description: 'محصولات تازه‌ای که به تازگی به قفسه‌های میمو رسیده‌اند؛ تعداد محدود و انتخاب‌های ترند فصل.',
    color: '#F4C95D',
    filterCriteria: (p: Product) => Boolean(p.newArrival),
  },
];
