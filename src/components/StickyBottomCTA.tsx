import React, { useState, useEffect } from 'react';
import { WatchColor } from '../types';
import { COLOR_VARIANTS } from '../data/productData';
import { ArrowUpRight, Sparkles } from 'lucide-react';

interface StickyBottomCTAProps {
  selectedColor: WatchColor;
  onOpenOrderModal: () => void;
}

export const StickyBottomCTA: React.FC<StickyBottomCTAProps> = ({
  selectedColor,
  onOpenOrderModal,
}) => {
  const [visible, setVisible] = useState(false);
  const currentVariant = COLOR_VARIANTS[selectedColor] || COLOR_VARIANTS.bleu;

  useEffect(() => {
    const handleScroll = () => {
      // Show sticky CTA when scrolled down past 350px
      if (window.scrollY > 350) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 bg-slate-950/95 backdrop-blur-md border-t border-slate-800 p-3 sm:py-3.5 shadow-2xl animate-in slide-in-from-bottom duration-300">
      <div className="max-w-4xl mx-auto flex items-center justify-between gap-3">
        {/* Left price & color info */}
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-10 h-10 rounded-lg bg-slate-800 border border-slate-700 overflow-hidden shrink-0 flex items-center justify-center">
            <img
              src={currentVariant.image}
              alt={currentVariant.name}
              className="w-full h-full object-contain p-0.5"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-xs sm:text-sm font-bold text-slate-100 truncate">
              Montre OMEGA ({currentVariant.name})
            </span>
            <span className="text-[10px] text-emerald-400 font-medium truncate flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
              Livraison Gratuite & Paiement Réception
            </span>
          </div>
        </div>

        {/* Right CTA Button */}
        <button
          onClick={onOpenOrderModal}
          className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black px-5 sm:px-7 py-2.5 rounded-xl text-xs sm:text-sm shadow-md transition-transform transform active:scale-95 flex items-center gap-1.5 shrink-0 cursor-pointer"
          id="btn-sticky-order-modal"
        >
          <span>Commander</span>
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
