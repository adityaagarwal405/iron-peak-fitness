export interface Plan {
  id: string;
  name: string;
  priceMonthly: number;
  priceAnnual: number;
  popular?: boolean;
  description: string;
  features: string[];
  ctaText: string;
}

export interface Trainer {
  id: string;
  name: string;
  role: string;
  experience: string;
  specialties: string[];
  bio: string;
  image: string;
  socials: {
    instagram?: string;
    twitter?: string;
    linkedin?: string;
  };
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Facilities' | 'Strength Zone' | 'Recovery Spa' | 'Group Classes';
  image: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  quote: string;
  achievement: string;
  timeframe: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
}
