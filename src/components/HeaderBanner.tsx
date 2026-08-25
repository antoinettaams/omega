import React from 'react';
import { Truck, ShieldCheck, } from 'lucide-react';

interface HeaderBannerProps {
  onOpenOrderModal: () => void;
}

export const HeaderBanner: React.FC<HeaderBannerProps> = ({ onOpenOrderModal }) => {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onOpenOrderModal();
  };

  return (
    <header className="w-full bg-slate-950 text-white sticky top-0 z-40 shadow-md border-b border-slate-800">
      {/* Main navigation / brand header */}
      <div className="max-w-6xl mx-auto px-4 py-3 sm:py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex flex-col">
            <span className="font-serif tracking-widest text-lg md:text-xl font-bold uppercase text-slate-100 flex items-center gap-1.5">
              <span className="text-amber-400 text-xl font-black">Ω</span> OMEGA
            </span>
          </div>
        </div>

        {/* Quick highlight pills */}
        <div className="hidden sm:flex items-center gap-4 text-xs text-slate-300">
          <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-full">
            <Truck className="w-4 h-4 text-emerald-400" />
            <span>Livraison Gratuite</span>
          </div>
          <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-full">
            <ShieldCheck className="w-4 h-4 text-amber-400" />
            <span>Paiement à la Livraison</span>
          </div>
        </div>

        {/* Header Direct CTA */}
        <button
          type="button"
          onClick={handleClick}
          className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black px-4 sm:px-5 py-2 rounded-xl text-xs sm:text-sm transition-all transform active:scale-95 shadow-md flex items-center gap-1.5 cursor-pointer"
          id="header-cta-button"
        >
          <span>Commander</span>
        </button>
      </div>
    </header>
  );
};
