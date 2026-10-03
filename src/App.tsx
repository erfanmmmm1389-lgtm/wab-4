/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ShopProvider, useShop } from './context/ShopContext';
import { Header } from './components/Header';
import { MobileBottomNav } from './components/MobileBottomNav';
import { CartDrawer } from './components/CartDrawer';
import { SearchOverlay } from './components/SearchOverlay';
import { Toast } from './components/Toast';
import { Footer } from './components/Footer';

// Pages
import { Home } from './pages/Home';
import { Shop } from './pages/Shop';
import { ProductDetails } from './pages/ProductDetails';
import { Categories } from './pages/Categories';
import { Collections } from './pages/Collections';
import { GiftGuide } from './pages/GiftGuide';
import { Favorites } from './pages/Favorites';
import { Cart } from './pages/Cart';
import { Checkout } from './pages/Checkout';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { FAQ } from './pages/FAQ';

const MainContent: React.FC = () => {
  const { currentPage } = useShop();

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home />;
      case 'shop':
        return <Shop />;
      case 'product-details':
        return <ProductDetails />;
      case 'categories':
        return <Categories />;
      case 'collections':
        return <Collections />;
      case 'gift-guide':
        return <GiftGuide />;
      case 'favorites':
        return <Favorites />;
      case 'cart':
        return <Cart />;
      case 'checkout':
        return <Checkout />;
      case 'about':
        return <About />;
      case 'contact':
        return <Contact />;
      case 'faq':
        return <FAQ />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#232120]">
      {/* Top Header */}
      <Header />

      {/* Main Dynamic View */}
      <main className="flex-1 pb-16 lg:pb-0">{renderPage()}</main>

      {/* Footer */}
      <Footer />

      {/* Mobile Fixed Bottom Nav */}
      <MobileBottomNav />

      {/* Slide-over Cart Drawer */}
      <CartDrawer />

      {/* Search Overlay Dialog */}
      <SearchOverlay />

      {/* Toast Feedback */}
      <Toast />
    </div>
  );
};

export default function App() {
  return (
    <ShopProvider>
      <MainContent />
    </ShopProvider>
  );
}
