import React from 'react';
import { Package, ShieldCheck, CheckCircle2, Clock, Truck, Award } from 'lucide-react';
import { boxSetImg } from '../data/productData';

export const UnboxingDeliverySection: React.FC = () => {
  return (
    <section className="py-10 sm:py-14 bg-white border-b border-slate-200" id="coffret-et-livraison">
      <div className="max-w-6xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-amber-600 font-bold uppercase text-xs tracking-wider bg-amber-50 px-3 py-1 rounded-full border border-amber-200 inline-flex items-center gap-1">
            <Package className="w-3.5 h-3.5" /> Prêt à Porter & à Offrir
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-slate-950 mt-2">
            Que contient votre colis OMEGA ?
          </h2>
          <p className="text-sm text-slate-600 mt-2">
            Chaque commande est soigneusement préparée et emballée pour vous garantir une protection maximale.
          </p>
        </div>

        {/* 2 Column Layout: Box presentation & Delivery steps */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Box details */}
          <div className="lg:col-span-6 bg-slate-950 rounded-2xl p-6 sm:p-8 text-white relative overflow-hidden shadow-xl border border-slate-800">
            <div className="relative z-10 flex flex-col gap-5">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-amber-500/20 border border-amber-500/30 rounded-xl text-amber-400">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-xl text-white">
                    Coffret & Coussinet Inclus
                  </h3>
                  <p className="text-xs text-amber-400 font-medium">Offert gratuitement avec chaque montre</p>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-slate-300">
                    <strong className="text-white">La montre OMEGA</strong> dans la couleur de votre choix (Bleu, Noir, Vert ou Rouge).
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-slate-300">
                    <strong className="text-white">Le coussinet noir</strong> de protection pour préserver la forme du bracelet en cuir.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-slate-300">
                    <strong className="text-white">Le boîtier rigide noir</strong> de transport et de conservation.
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Right: How Delivery in Benin Works */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            <h3 className="font-serif font-bold text-xl text-slate-950">
              Comment se déroule votre livraison au Bénin ?
            </h3>

            <div className="space-y-3.5">
              {/* Step 1 */}
              <div className="flex gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="w-8 h-8 rounded-full bg-amber-500 text-slate-950 font-bold flex items-center justify-center shrink-0 text-sm shadow-xs">
                  1
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Remplissage de votre commande</h4>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Choisissez votre couleur, entrez votre nom, numéro de téléphone et ville de livraison.
                  </p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="flex gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="w-8 h-8 rounded-full bg-slate-900 text-amber-400 font-bold flex items-center justify-center shrink-0 text-sm shadow-xs">
                  2
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Appel de confirmation rapide</h4>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Notre équipe vous appelle pour valider l'adresse exacte et convenir du créneau de livraison.
                  </p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="flex gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="w-8 h-8 rounded-full bg-slate-900 text-amber-400 font-bold flex items-center justify-center shrink-0 text-sm shadow-xs">
                  3
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Livraison Gratuite & Paiement</h4>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Livraison en 24h à Cotonou/Calavi et 24-48h partout au Bénin. Vous payez en espèces ou MoMo à la remise.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
