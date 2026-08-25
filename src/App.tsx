/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { WatchColor, OrderFormData } from './types';
import { HeaderBanner } from './components/HeaderBanner';
import { ProductGallery } from './components/ProductGallery';
import { ProductDetails } from './components/ProductDetails';
import { FeaturesSection } from './components/FeaturesSection';
import { VideoShowcaseSection } from './components/VideoShowcaseSection';
import { UnboxingDeliverySection } from './components/UnboxingDeliverySection';
import { PromoBannerCTA } from './components/PromoBannerCTA';
import { OrderModal } from './components/OrderModal';
import { CustomerReviews } from './components/CustomerReviews';
import { FAQSection } from './components/FAQSection';
import { OrderSuccessModal } from './components/OrderSuccessModal';
import { StickyBottomCTA } from './components/StickyBottomCTA';
import { ShieldCheck, Truck, RotateCcw, Sparkles } from 'lucide-react';

export default function App() {
  const [selectedColor, setSelectedColor] = useState<WatchColor>('bleu');
  const [isOrderModalOpen, setIsOrderModalOpen] = useState<boolean>(false);
  const [confirmedOrder, setConfirmedOrder] = useState<
    (OrderFormData & { orderNumber: string; totalPrice: number; unitPrice: number }) | null
  >(null);

  const handleOpenOrderModal = () => {
    setIsOrderModalOpen(true);
  };

  const handleOrderSubmitted = (
    orderData: OrderFormData & { orderNumber: string; totalPrice: number; unitPrice: number }
  ) => {
    setIsOrderModalOpen(false);
    setConfirmedOrder(orderData);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans">
      {/* Top Navigation */}
      <HeaderBanner onOpenOrderModal={handleOpenOrderModal} />

      {/* Main Hero Product Section */}
      <main className="max-w-6xl mx-auto px-4 py-6 sm:py-10 w-full flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Product Visuals & Interactive Gallery (5 cols on lg) */}
          <div className="lg:col-span-6 w-full lg:sticky lg:top-24">
            <ProductGallery
              selectedColor={selectedColor}
              onSelectColor={setSelectedColor}
            />
          </div>

          {/* Right Column: Pricing, Color Swatches, Scarcity, CTA (7 cols on lg) */}
          <div className="lg:col-span-6 w-full">
            <ProductDetails
              selectedColor={selectedColor}
              onSelectColor={setSelectedColor}
              onOpenOrderModal={handleOpenOrderModal}
            />
          </div>
        </div>
      </main>

      {/* Trust Badges Banner */}
      <div className="w-full bg-slate-900 text-white py-6 border-y border-slate-800">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 text-center">
          <div className="flex flex-col items-center gap-1.5 p-2">
            <div className="w-10 h-10 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center mb-1">
              <Truck className="w-5 h-5" />
            </div>
            <span className="font-bold text-xs sm:text-sm text-slate-100">Livraison Gratuite</span>
            <span className="text-[11px] text-slate-400">Cotonou, Calavi, Porto-Novo, Parakou...</span>
          </div>

          <div className="flex flex-col items-center gap-1.5 p-2">
            <div className="w-10 h-10 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center mb-1">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <span className="font-bold text-xs sm:text-sm text-slate-100">Paiement à la Réception</span>
          </div>

          <div className="flex flex-col items-center gap-1.5 p-2">
            <div className="w-10 h-10 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center mb-1">
              <RotateCcw className="w-5 h-5" />
            </div>
            <span className="font-bold text-xs sm:text-sm text-slate-100">Contrôle à la Réception</span>
          </div>

          <div className="flex flex-col items-center gap-1.5 p-2">
            <div className="w-10 h-10 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center mb-1">
              <Sparkles className="w-5 h-5" />
            </div>
            <span className="font-bold text-xs sm:text-sm text-slate-100">Coffret Inclus</span>
            <span className="text-[11px] text-slate-400">Avec coussinet de protection</span>
          </div>
        </div>
      </div>

      {/* 4 Models Video Showcase Grid */}
      <VideoShowcaseSection
        onSelectColor={setSelectedColor}
        onOpenOrderModal={handleOpenOrderModal}
      />

      {/* Product Specifications */}
      <FeaturesSection />

      {/* Unboxing & Delivery in Benin */}
      <UnboxingDeliverySection />

      {/* Intermediate Action Banner */}
      <PromoBannerCTA onOpenOrderModal={handleOpenOrderModal} />

      {/* Verified Customer Reviews */}
      <CustomerReviews />

      {/* Frequently Asked Questions */}
      <FAQSection />

      {/* Sticky Mobile / Tablet CTA */}
      <StickyBottomCTA
        selectedColor={selectedColor}
        onOpenOrderModal={handleOpenOrderModal}
      />

      {/* Order & Payment Modal Dialog */}
      <OrderModal
        isOpen={isOrderModalOpen}
        onClose={() => setIsOrderModalOpen(false)}
        selectedColor={selectedColor}
        onSelectColor={setSelectedColor}
        onSubmitSuccess={handleOrderSubmitted}
      />

      {/* Order Confirmation Modal */}
      <OrderSuccessModal
        order={confirmedOrder}
        onClose={() => setConfirmedOrder(null)}
      />

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-8 border-t border-slate-900 text-xs">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex flex-col">
            <span className="font-serif font-bold text-slate-200 tracking-wider text-sm">
              Ω OMEGA 
            </span>
            <span className="text-[11px] text-slate-500 mt-0.5">
              Offre Spéciale TikTok Bénin • 30.000 FCFA au lieu de 45.500 FCFA • Livraison Gratuite partout au Bénin
            </span>
          </div>

          <div className="flex items-center gap-4 text-[11px] text-slate-400">
            <span>Paiement à la Livraison</span>
            <span>•</span>
            <span>Service Client Bénin</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
