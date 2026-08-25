import React from 'react';
import { boxSetImg, PRODUCT_SPECS } from '../data/productData';
import { Clock, ShieldCheck, Sparkles, Eye, Droplets, Gift, Check, Award } from 'lucide-react';

export const FeaturesSection: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Clock':
        return <Clock className="w-5 h-5 text-amber-600" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5 text-amber-600" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5 text-amber-600" />;
      case 'Eye':
        return <Eye className="w-5 h-5 text-amber-600" />;
      case 'Droplets':
        return <Droplets className="w-5 h-5 text-amber-600" />;
      case 'Gift':
        return <Gift className="w-5 h-5 text-amber-600" />;
      default:
        return <Award className="w-5 h-5 text-amber-600" />;
    }
  };

  return (
    <section className="py-8 sm:py-12 border-t border-b border-slate-200 bg-white" id="caracteristiques">
      <div className="max-w-6xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <span className="text-amber-600 font-bold uppercase text-xs tracking-wider bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
            Finitions & Précision Horlogère
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-slate-950 mt-2">
            L'Excellence de la montre OMEGA
          </h2>
          <p className="text-sm text-slate-600 mt-2">
            Un design emblématique conçu pour allier robustesse, prestige et élégance au quotidien.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-10">
          {PRODUCT_SPECS.map((spec, index) => (
            <div
              key={index}
              className="p-5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-amber-300 hover:bg-amber-50/20 transition-all flex items-start gap-4 shadow-2xs"
            >
              <div className="p-3 bg-white rounded-xl shadow-xs border border-slate-200 shrink-0">
                {getIcon(spec.icon)}
              </div>
              <div className="flex flex-col">
                <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                  {spec.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                  {spec.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

