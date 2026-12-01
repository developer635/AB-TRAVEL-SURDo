export type Language = 'uz' | 'ru' | 'en';

export type PageId = 'home' | 'tours' | 'destinations' | 'gallery' | 'about' | 'contact';

export interface AccessibilitySettings {
  highContrast: boolean;
  fontSize: 'normal' | 'large' | 'xlarge';
  signLanguageInterpreter: boolean;
  captionsEnabled: boolean;
}

export interface Tour {
  id: string;
  title: Record<Language, string>;
  category: Record<Language, string>;
  description: Record<Language, string>;
  duration: Record<Language, string>;
  location: Record<Language, string>;
  price: number; // in USD or UZS
  priceFormatted: Record<Language, string>;
  rating: number;
  reviewsCount: number;
  image: string;
  badge?: Record<Language, string>;
  accessibilityFeatures: {
    surdoGuide: boolean;
    visualAlerts: boolean;
    wheelchairAccessible: boolean;
    subtitlesAvailable: boolean;
    easyTransport: boolean;
    tactileSupport?: boolean;
  };
  highlights: Record<Language, string[]>;
  itinerary: {
    day: number;
    title: Record<Language, string>;
    desc: Record<Language, string>;
  }[];
  signLanguageVideoAvailable: boolean;
}

export interface Destination {
  id: string;
  name: Record<Language, string>;
  region: Record<Language, string>;
  description: Record<Language, string>;
  image: string;
  accessibleSpotsCount: number;
  rating: number;
  highlights: Record<Language, string[]>;
  badge: Record<Language, string>;
}

export interface BookingData {
  tourId: string;
  tourTitle: string;
  date: string;
  travelersCount: number;
  fullName: string;
  phoneNumber: string;
  communicationChannel: 'telegram' | 'sms';
  accessibilityNeeds: {
    surdoSignLanguage: boolean;
    wheelchairAccess: boolean;
    accompanyingGuide: boolean;
    visualWrittenMaterials: boolean;
  };
  notes?: string;
}
