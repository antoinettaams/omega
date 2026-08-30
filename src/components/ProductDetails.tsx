import React from 'react';
import { WatchColor } from '../types';
import { PRODUCT_INFO, COLOR_VARIANTS } from '../data/productData';
import { Star, CheckCircle, Truck, ShieldCheck, Flame, Gift, ArrowDown } from 'lucide-react';

interface ProductDetailsProps {
  selectedColor: WatchColor;
  onSelectColor: (color: WatchColor) => void;
  onOpenOrderModal: () => void;
}

export const ProductDetails: React.FC<ProductDetailsProps> = ({
  selectedColor,
  onSelectColor,
  onOpenOrderModal,
}) => {
  const currentVariant = COLOR_VARIANTS[selectedColor] || COLOR_VARIANTS.bleu;

  return (
    <div className="flex flex-col gap-5">
      {/* Brand and Title */}
      <div>
        <div className="flex items-center gap-2 mb-1.5">
          <span className="bg-amber-100 text-amber-900 border border-amber-300 font-bold text-[11px] px-2.5 py-0.5 rounded-full uppercase tracking-wider">
            Édition Limitée
          </span>
          <div className="flex items-center text-amber-500 text-xs">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            ))}
            <span className="text-slate-600 font-bold ml-1.5 text-xs">4.9/5 ({PRODUCT_INFO.totalReviews} avis vérifiés)</span>
          </div>
        </div>

        <h1 className="font-serif text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight leading-tight">
          {PRODUCT_INFO.name}
        </h1>
      </div>

      {/* Pricing Box */}
      <div className="bg-slate-900 text-white p-4 rounded-xl shadow-sm border border-slate-800 flex flex-col gap-2.5">
        <div className="flex items-baseline gap-3 flex-wrap">
          <span className="text-3xl sm:text-4xl font-black text-amber-400 font-mono tracking-tight">
            25.000 <span className="text-xl font-bold text-slate-200">FCFA</span>
          </span>
          <span className="text-lg text-slate-400 line-through font-mono">
            45.500 FCFA
          </span>
          <span className="bg-red-600 text-white font-extrabold text-xs px-2.5 py-1 rounded-full uppercase tracking-wider animate-pulse">
            -34% ÉCONOMIE
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-slate-800 text-xs text-slate-300">
          <div className="flex items-center gap-1.5 font-medium text-emerald-400">
            <Truck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Livraison Gratuite</span>
          </div>
          <div className="flex items-center gap-1.5 font-medium text-amber-300">
            <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
            <span>Paiement à la Livraison</span>
          </div>
        </div>
      </div>

      {/* Color Selection */}
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between">
          <label className="text-sm font-bold text-slate-900">
            Couleur : <span className="text-amber-700 font-semibold">{currentVariant.name}</span>
          </label>
          <span className="text-xs text-slate-500">4 coloris disponibles</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {(Object.keys(COLOR_VARIANTS) as WatchColor[]).map((colorKey) => {
            const variant = COLOR_VARIANTS[colorKey];
            const isSelected = selectedColor === colorKey;

            return (
              <button
                key={colorKey}
                type="button"
                onClick={() => onSelectColor(colorKey)}
                className={`relative flex items-center gap-2 p-2.5 rounded-xl border-2 transition-all text-left cursor-pointer ${
                  isSelected
                    ? 'border-amber-600 bg-amber-50/50 shadow-xs'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
                id={`btn-color-select-${colorKey}`}
              >
                <span
                  className="w-5 h-5 rounded-full shrink-0 border border-white shadow-xs"
                  style={{ backgroundColor: variant.colorCode }}
                />
                <div className="flex flex-col leading-tight min-w-0">
                  <span className={`text-xs font-bold truncate ${isSelected ? 'text-amber-950' : 'text-slate-800'}`}>
                    {variant.name}
                  </span>
                  <span className="text-[10px] text-slate-500 truncate">
                    {isSelected ? 'Sélectionné' : 'Disponible'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
        <p className="text-xs text-slate-600 italic mt-0.5">
          👉 {currentVariant.tagline}
        </p>
      </div>

      {/* Quick summary check list */}
      <div className="space-y-1.5 text-xs text-slate-700 bg-slate-100/80 p-3.5 rounded-xl border border-slate-200">
        <div className="flex items-center gap-2 font-medium">
          <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>Boîtier en acier massif & cadrans fonctionnels</span>
        </div>
        <div className="flex items-center gap-2 font-medium">
          <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>Bracelet en cuir souple grand confort avec coutures soignées</span>
        </div>
        <div className="flex items-center gap-2 font-medium">
          <Gift className="w-4 h-4 text-amber-600 shrink-0" />
          <span><strong>Boîtier de protection inclus</strong> avec chaque montre</span>
        </div>
        <div className="flex items-center gap-2 font-medium">
          <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
          <span><strong>Vérification du colis avant paiement</strong> avec le livreur</span>
        </div>
      </div>

      {/* Primary Conversion Button */}
      <div className="flex flex-col gap-2 pt-1">
        <button
          onClick={onOpenOrderModal}
          className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black py-4 px-6 rounded-xl text-base sm:text-lg shadow-lg hover:shadow-xl transition-all transform active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer group"
          id="btn-main-order-modal"
        >
          <span>COMMANDER MAINTENANT</span>
          <ArrowDown className="w-5 h-5 group-hover:translate-y-0.5 transition-transform" />
        </button>

        <p className="text-center text-[11px] text-slate-500 font-medium">
          🔒 Aucun paiement en ligne nécessaire — Vous payez à la livraison.
        </p>
      </div>
    </div>
  );
};

