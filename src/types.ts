export type WatchColor = 'bleu' | 'noir' | 'rouge' | 'vert';

export interface WatchVariant {
  id: WatchColor;
  name: string;
  labelFr: string;
  colorCode: string;
  accentClass: string;
  badgeBg: string;
  image: string;
  video?: string;
  tagline: string;
  stock: number;
}

export interface OrderFormData {
  fullName: string;
  phone: string;
  countryCode: string;
  city: string;
  address: string;
  selectedColor: WatchColor;
  quantity: number;
  deliveryNotes?: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  city: string;
  country: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  colorPurchased: string;
  verified: boolean;
  avatarBg: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}
