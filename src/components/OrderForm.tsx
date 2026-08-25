import React, { useState } from 'react';
import { WatchColor, OrderFormData } from '../types';
import { COLOR_VARIANTS, QUANTITY_OFFERS, BENIN_CITIES } from '../data/productData';
import { CheckCircle2, Truck, ShieldCheck, PhoneCall, MapPin, User, Send, MessageCircle, Clock, Sparkles, Check } from 'lucide-react';

interface OrderFormProps {
  selectedColor: WatchColor;
  onSelectColor: (color: WatchColor) => void;
  onSubmitSuccess: (order: OrderFormData & { orderNumber: string; totalPrice: number; unitPrice: number }) => void;
}

export const OrderForm: React.FC<OrderFormProps> = ({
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
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');

  const selectedOffer = QUANTITY_OFFERS.find((o) => o.quantity === quantity) || QUANTITY_OFFERS[0];
  const totalPrice = selectedOffer.totalPrice;
  const currentVariant = COLOR_VARIANTS[selectedColor] || COLOR_VARIANTS.bleu;

  const actualCity = selectedCityOption === 'Autre ville du Bénin' ? customCity.trim() : selectedCityOption;

  const handleSubmit = (e: React.FormEvent) => {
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

    setTimeout(() => {
      const orderNumber = `BEN-${Math.floor(100000 + Math.random() * 900000)}`;
      onSubmitSuccess({
        fullName,
        countryCode: '+229',
        phone,
        city: actualCity,
        address,
        selectedColor,
        quantity,
        deliveryNotes,
        orderNumber,
        totalPrice,
        unitPrice: selectedOffer.unitPrice,
      });
      setIsSubmitting(false);
    }, 600);
  };

  const handleWhatsAppOrder = () => {
    const text = encodeURIComponent(
      `Bonjour ! Je souhaite commander la Montre OMEGA Speedmaster au Bénin (Offre TikTok 30.000 F).\n` +
      `• Couleur : ${currentVariant.name}\n` +
      `• Quantité : ${quantity} montre(s)\n` +
      `• Total : ${totalPrice.toLocaleString()} FCFA (Livraison Gratuite & Paiement Réception)\n` +
      `• Nom : ${fullName || '[À préciser]'}\n` +
      `• Téléphone : +229 ${phone || '[À préciser]'}\n` +
      `• Ville : ${actualCity || '[À préciser]'}\n` +
      `• Quartier / Adresse : ${address || '[À préciser]'}`
    );
    window.open(`https://wa.me/22901000000?text=${text}`, '_blank');
  };

  return (
    <section className="py-10 sm:py-16 bg-slate-900 text-white relative" id="commander">
      <div className="max-w-4xl mx-auto px-4">
        {/* Form Container */}
        <div className="bg-slate-950 border-2 border-amber-500/80 rounded-3xl p-5 sm:p-8 md:p-10 shadow-2xl relative overflow-hidden">
          
          {/* Header Banner Inside Form */}
          <div className="text-center pb-6 border-b border-slate-800">
            <div className="inline-flex items-center gap-1.5 bg-amber-500/10 border border-amber-500/30 text-amber-400 font-bold text-xs uppercase tracking-wider px-3.5 py-1 rounded-full mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              Livraison Express Partout au Bénin 🇧🇯
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-white">
              Commandez Votre Montre OMEGA
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-lg mx-auto">
              Remplissez simplement vos coordonnées. <strong className="text-amber-400">Paiement à la livraison</strong> (Espèces ou Mobile Money) après vérification du colis avec le livreur.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-6" id="order-form-root">
            {/* Step 1: Choose Color */}
            <div className="flex flex-col gap-2.5">
              <label className="text-sm font-bold text-slate-200 flex items-center justify-between">
                <span>1. Choisissez la couleur :</span>
                <span className="text-amber-400 font-semibold">{currentVariant.name}</span>
              </label>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {(Object.keys(COLOR_VARIANTS) as WatchColor[]).map((colorKey) => {
                  const variant = COLOR_VARIANTS[colorKey];
                  const isSelected = selectedColor === colorKey;

                  return (
                    <button
                      key={colorKey}
                      type="button"
                      onClick={() => onSelectColor(colorKey)}
                      className={`flex items-center gap-2.5 p-3 rounded-xl border-2 text-left transition-all cursor-pointer ${
                        isSelected
                          ? 'border-amber-500 bg-amber-500/10 shadow-sm'
                          : 'border-slate-800 bg-slate-900/90 hover:border-slate-700'
                      }`}
                      id={`form-color-opt-${colorKey}`}
                    >
                      <span
                        className="w-4 h-4 rounded-full shrink-0 border border-white/60"
                        style={{ backgroundColor: variant.colorCode }}
                      />
                      <span className={`text-xs font-bold ${isSelected ? 'text-amber-400' : 'text-slate-300'}`}>
                        {variant.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Choose Quantity Offer */}
            <div className="flex flex-col gap-2.5">
              <label className="text-sm font-bold text-slate-200">
                2. Choisissez votre quantité :
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {QUANTITY_OFFERS.map((offer) => {
                  const isSelected = quantity === offer.quantity;

                  return (
                    <button
                      key={offer.quantity}
                      type="button"
                      onClick={() => setQuantity(offer.quantity)}
                      className={`relative p-3.5 rounded-xl border-2 text-left transition-all cursor-pointer flex flex-col justify-between ${
                        isSelected
                          ? 'border-amber-500 bg-amber-500/15 shadow-sm'
                          : 'border-slate-800 bg-slate-900/90 hover:border-slate-700'
                      }`}
                      id={`qty-opt-${offer.quantity}`}
                    >
                      {offer.badge && (
                        <span className="absolute -top-2.5 right-3 bg-red-600 text-white text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider shadow-xs">
                          {offer.badge}
                        </span>
                      )}
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-sm text-slate-100">{offer.title}</span>
                          <span className={`w-4 h-4 rounded-full border flex items-center justify-center ${isSelected ? 'border-amber-500 bg-amber-500' : 'border-slate-600'}`}>
                            {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-slate-950" />}
                          </span>
                        </div>
                        <p className="text-[11px] text-amber-300 font-medium mt-1">
                          {offer.savingsText}
                        </p>
                      </div>
                      <div className="mt-3 pt-2 border-t border-slate-800/80 flex items-baseline justify-between">
                        <span className="text-xs text-slate-400">Total :</span>
                        <span className="text-base font-extrabold font-mono text-amber-400">
                          {offer.totalPrice.toLocaleString()} F
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Delivery Information */}
            <div className="flex flex-col gap-4 pt-2 border-t border-slate-800">
              <div className="flex items-center justify-between">
                <label className="text-sm font-bold text-slate-200">
                  3. Vos coordonnées de livraison (Bénin 🇧🇯) :
                </label>
                <span className="text-[11px] text-emerald-400 font-semibold flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" /> Livraison Gratuite
                </span>
              </div>

              {/* Full Name */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-amber-400" />
                  Nom complet & Prénom <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Dossou Eric"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-hidden focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all"
                  id="input-fullname"
                />
              </div>

              {/* Phone with Benin Flag / Prefix */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                  <PhoneCall className="w-3.5 h-3.5 text-amber-400" />
                  Numéro de téléphone / WhatsApp (Bénin) <span className="text-red-400">*</span>
                </label>
                <div className="flex items-center gap-2">
                  <div className="bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-3 text-xs sm:text-sm text-amber-300 font-bold flex items-center gap-1.5 shrink-0 select-none">
                    <span>🇧🇯</span>
                    <span>+229</span>
                  </div>
                  <input
                    type="tel"
                    required
                    placeholder="Ex: 97 00 00 00 / 61 00 00 00"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-hidden focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all"
                    id="input-phone"
                  />
                </div>
              </div>

              {/* City and Address */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-amber-400" />
                    Ville ou Commune du Bénin <span className="text-red-400">*</span>
                  </label>
                  <select
                    value={selectedCityOption}
                    onChange={(e) => setSelectedCityOption(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-hidden focus:border-amber-500 cursor-pointer"
                    id="select-city"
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
                      placeholder="Précisez votre ville au Bénin"
                      value={customCity}
                      onChange={(e) => setCustomCity(e.target.value)}
                      className="w-full mt-2 bg-slate-900 border border-amber-500/80 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-hidden"
                      id="input-custom-city"
                    />
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-amber-400" />
                    Quartier / Repère de livraison <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Akpakpa, Menontin, Cadjehoun, Zogbadjè..."
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-hidden focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all"
                    id="input-address"
                  />
                </div>
              </div>

              {/* Optional Notes */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-slate-400">
                  Précisions pour le livreur (Optionnel)
                </label>
                <input
                  type="text"
                  placeholder="Ex: Joindre sur WhatsApp, livraison après 14h..."
                  value={deliveryNotes}
                  onChange={(e) => setDeliveryNotes(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-hidden focus:border-amber-500 transition-all"
                  id="input-notes"
                />
              </div>
            </div>

            {/* Live Order Recap */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 flex flex-col gap-2 text-xs">
              <div className="flex justify-between items-center text-slate-300">
                <span>Article : Montre OMEGA Speedmaster ({currentVariant.name})</span>
                <span className="font-mono">{quantity} × {selectedOffer.unitPrice.toLocaleString()} F</span>
              </div>
              <div className="flex justify-between items-center text-emerald-400 font-medium">
                <span className="flex items-center gap-1">
                  <Truck className="w-3.5 h-3.5" /> Livraison Bénin (Cotonou, Calavi, etc.) :
                </span>
                <span className="font-bold uppercase tracking-wider">GRATUITE (0 F)</span>
              </div>
              <div className="flex justify-between items-center text-amber-300 font-medium">
                <span>📦 Boîtier de protection noir :</span>
                <span className="font-bold uppercase">INCLUS (0 F)</span>
              </div>
              <div className="pt-2 border-t border-slate-700/80 flex justify-between items-baseline">
                <span className="text-sm font-bold text-white">TOTAL NET À PAYER À LA LIVRAISON :</span>
                <span className="text-xl sm:text-2xl font-black font-mono text-amber-400">
                  {totalPrice.toLocaleString()} FCFA
                </span>
              </div>
            </div>

            {/* Error Message */}
            {errorMsg && (
              <div className="bg-red-950/80 border border-red-500/80 text-red-200 text-xs px-4 py-3 rounded-xl">
                ⚠️ {errorMsg}
              </div>
            )}

            {/* Big Action Submit Button */}
            <div className="flex flex-col gap-3">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-black py-4 px-6 rounded-2xl text-base sm:text-lg shadow-xl hover:shadow-2xl transition-all transform active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer"
                id="btn-submit-order"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <Clock className="w-5 h-5 animate-spin" />
                    Enregistrement de votre commande...
                  </span>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    <span>VALIDER MA COMMANDE</span>
                  </>
                )}
              </button>

              {/* WhatsApp direct secondary button */}
              <button
                type="button"
                onClick={handleWhatsAppOrder}
                className="w-full bg-emerald-700 hover:bg-emerald-600 text-white font-bold py-3 px-4 rounded-xl text-xs sm:text-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
                id="btn-whatsapp-order"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Commander directement par WhatsApp Bénin</span>
              </button>
            </div>

            {/* Trust footer under form */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-4 border-t border-slate-800/80 text-center text-[11px] text-slate-400">
              <div className="flex items-center justify-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                <span>Paiement à la réception</span>
              </div>
              <div className="flex items-center justify-center gap-1.5">
                <Truck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Livraison Bénin 24/48h</span>
              </div>
              <div className="flex items-center justify-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
                <span>Contrôle du colis avant paiement</span>
              </div>
            </div>

          </form>
        </div>
      </div>
    </section>
  );
};

