import { Destination, Tour } from '../types';

type LocalizedValue = { uz: string; ru: string; en: string };

const localized = (row: any, field: string): LocalizedValue => ({
  uz: row[`${field}_uz`] || '',
  ru: row[`${field}_ru`] || row[`${field}_uz`] || '',
  en: row[`${field}_en`] || row[`${field}_uz`] || '',
});

const listValue = (value: unknown): string[] => Array.isArray(value) ? value : [];

export const mapApiTour = (tour: any): Tour => ({
  id: String(tour.id),
  title: localized(tour, 'title'),
  category: localized(tour, 'category'),
  description: localized(tour, 'description'),
  duration: localized(tour, 'duration'),
  location: localized(tour, 'location'),
  price: Number(tour.price) || 0,
  priceFormatted: localized(tour, 'price_formatted'),
  rating: Number(tour.rating) || 0,
  reviewsCount: Number(tour.reviews_count) || 0,
  image: tour.image || '',
  badge: localized(tour, 'badge'),
  accessibilityFeatures: {
    surdoGuide: Boolean(tour.surdo_guide),
    visualAlerts: Boolean(tour.visual_alerts),
    wheelchairAccessible: Boolean(tour.wheelchair_accessible),
    subtitlesAvailable: Boolean(tour.sign_video_url),
    easyTransport: Boolean(tour.easy_transport),
  },
  highlights: {
    uz: listValue(tour.highlights_uz),
    ru: listValue(tour.highlights_ru),
    en: listValue(tour.highlights_en),
  },
  itinerary: Array.isArray(tour.itinerary) ? tour.itinerary : [],
  signLanguageVideoAvailable: Boolean(tour.sign_video_url),
});

export const mapApiDestination = (destination: any): Destination => ({
  id: String(destination.id),
  name: localized(destination, 'name'),
  region: localized(destination, 'region'),
  description: localized(destination, 'description'),
  image: destination.image || '',
  accessibleSpotsCount: Number(destination.accessible_spots_count) || 0,
  rating: Number(destination.rating) || 0,
  highlights: {
    uz: listValue(destination.highlights_uz),
    ru: listValue(destination.highlights_ru),
    en: listValue(destination.highlights_en),
  },
  badge: localized(destination, 'badge'),
});
