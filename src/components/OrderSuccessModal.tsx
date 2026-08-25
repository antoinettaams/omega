import React from 'react';
import { OrderFormData } from '../types';
import { COLOR_VARIANTS } from '../data/productData';
import { CheckCircle2, Truck, Phone, MessageCircle, X, ShieldCheck, Gift } from 'lucide-react';

interface OrderSuccessModalProps {
  order: (OrderFormData & { orderNumber: string; totalPrice: number; unitPrice: number }) | null;
  onClose: () => void;
}

export const OrderSuccessModal: React.FC<OrderSuccessModalProps> = ({
  order,
  onClose,
}) => {
  if (!order) return null;

  const variant = COLOR_VARIANTS[order.selectedColor] || COLOR_VARIANTS.bleu;

  const whatsappMessage = encodeURIComponent(
    `Bonjour ! Je viens de passer la commande N° ${order.orderNumber} pour la Montre OMEGA (${variant.name}) à ${order.totalPrice.toLocaleString()} FCFA. Livraison à ${order.city} (${order.address}). Merci de confirmer mon expédition.`
  );

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto animate-in fade-in">
      <div className="bg-slate-900 border border-amber-500/80 rounded-2xl sm:rounded-3xl max-w-lg w-full p-4 sm:p-6 md:p-8 text-white shadow-2xl relative my-auto max-h-[90vh] overflow-y-auto flex flex-col">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 sm:top-4 sm:right-4 text-slate-400 hover:text-white p-2 rounded-full hover:bg-slate-800 transition-colors cursor-pointer z-10"
          id="btn-close-success-modal"
          aria-label="Fermer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Success Icon */}
        <div className="flex flex-col items-center text-center pt-2 sm:pt-0">
          <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mb-2 sm:mb-3">
            <CheckCircle2 className="w-8 h-8 sm:w-10 sm:h-10 stroke-[2.5]" />
          </div>

          <span className="text-amber-400 font-mono text-[10px] sm:text-xs uppercase tracking-widest font-bold">
            Commande Réf : {order.orderNumber}
          </span>
          <h2 className="font-serif text-lg sm:text-2xl font-bold text-white mt-1 leading-snug">
            Félicitations, votre commande est enregistrée !
          </h2>
          <p className="text-[11px] sm:text-xs text-slate-300 mt-1 max-w-sm">
            Notre service de livraison au Bénin va vous contacter par appel ou WhatsApp pour planifier la livraison.
          </p>
        </div>

        {/* Order Details Card */}
        <div className="bg-slate-950/80 border border-slate-800 rounded-xl sm:rounded-2xl p-3.5 sm:p-4 my-4 sm:my-5 flex flex-col gap-2.5 sm:gap-3 text-xs">
          <div className="flex items-center gap-3 pb-3 border-b border-slate-800">
            <img
              src={variant.image}
              alt={variant.name}
              className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg bg-slate-800 object-contain p-1 shrink-0"
              referrerPolicy="no-referrer"
            />
            <div className="flex-1 min-w-0">
              <h4 className="font-bold text-xs sm:text-sm text-slate-100 truncate">Montre OMEGA Speedmaster</h4>
              <p className="text-amber-400 font-semibold text-[11px] sm:text-xs">Couleur : {variant.name}</p>
              <p className="text-slate-400 text-[11px] sm:text-xs">Quantité : {order.quantity} montre(s)</p>
            </div>
          </div>

          <div className="space-y-1.5 text-slate-300 text-[11px] sm:text-xs">
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Destinataire :</span>
              <span className="font-bold text-white text-right truncate ml-2">{order.fullName}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Téléphone :</span>
              <span className="font-bold text-white text-right ml-2">{order.countryCode} {order.phone}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Ville & Adresse :</span>
              <span className="font-bold text-white text-right truncate ml-2">{order.city} - {order.address}</span>
            </div>
            <div className="flex justify-between items-center text-emerald-400">
              <span className="flex items-center gap-1">
                <Truck className="w-3.5 h-3.5 shrink-0" /> Livraison Bénin :
              </span>
              <span className="font-bold uppercase">GRATUITE (0 F)</span>
            </div>
            <div className="flex justify-between items-center text-amber-300">
              <span className="flex items-center gap-1">
                <Gift className="w-3.5 h-3.5 shrink-0" /> Boîtier de protection :
              </span>
              <span className="font-bold uppercase">INCLUS</span>
            </div>
          </div>

          <div className="pt-2.5 sm:pt-3 border-t border-slate-800 flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1">
            <span className="text-[10px] sm:text-xs font-bold text-slate-300">MONTANT À PAYER À LA RÉCEPTION :</span>
            <span className="text-lg sm:text-xl font-black font-mono text-amber-400">
              {order.totalPrice.toLocaleString()} FCFA
            </span>
          </div>
        </div>

        {/* Reassurance text */}
        <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-2.5 sm:p-3 text-[11px] sm:text-xs text-amber-300 flex items-start sm:items-center gap-2">
          <ShieldCheck className="w-4 h-4 shrink-0 text-amber-400 mt-0.5 sm:mt-0" />
          <span className="leading-tight sm:leading-normal">
            Rappel : Aucun prépaiement. Vous inspectez votre montre avec le livreur avant de régler en espèces ou Mobile Money.
          </span>
        </div>
      </div>
    </div>
  );
};