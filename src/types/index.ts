export type AgeGroup =
  | '۳ تا ۵ سال'
  | '۶ تا ۸ سال'
  | '۹ تا ۱۲ سال'
  | '۱۳ تا ۱۶ سال'
  | '۱۷ سال به بالا'
  | 'برای کلکسیون';

export interface Product {
  id: string;
  slug: string;
  persianName: string;
  englishName: string;
  category: string;
  subcategory: string;
  price: number;
  oldPrice?: number;
  discount?: number;
  stock: number;
  ageRange: AgeGroup;
  colors?: string[];
  material: string;
  size: string;
  description: string;
  shortDescription: string;
  features: string[];
  images: string[];
  rating: number;
  reviewCount: number;
  featured?: boolean;
  bestSeller?: boolean;
  newArrival?: boolean;
  giftable?: boolean;
  tags: string[];
  packageContents?: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  englishName: string;
  description: string;
  iconName: string;
  color: string;
  itemCount: number;
  bannerImage?: string;
}

export interface Collection {
  id: string;
  slug: string;
  name: string;
  englishName: string;
  tagline: string;
  description: string;
  color: string;
  filterCriteria: (p: Product) => boolean;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  productName: string;
  verifiedPurchase: boolean;
  avatarColor: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'سفارش و ارسال' | 'هدیه و بسته‌بندی' | 'محصولات و اصالت' | 'مرجوعی';
}

export interface GiftGuideOption {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  priceRange: string;
  filterTag: string;
  color: string;
  imagePromptIcon: string;
}

export type PageType =
  | 'home'
  | 'shop'
  | 'product-details'
  | 'categories'
  | 'collections'
  | 'gift-guide'
  | 'favorites'
  | 'cart'
  | 'checkout'
  | 'about'
  | 'contact'
  | 'faq';
