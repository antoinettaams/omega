import { WatchVariant, ReviewItem, FAQItem } from '../types';

import blueWatchImg from '../assets/images/omega_blue_black_hand_1787523439311.jpg';
import blackWatchImg from '../assets/images/omega_black_black_hand_1787523477754.jpg';
import greenWatchImg from '../assets/images/omega_green_black_hand_1787523451375.jpg';
import redWatchImg from '../assets/images/omega_red_black_hand_1787523463569.jpg';
import boxSetImg from '../assets/images/simple_black_box_1787519574403.jpg';

import blueWatchVideo from '../assets/videos/bleu.mp4';
import blackWatchVideo from '../assets/videos/noir.mp4';
import greenWatchVideo from '../assets/videos/vert.mp4';
import redWatchVideo from '../assets/videos/rouge.mp4';

export { boxSetImg };

export const PRODUCT_INFO = {
  name: "Montre OMEGA",
  promoPrice: 25000,
  regularPrice: 45500,
  currency: "FCFA",
  discountPercent: 45, // Changé de 34 à 45 pour refléter la réduction
  savingsAmount: 20500, // Changé de 15500 à 20500
  rating: 4.9,
  totalReviews: 247,
  freeShipping: true,
  stockLeft: 9,
  boxIncluded: "Coffret de protection inclus",
};

export const COLOR_VARIANTS: Record<string, WatchVariant> = {
  bleu: {
    id: 'bleu',
    name: 'Bleu',
    labelFr: 'Bleu Nuit & Cuir Dégradé',
    colorCode: '#1e3a8a',
    accentClass: 'from-blue-600 to-indigo-900',
    badgeBg: 'bg-blue-600',
    image: blueWatchImg,
    video: blueWatchVideo,
    tagline: 'Le modèle iconique au cadran bleu soleillé profond avec bracelet en cuir assorti.',
    stock: 4,
  },
  noir: {
    id: 'noir',
    name: 'Noir',
    labelFr: 'Noir Élégant & Cuir Noir',
    colorCode: '#0f172a',
    accentClass: 'from-slate-800 to-black',
    badgeBg: 'bg-slate-900',
    image: blackWatchImg,
    video: blackWatchVideo,
    tagline: 'Le grand classique intemporel, sobre et charismatique pour toutes vos tenues.',
    stock: 5,
  },
  rouge: {
    id: 'rouge',
    name: 'Rouge Bordeaux',
    labelFr: 'Bordeaux Impérial & Cuir Rouge',
    colorCode: '#881337',
    accentClass: 'from-rose-800 to-red-950',
    badgeBg: 'bg-rose-800',
    image: redWatchImg,
    video: redWatchVideo,
    tagline: 'Une touche d’audace et de distinction avec son cadran rouge rubis bordeaux.',
    stock: 3,
  },
  vert: {
    id: 'vert',
    name: 'Vert Émeraude',
    labelFr: 'Vert Forêt & Cuir Vert Noble',
    colorCode: '#064e3b',
    accentClass: 'from-emerald-800 to-teal-950',
    badgeBg: 'bg-emerald-800',
    image: greenWatchImg,
    video: greenWatchVideo,
    tagline: 'Le raffinement contemporain au reflet émeraude éclatant sous la lumière.',
    stock: 3,
  },
};

export const QUANTITY_OFFERS = [
  {
    quantity: 1,
    title: '1 Montre OMEGA',
    unitPrice: 25000, // Changé de 30000 à 25000
    totalPrice: 25000,
    savingsText: 'Économisez 20.500 F', // Changé de 15.500 à 20.500
    badge: 'PROMO 🇧🇯', // Changé de 'Offre TikTok' à 'PROMO 🇧🇯'
    popular: false,
  },
  {
    quantity: 2,
    title: 'Pack Duo (2 Montres)',
    unitPrice: 22500, // Changé de 27500 à 22500
    totalPrice: 45000, // Changé de 55000 à 45000
    savingsText: 'Économisez 46.000 F (Pack le plus populaire)', // Changé de 36.000 à 46.000
    badge: 'MEILLEURE VENTE 🔥',
    popular: true,
  },
  {
    quantity: 3,
    title: 'Pack VIP (3 Montres)',
    unitPrice: 21000, // Changé de 25000 à 21000
    totalPrice: 63000, // Changé de 75000 à 63000
    savingsText: 'Économisez 73.500 F (Idéal cadeaux)', // Changé de 61.500 à 73.500
    badge: 'SUPER ÉCONOMIE 🎁',
    popular: false,
  },
];

export const PRODUCT_SPECS = [
  {
    title: "Mouvement Haute Précision",
    description: "Mécanisme chronographe avec aiguilles luminescentes et cadrans auxiliaires fonctionnels.",
    icon: "Clock",
  },
  {
    title: "Acier Inoxydable 316L",
    description: "Boîtier poli miroir et brossé résistant aux chocs, aux rayures et à l'usure quotidienne.",
    icon: "ShieldCheck",
  },
  {
    title: "Bracelet Cuir Véritable",
    description: "Cuir souple surpiqué ultra-confortable, réglable et agréable au poignet.",
    icon: "Sparkles",
  },
  {
    title: "Verre Minéral Renforcé",
    description: "Traitement anti-reflet et protection contre les frottements et micro-rayures.",
    icon: "Eye",
  },
  {
    title: "Étanchéité Quotidienne",
    description: "Résiste aux éclaboussures, à la pluie et aux lavages de mains.",
    icon: "Droplets",
  },
  {
    title: "Coffret de Protection Inclus",
    description: "Livrée avec un coffret et son coussinet protecteur pour ranger votre montre.",
    icon: "Gift",
  },
];

export const BENIN_CITIES = [
  "Cotonou",
  "Abomey-Calavi (Calavi)",
  "Porto-Novo",
  "Parakou",
  "Bohicon",
  "Abomey",
  "Ouidah",
  "Natitingou",
  "Djougou",
  "Lokossa",
  "Kandi",
  "Allada",
  "Pobè",
  "Sèmè-Kpodji",
  "Comè",
  "Autre ville du Bénin",
];

export const REVIEWS_LIST: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Aimé Dossou',
    city: 'Cotonou (Akpakpa)',
    country: 'Bénin',
    rating: 5,
    date: 'Il y a 2 jours',
    title: 'Superbe montre et livraison rapide à Cotonou !',
    comment: 'J’ai reçu ma montre bleue le lendemain de ma commande à Akpakpa. Le livreur m’a laissé ouvrir et vérifier la montre et le coffret avant que je ne paie. Très satisfait !',
    colorPurchased: 'Bleu',
    verified: true,
    avatarBg: 'bg-blue-600',
  },
  {
    id: 'rev-2',
    author: 'Rodrigue Hounkpè',
    city: 'Abomey-Calavi',
    country: 'Bénin',
    rating: 5,
    date: 'Il y a 3 jours',
    title: 'Très classe au poignet',
    comment: 'Livraison impeccable à Calavi Zogbadjè. Le modèle noir est très élégant avec son bracelet en cuir. Rien à dire sur la qualité.',
    colorPurchased: 'Noir',
    verified: true,
    avatarBg: 'bg-emerald-600',
  },
  {
    id: 'rev-3',
    author: 'Pascal Agbodjan',
    city: 'Porto-Novo',
    country: 'Bénin',
    rating: 5,
    date: 'Il y a 4 jours',
    title: 'Le vert émeraude est magnifique',
    comment: 'Commandé depuis TikTok, reçu à Porto-Novo sans problème avec un coffret. Tous mes collègues au bureau ont adoré.',
    colorPurchased: 'Vert Émeraude',
    verified: true,
    avatarBg: 'bg-amber-600',
  },
  {
    id: 'rev-4',
    author: 'Koffi Mensah',
    city: 'Parakou',
    country: 'Bénin',
    rating: 5,
    date: 'Il y a 5 jours',
    title: 'Pack Duo très avantageux',
    comment: 'J’ai pris le pack de 2 montres (Bleu et Noir) pour moi et mon grand frère.Top !',
    colorPurchased: 'Bleu & Noir',
    verified: true,
    avatarBg: 'bg-rose-600',
  },
];

export const FAQ_LIST: FAQItem[] = [
  {
    question: "Où livrez-vous au Bénin et comment se fait le paiement ?",
    answer: "La livraison est effectuée partout au Bénin (Cotonou, Calavi, Porto-Novo, Parakou, Bohicon, etc.). Vous ne payez rien à l'avance : vous réglez les 25.000 FCFA directement au livreur en espèces ou par Mobile Money (Moov Money / MTN MoMo) à la réception sauf en cas d'expédition.",
  },
  {
    question: "Puis-je vérifier la montre avant de payer ?",
    answer: "Oui, absolument ! Le livreur vous présente le colis et vous pouvez ouvrir le coffret pour inspecter votre montre et vérifier son fonctionnement avant d'effectuer le paiement en toute sérénité.",
  },
  {
    question: "Quels sont les délais de livraison au Bénin ?",
    answer: "La livraison se fait généralement en 24h à Cotonou et Calavi, et sous 24h à 48h pour les autres villes du Bénin (Porto-Novo, Parakou, etc.). Notre service client vous appelle pour convenir de l'heure exacte.",
  },
  {
    question: "La montre est-elle livrée avec son boîtier de protection ?",
    answer: "Oui, chaque montre est soigneusement emballée et protégée dans un coffret rigide avec son coussinet de maintien inclus.",
  },
];
