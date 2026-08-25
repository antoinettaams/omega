import React from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Truck } from 'lucide-react';

interface PromoBannerCTAProps {
  onOpenOrderModal: () => void;
}

export const PromoBannerCTA: React.FC<PromoBannerCTAProps> = ({ onOpenOrderModal }) => {
  return (
    <section className="py-10 sm:py-14 bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 text-slate-950">
      <div className="max-w-5xl mx-auto px-4 text-center">
        <div className="inline-flex items-center gap-2 bg-black/15 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
          <Sparkles className="w-3.5 h-3.5" /> Offre Limitée TikTok Bénin
        </div>

        <h2 className="font-serif text-2xl sm:text-4xl font-extrabold text-slate-950 tracking-tight max-w-2xl mx-auto leading-tight">
          Profitez du Tarif Spécial à 30.000 FCFA avec Livraison Gratuite
        </h2>

        <p className="text-sm sm:text-base font-medium text-slate-900/80 mt-3 max-w-xl mx-auto">
          Stock limité pour cette semaine. Commandez maintenant et payez uniquement à la livraison.
        </p>

        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={onOpenOrderModal}
            className="w-full sm:w-auto px-8 py-4 bg-slate-950 hover:bg-slate-900 text-amber-400 font-extrabold rounded-2xl shadow-xl hover:shadow-2xl transition-all transform active:scale-95 flex items-center justify-center gap-2 text-base cursor-pointer"
            id="btn-promo-banner-order"
          >
            <span>Commander Maintenant (30.000 FCFA)</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-5 flex items-center justify-center gap-6 text-xs font-semibold text-slate-950/80">
          <span className="flex items-center gap-1.5">
            <Truck className="w-4 h-4" /> Livraison Gratuite Bénin
          </span>
          <span>•</span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4" /> Paiement à la Livraison
          </span>
        </div>
      </div>
    </section>
  );
};
