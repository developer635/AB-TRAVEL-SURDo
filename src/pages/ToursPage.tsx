import React, { useState, useMemo, useEffect } from 'react';
import { TourCard } from '../components/TourCard';
import { useLanguage } from '../context/LanguageContext';
import { useAccessibility } from '../context/AccessibilityContext';
import { 
  Search, 
  Filter, 
  Sparkles, 
  Compass, 
  UserCheck, 
  Accessibility, 
  Video,
  Check
} from 'lucide-react';
import { Tour } from '../types';
import { mapApiTour } from '../utils/apiMappers';

export const ToursPage: React.FC = () => {
  const { t, language } = useLanguage();
  const { openSignVideoModal } = useAccessibility();
  const [tours, setTours] = useState<Tour[]>([]);

  useEffect(() => {
    fetch('/api/tours')
      .then((response) => response.json())
      .then((data) => setTours(data.success && Array.isArray(data.tours) ? data.tours.map(mapApiTour) : []))
      .catch(() => setTours([]));
  }, []);

  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filterSurdoOnly, setFilterSurdoOnly] = useState<boolean>(false);
  const [filterWheelchairOnly, setFilterWheelchairOnly] = useState<boolean>(false);

  const categories = [
    { id: 'all', label: t.tours.filterAll },
    { id: 'historical', label: t.tours.filterHistorical },
    { id: 'nature', label: t.tours.filterNature },
    { id: 'short', label: t.tours.filterShort },
  ];

  const filteredTours = useMemo(() => {
    return tours.filter((tour) => {
      // Category check
      if (activeCategory === 'historical' && tour.category.en !== 'Historical') return false;
      if (activeCategory === 'nature' && tour.category.en !== 'Nature & Mountains') return false;
      if (activeCategory === 'short' && tour.category.en !== 'Short (1-2 Days)') return false;

      // Inclusive perks
      if (filterSurdoOnly && !tour.accessibilityFeatures.surdoGuide) return false;
      if (filterWheelchairOnly && !tour.accessibilityFeatures.wheelchairAccessible) return false;

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const titleMatch = tour.title[language].toLowerCase().includes(q);
        const descMatch = tour.description[language].toLowerCase().includes(q);
        const locMatch = tour.location[language].toLowerCase().includes(q);
        return titleMatch || descMatch || locMatch;
      }

      return true;
    });
  }, [tours, activeCategory, searchQuery, filterSurdoOnly, filterWheelchairOnly, language]);

  return (
    <div className="py-12 sm:py-16 bg-brand-light-bg min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-100 text-brand-blue font-bold text-xs uppercase tracking-wider">
            <Compass className="w-3.5 h-3.5" />
            <span>{t.tours.badge}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-brand-navy tracking-tight">
            {t.tours.title}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 font-normal leading-relaxed">
            {t.tours.subtitle}
          </p>

          {/* Quick Sign Video Guide Pill */}
          <div className="pt-2">
            <button
              onClick={() => openSignVideoModal('guides')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-green/10 hover:bg-brand-green/20 text-brand-green font-bold text-xs transition border border-brand-green/20"
            >
              <Video className="w-3.5 h-3.5" />
              <span>{t.hero.signLanguagePlay} (Turlar haqida)</span>
            </button>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-soft space-y-4">
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            
            {/* Category tabs */}
            <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition ${
                    activeCategory === cat.id
                      ? 'bg-brand-blue text-white shadow-sm'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Search input */}
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={language === 'uz' ? "Turni qidirish..." : language === 'ru' ? "Поиск тура..." : "Search tour..."}
                className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-blue"
              />
            </div>

          </div>

          {/* Accessibility Feature Checkboxes */}
          <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-700">
            <span className="text-slate-400 font-normal">Maxsus filtrlar:</span>

            <label className="flex items-center gap-1.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={filterSurdoOnly}
                onChange={(e) => setFilterSurdoOnly(e.target.checked)}
                className="w-4 h-4 rounded text-brand-green focus:ring-brand-green border-slate-300"
              />
              <span className="flex items-center gap-1">
                <UserCheck className="w-3.5 h-3.5 text-brand-green" />
                <span>{t.tours.accessibilityPerks.surdo}</span>
              </span>
            </label>

            <label className="flex items-center gap-1.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={filterWheelchairOnly}
                onChange={(e) => setFilterWheelchairOnly(e.target.checked)}
                className="w-4 h-4 rounded text-brand-blue focus:ring-brand-blue border-slate-300"
              />
              <span className="flex items-center gap-1">
                <Accessibility className="w-3.5 h-3.5 text-brand-blue" />
                <span>{t.tours.accessibilityPerks.barrierFree}</span>
              </span>
            </label>
          </div>

        </div>

        {/* Results Counter */}
        <div className="flex items-center justify-between text-xs font-semibold text-slate-500 px-2">
          <span>{filteredTours.length} {language === 'uz' ? 'ta mos sayohat topildi' : language === 'ru' ? 'найдено туров' : 'tours found'}</span>
        </div>

        {/* Tours Grid */}
        {filteredTours.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTours.map((tour) => (
              <TourCard key={tour.id} tour={tour} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 max-w-md mx-auto space-y-4">
            <div className="w-16 h-16 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
              <Compass className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-slate-800">
              {language === 'uz' ? "Hech qanday sayohat topilmadi" : language === 'ru' ? "Туры не найдены" : "No tours found"}
            </h3>
            <p className="text-xs text-slate-500">
              {language === 'uz' ? "Iltimos, boshqa kalit so'zlarni yoki filtrlarni sinab ko'ring." : "Попробуйте изменить параметры поиска."}
            </p>
            <button
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
                setFilterSurdoOnly(false);
                setFilterWheelchairOnly(false);
              }}
              className="px-4 py-2 rounded-xl bg-brand-blue text-white text-xs font-bold"
            >
              Filtrlarni tozalash
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
