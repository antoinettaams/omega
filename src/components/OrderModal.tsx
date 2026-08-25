import React, { useState, useEffect } from 'react';
import { WatchColor, OrderFormData } from '../types';
import { COLOR_VARIANTS, QUANTITY_OFFERS, BENIN_CITIES } from '../data/productData';
import {
  X,
  Truck,
  ShieldCheck,
  PhoneCall,
  MapPin,
  User,
  Send,
  Sparkles,
  Check
} from 'lucide-react';

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedColor: WatchColor;
  onSelectColor: (color: WatchColor) => void;
  onSubmitSuccess: (order: OrderFormData & { orderNumber: string; totalPrice: number; unitPrice: number }) => void;
}

// ⚠️ REMPLACE PAR TON PROPRE ID FORMSPREE
const FORMSPREE_ENDPOINT = "https://formspree.io/f/xbgrvlqv";

export const OrderModal: React.FC<OrderModalProps> = ({
  isOpen,
  onClose,
  selectedColor,
  onSelectColor,
  onSubmitSuccess,
}) => {
  const [quantity, setQuantity] = useState<number>(1);
  const [fullName, setFullName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [selectedCityOption, setSelectedCityOption] = useState<string>('Cotonou');
  const [customCity, setCustomCity] = useState<string>('');
  const [address, setAddress] = useState<string>('');
  const [deliveryNotes, setDeliveryNotes] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'momo'>('cash');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');

  const selectedOffer = QUANTITY_OFFERS.find((o) => o.quantity === quantity) || QUANTITY_OFFERS[0];
  const totalPrice = selectedOffer.totalPrice;
  const currentVariant = COLOR_VARIANTS[selectedColor] || COLOR_VARIANTS.bleu;

  const actualCity = selectedCityOption === 'Autre ville du Bénin' ? customCity.trim() : selectedCityOption;

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!fullName.trim()) {
      setErrorMsg('Veuillez renseigner votre nom et prénom.');
      return;
    }
    if (!phone.trim() || phone.replace(/\s+/g, '').length < 8) {
      setErrorMsg('Veuillez renseigner un numéro de téléphone Bénin valide (au moins 8 chiffres).');
      return;
    }
    if (!actualCity) {
      setErrorMsg('Veuillez préciser votre ville ou commune au Bénin.');
      return;
    }
    if (!address.trim()) {
      setErrorMsg('Veuillez indiquer votre quartier ou repère précis de livraison.');
      return;
    }

    setIsSubmitting(true);
    const orderNumber = `BEN-${Math.floor(100000 + Math.random() * 900000)}`;
    const fullNotes = deliveryNotes 
      ? `${deliveryNotes} (Paiement: ${paymentMethod === 'momo' ? 'Mobile Money MTN/Moov' : 'Espèces'})` 
      : `(Paiement: ${paymentMethod === 'momo' ? 'Mobile Money MTN/Moov' : 'Espèces'})`;

    try {
      // Envoi de l'email via Formspree
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          "N° Commande": orderNumber,
          "Nom & Prénom": fullName,
          "Téléphone": `+229 ${phone}`,
          "Ville": actualCity,
          "Quartier / Repère": address,
          "Couleur": currentVariant.name,
          "Quantité / Pack": selectedOffer.title,
          "Prix Total": `${totalPrice.toLocaleString()} FCFA`,
          "Précisions / Mode de paiement": fullNotes,
        })
      });

      if (!response.ok) {
        throw new Error("Erreur lors de l'envoi du formulaire.");
      }

      setIsSubmitting(false);
      onClose();
      onSubmitSuccess({
        fullName,
        countryCode: '+229',
        phone,
        city: actualCity,
        address,
        selectedColor,
        quantity,
        deliveryNotes: fullNotes,
        orderNumber,
        totalPrice,
        unitPrice: selectedOffer.unitPrice,
      });

    } catch (err) {
      console.error(err);
      setIsSubmitting(false);
      setErrorMsg("Impossible d'envoyer la commande pour le moment. Réessayez ou contactez le support.");
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-sm overflow-y-auto animate-in fade-in duration-200"
      id="payment-modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="bg-slate-950 border border-slate-800 w-full max-w-xl rounded-2xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col relative animate-in zoom-in-95 duration-200"
        id="payment-order-modal"
      >
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 px-5 py-4 border-b border-slate-800 flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-base sm:text-lg text-white leading-tight">
                Finaliser Votre Commande
              </h3>
              <p className="text-[11px] text-emerald-400 font-medium flex items-center gap-1">
                <Truck className="w-3 h-3" /> Livraison Gratuite Bénin 🇧🇯 • Paiement à la réception
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            id="btn-close-payment-modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Modal Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 text-slate-100">
          <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* Display error message if any */}
            {errorMsg && (
              <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-xs font-medium">
                {errorMsg}
              </div>
            )}

            {/* Step 1: Color Selection */}
            <div>
              <label className="text-xs sm:text-sm font-bold text-slate-200 flex items-center justify-between mb-2">
                <span>1. Couleur de votre montre :</span>
                <span className="text-amber-400 font-semibold">{currentVariant.name}</span>
              </label>
              <div className="grid grid-cols-4 gap-2">
                {Object.values(COLOR_VARIANTS).map((variant) => {
                  const isSelected = selectedColor === variant.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => onSelectColor(variant.id)}
                      className={`relative flex flex-col items-center p-2 rounded-xl border transition-all text-center cursor-pointer ${
                        isSelected
                          ? 'border-amber-500 bg-amber-500/15 ring-2 ring-amber-500/30 shadow-md'
                          : 'border-slate-800 bg-slate-900/80 hover:border-slate-700'
                      }`}
                    >
                      <div className="w-12 h-14 rounded-lg overflow-hidden bg-black mb-1 border border-slate-700/80 relative">
                        {variant.video ? (
                          <video
                            src={variant.video}
                            autoPlay
                            loop
                            muted
                            playsInline
                            className="w-full h-full object-cover pointer-events-none"
                          />
                        ) : (
                          <div className="w-full h-full bg-slate-900" />
                        )}
                      </div>
                      <span className="text-[11px] sm:text-xs font-bold text-white truncate w-full">
                        {variant.name}
                      </span>
                      {isSelected && (
                        <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-amber-500 rounded-full text-slate-950 flex items-center justify-center shadow-xs">
                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Quantity Offer */}
            <div>
              <label className="text-xs sm:text-sm font-bold text-slate-200 flex items-center justify-between mb-2">
                <span>2. Choisissez votre pack :</span>
                <span className="text-[11px] text-amber-400 font-medium">Boîtier noir inclus avec chaque montre</span>
              </label>
              <div className="grid grid-cols-3 gap-2">
                {QUANTITY_OFFERS.map((offer) => {
                  const isSelected = quantity === offer.quantity;
                  return (
                    <button
                      key={offer.quantity}
                      type="button"
                      onClick={() => setQuantity(offer.quantity)}
                      className={`relative p-2.5 rounded-xl border flex flex-col items-center justify-center transition-all cursor-pointer ${
                        isSelected
                          ? 'border-amber-500 bg-amber-500/15 ring-2 ring-amber-500/40 shadow-sm'
                          : 'border-slate-800 bg-slate-900 hover:border-slate-700'
                      }`}
                    >
                      {offer.badge && (
                        <span className="absolute -top-2 bg-gradient-to-r from-red-600 to-amber-600 text-white text-[9px] font-black uppercase px-1.5 py-0.2 rounded-full tracking-wider">
                          {offer.badge}
                        </span>
                      )}
                      <span className="font-bold text-xs sm:text-sm text-white">
                        {offer.title}
                      </span>
                      <span className="text-amber-400 font-mono font-extrabold text-xs sm:text-sm mt-0.5">
                        {offer.totalPrice.toLocaleString()} F
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Delivery Info Benin */}
            <div className="space-y-3 pt-2 border-t border-slate-800/80">
              <label className="text-xs sm:text-sm font-bold text-slate-200 flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-amber-400" />
                <span>3. Vos coordonnées de livraison (Bénin 🇧🇯) :</span>
              </label>

              {/* Full name */}
              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-slate-300 flex items-center gap-1">
                  <User className="w-3 h-3 text-amber-400" />
                  Nom et Prénom <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Dossou Eric"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-hidden focus:border-amber-500 transition-all"
                  id="modal-input-fullname"
                />
              </div>

              {/* Phone */}
              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-slate-300 flex items-center gap-1">
                  <PhoneCall className="w-3 h-3 text-amber-400" />
                  Téléphone / WhatsApp <span className="text-red-400">*</span>
                </label>
                <div className="flex items-center gap-2">
                  <div className="bg-slate-900 border border-slate-700 rounded-xl px-3 py-2.5 text-xs text-amber-300 font-bold flex items-center gap-1 shrink-0 select-none">
                    <span>🇧🇯</span>
                    <span>+229</span>
                  </div>
                  <input
                    type="tel"
                    required
                    placeholder="Ex: 97 00 00 00 / 61 00 00 00"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-hidden focus:border-amber-500 transition-all"
                    id="modal-input-phone"
                  />
                </div>
              </div>

              {/* City + Address */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-slate-300">
                    Ville au Bénin <span className="text-red-400">*</span>
                  </label>
                  <select
                    value={selectedCityOption}
                    onChange={(e) => setSelectedCityOption(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2.5 text-xs sm:text-sm text-white focus:outline-hidden focus:border-amber-500 cursor-pointer"
                    id="modal-select-city"
                  >
                    {BENIN_CITIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  {selectedCityOption === 'Autre ville du Bénin' && (
                    <input
                      type="text"
                      required
                      placeholder="Précisez votre ville"
                      value={customCity}
                      onChange={(e) => setCustomCity(e.target.value)}
                      className="w-full mt-1.5 bg-slate-900 border border-amber-500/80 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-hidden"
                      id="modal-input-custom-city"
                    />
                  )}
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-slate-300">
                    Quartier / Repère précis <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Akpakpa, Zogbadjè..."
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-hidden focus:border-amber-500 transition-all"
                    id="modal-input-address"
                  />
                </div>
              </div>

              {/* Delivery Notes */}
              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-slate-400">
                  Précisions de livraison (Optionnel)
                </label>
                <input
                  type="text"
                  placeholder="Ex: Joindre sur WhatsApp, livrer après 14h..."
                  value={deliveryNotes}
                  onChange={(e) => setDeliveryNotes(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-600 focus:outline-hidden focus:border-amber-500 transition-all"
                  id="modal-input-notes"
                />
              </div>
            </div>

            {/* Order Total summary */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 space-y-2 text-xs">
              <div className="flex justify-between items-center text-slate-300">
                <span>Montre OMEGA ({currentVariant.name}) x {quantity} :</span>
                <span className="font-mono font-bold text-white">{totalPrice.toLocaleString()} FCFA</span>
              </div>
              <div className="flex justify-between items-center text-emerald-400">
                <span className="flex items-center gap-1">
                  <Truck className="w-3.5 h-3.5" /> Livraison Bénin (Cotonou, Calavi, etc.) :
                </span>
                <span className="font-bold uppercase tracking-wider">GRATUITE (0 F)</span>
              </div>
              <div className="flex justify-between items-center text-amber-300">
                <span>📦 Coffret de protection :</span>
                <span className="font-bold uppercase">INCLUS (0 F)</span>
              </div>
              <div className="pt-2 border-t border-slate-800 flex justify-between items-baseline">
                <span className="text-xs font-bold text-white">TOTAL NET À PAYER À LA LIVRAISON :</span>
                <span className="text-xl font-black font-mono text-amber-400">
                  {totalPrice.toLocaleString()} FCFA
                </span>
              </div>
            </div>

            {/* Submit button */}
            <div className="space-y-2.5 pt-1">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black py-3.5 px-4 rounded-xl text-sm sm:text-base shadow-lg shadow-amber-500/20 transition-all transform active:scale-98 flex items-center justify-center gap-2 cursor-pointer"
                id="btn-modal-submit-order"
              >
                {isSubmitting ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                    <span>Envoi de la commande en cours...</span>
                  </div>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>VALIDER MA COMMANDE</span>
                  </>
                )}
              </button>
            </div>

            {/* Reassurance footer */}
            <div className="flex items-center justify-center gap-3 text-[11px] text-slate-400 pt-1">
              <span className="flex items-center gap-1 text-emerald-400">
                <ShieldCheck className="w-3.5 h-3.5" /> Paiement à réception
              </span>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};