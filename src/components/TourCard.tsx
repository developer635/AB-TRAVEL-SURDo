import React from 'react';
import { Tour } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { useBooking } from '../context/BookingContext';
import { useAccessibility } from '../context/AccessibilityContext';
import { 
  Clock, 
  MapPin, 
  Star, 
  UserCheck, 
  Accessibility, 
  Video, 
  ArrowRight,
  Eye
} from 'lucide-react';

interface TourCardProps {
  tour: Tour;
}

export const TourCard: React.FC<TourCardProps> = ({ tour }) => {
  const { t, language } = useLanguage();
  const { openBooking, openTourDetails } = useBooking();
  const { openSignVideoModal } = useAccessibility();

  return (
    <article className="group bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-soft hover:shadow-soft-xl transition-all duration-300 flex flex-col hover:-translate-y-1">
      
      {/* Card Image and Badges */}
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
        <img
          src={tour.image}
          alt={tour.title[language]}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />

        {/* Gradient shade */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60"></div>

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          {tour.badge ? (
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand-navy/90 text-white shadow-sm backdrop-blur-sm border border-white/20">
              {tour.badge[language]}
            </span>
          ) : (
            <span></span>
          )}

          {/* Quick Sign Language video button */}
          {tour.signLanguageVideoAvailable && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                openSignVideoModal(tour.id);
              }}
              className="pointer-events-auto flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-brand-green text-white text-xs font-bold shadow hover:bg-brand-green-dark transition transform active:scale-95"
              title={t.hero.signLanguagePlay}
            >
              <Video className="w-3.5 h-3.5" />
              <span>{t.hero.signLanguageBadge}</span>
            </button>
          )}
        </div>

        {/* Bottom meta over image */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs font-medium">
          <span className="flex items-center gap-1 bg-black/50 backdrop-blur-sm px-2.5 py-1 rounded-full">
            <Clock className="w-3.5 h-3.5 text-brand-green" />
            <span>{tour.duration[language]}</span>
          </span>

          <span className="flex items-center gap-1 bg-black/50 backdrop-blur-sm px-2.5 py-1 rounded-full">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span className="font-bold">{tour.rating}</span>
            <span className="text-white/70">({tour.reviewsCount})</span>
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4 sm:p-6 flex flex-col flex-1 justify-between space-y-4">
        
        <div>
          {/* Location & Category */}
          <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-brand-blue mb-1.5">
            <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
            <span>{tour.location[language]}</span>
            <span className="text-slate-300">•</span>
            <span className="text-slate-500">{tour.category[language]}</span>
          </div>

          {/* Title */}
          <h3 className="text-lg font-bold text-brand-navy group-hover:text-brand-blue transition-colors leading-snug line-clamp-2">
            {tour.title[language]}
          </h3>

          {/* Short Description */}
          <p className="text-xs sm:text-sm text-slate-600 mt-2 line-clamp-2 leading-relaxed">
            {tour.description[language]}
          </p>
        </div>

        {/* Inclusive Features Badges */}
        <div className="pt-2 border-t border-slate-100 flex flex-wrap gap-2 text-[11px] font-semibold text-slate-600">
          {tour.accessibilityFeatures.surdoGuide && (
            <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded-md">
              <UserCheck className="w-3 h-3 text-emerald-600" />
              <span>{t.tours.accessibilityPerks.surdo}</span>
            </span>
          )}

          {tour.accessibilityFeatures.wheelchairAccessible && (
            <span className="inline-flex items-center gap-1 bg-blue-50 text-brand-navy px-2 py-0.5 rounded-md">
              <Accessibility className="w-3 h-3 text-brand-blue" />
              <span>{t.tours.accessibilityPerks.barrierFree}</span>
            </span>
          )}
        </div>

        {/* Pricing and Action Buttons */}
        <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
          <div>
            <span className="text-[11px] text-slate-500 font-medium block">
              {t.tours.priceFrom}
            </span>
            <span className="text-base sm:text-lg font-black text-brand-navy">
              {tour.priceFormatted[language]}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => openTourDetails(tour)}
              className="p-2.5 rounded-full border border-slate-200 text-slate-700 hover:text-brand-blue hover:border-brand-blue hover:bg-blue-50/50 transition"
              title={t.tours.detailsBtn}
              aria-label={`${tour.title[language]} ${t.tours.detailsBtn}`}
            >
              <Eye className="w-4 h-4" />
            </button>

            <button
              onClick={() => openBooking(tour)}
              className="flex items-center gap-1.5 bg-brand-blue hover:bg-brand-blue-dark text-white font-bold text-xs sm:text-sm px-4 py-2.5 rounded-full transition shadow-sm hover:shadow active:scale-95"
            >
              <span>{t.booking.selectTour.split(' ')[0]}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>

    </article>
  );
};
