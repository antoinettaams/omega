import React from 'react';
import { WatchColor } from '../types';
import { COLOR_VARIANTS } from '../data/productData';
import { Play, Sparkles, CheckCircle2, ShieldCheck, ArrowRight } from 'lucide-react';

interface VideoShowcaseSectionProps {
  onSelectColor: (color: WatchColor) => void;
  onOpenOrderModal: () => void;
}

export const VideoShowcaseSection: React.FC<VideoShowcaseSectionProps> = ({
  onSelectColor,
  onOpenOrderModal,
}) => {
  return (
    <section className="py-10 sm:py-14 bg-slate-950 text-white border-b border-slate-800" id="video-showcase">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
          <span className="text-amber-400 font-bold uppercase text-xs tracking-wider bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/30 inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" /> Démonstration Réelle
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-white mt-3">
            Découvrez nos 4 Déclinaisons en Vidéo Réelle
          </h2>
          <p className="text-sm text-slate-400 mt-2">
            Des reflets soleillés éclatants sous la lumière naturelle et un confort absolu au poignet.
          </p>
        </div>

        {/* 4 Video Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {(Object.keys(COLOR_VARIANTS) as WatchColor[]).map((colKey) => {
            const variant = COLOR_VARIANTS[colKey];
            return (
              <div
                key={colKey}
                className="bg-slate-900/90 rounded-2xl overflow-hidden border border-slate-800 hover:border-amber-500/50 transition-all flex flex-col group shadow-lg"
              >
                {/* Video container */}
                <div className="relative aspect-[3/4] bg-black overflow-hidden flex items-center justify-center">
                  {variant.video && (
                    <video
                      src={variant.video}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-black/40 pointer-events-none" />

                  {/* Top Badge */}
                  <div className="absolute top-3 left-3 flex items-center gap-1.5 pointer-events-none">
                    <span
                      className="w-3 h-3 rounded-full border border-white/80 shadow-xs"
                      style={{ backgroundColor: variant.colorCode }}
                    />
                    <span className="bg-black/70 backdrop-blur-xs text-white text-[11px] font-bold px-2 py-0.5 rounded-md border border-white/10">
                      {variant.name}
                    </span>
                  </div>

                  <div className="absolute bottom-3 right-3 bg-slate-900/80 backdrop-blur-xs text-amber-400 text-[10px] font-bold px-2 py-1 rounded-md flex items-center gap-1 border border-amber-500/20 pointer-events-none">
                    <Play className="w-2.5 h-2.5 fill-current" /> Vidéo 100% Réelle
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-4 flex flex-col justify-between flex-1">
                  <div>
                    <h3 className="font-bold text-white text-base font-serif">
                      Modèle {variant.name}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                      {variant.tagline}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="text-[11px] text-slate-500">Prix Promo Bénin</span>
                      <span className="font-extrabold text-amber-400 text-base">30.000 FCFA</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        onSelectColor(colKey);
                        onOpenOrderModal();
                      }}
                      className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 active:scale-95 text-slate-950 rounded-xl text-xs font-bold transition-all flex items-center gap-1 shadow-sm cursor-pointer"
                      id={`btn-order-card-${colKey}`}
                    >
                      <span>Commander</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
