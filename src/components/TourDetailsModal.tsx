import React, { useEffect } from 'react';
import { useBooking } from '../context/BookingContext';
import { useLanguage } from '../context/LanguageContext';
import { useAccessibility } from '../context/AccessibilityContext';
import { 
  X, 
  Clock, 
  MapPin, 
  Star, 
  Check, 
  Calendar, 
  ArrowRight, 
  Video, 
  UserCheck, 
  Accessibility, 
  Bus, 
  Tablet
} from 'lucide-react';

export const TourDetailsModal: React.FC = () => {
  const { selectedTourForDetails, closeTourDetails, openBooking } = useBooking();
  const { t, language } = useLanguage();
  const { openSignVideoModal } = useAccessibility();

  // Close with Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedTourForDetails) {
        closeTourDetails();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedTourForDetails, closeTourDetails]);

  if (!selectedTourForDetails) return null;

  const tour = selectedTourForDetails;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tour-details-title"
    >
      <div className="relative w-full max-w-3xl bg-white text-slate-900 rounded-3xl shadow-2xl overflow-hidden border border-slate-200 flex flex-col max-h-[92vh]">
        
        {/* Hero Image Header with Close Button */}
        <div className="relative h-64 sm:h-80 overflow-hidden bg-slate-900 flex-shrink-0">
          <img
            src={tour.image}
            alt={tour.title[language]}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/30"></div>

          {/* Close button */}
          <button
            onClick={closeTourDetails}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/50 text-white hover:bg-black/80 transition focus-visible:outline-white"
            aria-label={t.a11y.close}
          >
            <X className="w-6 h-6" />
          </button>

          {/* Header Title & Badges */}
          <div className="absolute bottom-5 left-6 right-6 text-white space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand-blue text-white">
                {tour.category[language]}
              </span>
              <span className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs bg-black/50 backdrop-blur-sm">
                <Clock className="w-3.5 h-3.5 text-brand-green" />
                <span>{tour.duration[language]}</span>
              </span>
              <span className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs bg-black/50 backdrop-blur-sm">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span>{tour.rating} ({tour.reviewsCount})</span>
              </span>
            </div>

            <h2 id="tour-details-title" className="text-xl sm:text-3xl font-extrabold leading-tight">
              {tour.title[language]}
            </h2>
          </div>
        </div>

        {/* Modal Scrollable Content */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1 space-y-8">
          
          {/* Overview */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              Tavsif
            </h3>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-normal">
              {tour.description[language]}
            </p>
          </div>

          {/* Inclusive Features & Accessibility Perks */}
          <div className="p-5 rounded-2xl bg-brand-light-bg border border-slate-200 space-y-3">
            <h3 className="text-sm font-bold text-brand-navy flex items-center gap-2">
              <Accessibility className="w-4 h-4 text-brand-green" />
              <span>Inklyuziv qulayliklar va surdo-xizmatlar</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-semibold text-slate-700">
              <div className="flex items-center gap-2.5 p-2 rounded-xl bg-white border border-slate-200">
                <UserCheck className="w-4 h-4 text-brand-green" />
                <span>{t.tours.accessibilityPerks.surdo}</span>
              </div>
              <div className="flex items-center gap-2.5 p-2 rounded-xl bg-white border border-slate-200">
                <Accessibility className="w-4 h-4 text-brand-blue" />
                <span>{t.tours.accessibilityPerks.barrierFree}</span>
              </div>
              <div className="flex items-center gap-2.5 p-2 rounded-xl bg-white border border-slate-200">
                <Bus className="w-4 h-4 text-purple-600" />
                <span>{t.tours.accessibilityPerks.transport}</span>
              </div>
              <div className="flex items-center gap-2.5 p-2 rounded-xl bg-white border border-slate-200">
                <Tablet className="w-4 h-4 text-amber-500" />
                <span>{t.tours.accessibilityPerks.visual}</span>
              </div>
            </div>
          </div>

          {/* Tour Highlights */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
              Asosiy afzalliklar
            </h3>
            <ul className="grid grid-cols-1 gap-2.5">
              {tour.highlights[language].map((hl, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-slate-700">
                  <div className="w-5 h-5 rounded-full bg-emerald-100 text-brand-green flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span>{hl}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Itinerary */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
              {t.tours.itinerary}
            </h3>
            <div className="space-y-4 border-l-2 border-brand-blue/30 pl-5 ml-2">
              {tour.itinerary.map((item) => (
                <div key={item.day} className="relative">
                  <div className="absolute -left-[27px] top-1 w-4 h-4 rounded-full bg-brand-blue border-4 border-white"></div>
                  <span className="text-xs font-bold text-brand-blue uppercase tracking-wider block">
                    {item.day}-{t.tours.day}
                  </span>
                  <h4 className="text-base font-bold text-brand-navy mt-0.5">
                    {item.title[language]}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                    {item.desc[language]}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Modal Footer Bar */}
        <div className="px-6 sm:px-8 py-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-xs text-slate-500 font-medium block">
              {t.tours.priceFrom}
            </span>
            <span className="text-xl sm:text-2xl font-black text-brand-navy">
              {tour.priceFormatted[language]}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {tour.signLanguageVideoAvailable && (
              <button
                type="button"
                onClick={() => {
                  closeTourDetails();
                  openSignVideoModal(tour.id);
                }}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-slate-300 font-bold text-xs sm:text-sm text-slate-700 hover:text-brand-green hover:border-brand-green transition"
              >
                <Video className="w-4 h-4 text-brand-green" />
                <span>{t.hero.signLanguageBadge}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                closeTourDetails();
                openBooking(tour);
              }}
              className="flex items-center gap-2 bg-brand-blue hover:bg-brand-blue-dark text-white font-bold text-sm px-6 py-2.5 rounded-full transition shadow-md"
            >
              <span>{t.tours.bookThisTour}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
