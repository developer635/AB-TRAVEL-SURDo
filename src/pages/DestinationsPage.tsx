import React, { useEffect, useState } from 'react';
import { DestinationCard } from '../components/DestinationCard';
import { useLanguage } from '../context/LanguageContext';
import { useAccessibility } from '../context/AccessibilityContext';
import { PageId, Destination } from '../types';
import { MapPin, Video, CheckCircle2, Award } from 'lucide-react';
import { mapApiDestination } from '../utils/apiMappers';

interface DestinationsPageProps {
  onNavigate: (page: PageId) => void;
}

export const DestinationsPage: React.FC<DestinationsPageProps> = ({ onNavigate }) => {
  const { t, language } = useLanguage();
  const { openSignVideoModal } = useAccessibility();
  const [destinations, setDestinations] = useState<Destination[]>([]);

  useEffect(() => {
    fetch('/api/destinations')
      .then((response) => response.json())
      .then((data) => setDestinations(data.success && Array.isArray(data.destinations) ? data.destinations.map(mapApiDestination) : []))
      .catch(() => setDestinations([]));
  }, []);

  const handleExplore = (_dest: Destination) => {
    onNavigate('tours');
  };

  return (
    <div className="py-12 sm:py-16 bg-brand-light-bg min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-100 text-brand-green font-bold text-xs uppercase tracking-wider">
            <MapPin className="w-3.5 h-3.5" />
            <span>{t.destinations.badge}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-brand-navy tracking-tight">
            {t.destinations.title}
          </h1>

          <p className="text-sm sm:text-base text-slate-600 font-normal leading-relaxed">
            {t.destinations.subtitle}
          </p>

          <div className="pt-2">
            <button
              onClick={() => openSignVideoModal('intro')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-green/10 hover:bg-brand-green/20 text-brand-green font-bold text-xs transition border border-brand-green/20"
            >
              <Video className="w-3.5 h-3.5" />
              <span>{t.hero.signLanguagePlay} (Shaharlar bo'yicha)</span>
            </button>
          </div>
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((dest) => (
            <DestinationCard 
              key={dest.id} 
              destination={dest} 
              onExplore={handleExplore} 
            />
          ))}
          {destinations.length === 0 && (
            <p className="md:col-span-2 lg:col-span-3 rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-10 text-center text-sm text-slate-500">
              {language === 'ru' ? 'Пока нет доступных направлений.' : language === 'en' ? 'No destinations are available yet.' : 'Hozircha yo‘nalishlar mavjud emas.'}
            </p>
          )}
        </div>

        {/* Inclusive Tourism Standards in Historic Cities */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-soft">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-blue">
                <Award className="w-4 h-4" />
                <span>To'siqsiz madaniy meros</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-navy">
                O'zbekiston yodgorliklarida qanday qulayliklar yaratilgan?
              </h2>

              <p className="text-sm text-slate-600 leading-relaxed">
                Tarixiy obidalarimiz asrlar davomida barpo etilgan bo'lsa-da, AB Travel Surdo ularni har bir zamonaviy sayohatchi uchun to'liq moslashtiradi.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs font-semibold text-slate-700">
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-brand-green flex-shrink-0" />
                  <span>Tekis panduslar va kengaytirilgan kirish yo'laklari</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-brand-green flex-shrink-0" />
                  <span>Ovozsiz video-planshetlar va QR imo-ishorali ma'lumotnomalar</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-brand-green flex-shrink-0" />
                  <span>Maxsus moslashtirilgan dam olish va sanitariya nuqtalari</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-brand-green flex-shrink-0" />
                  <span>Shaxsiy surdo-hamrohlik va doimiy vizual xavfsizlik</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 flex justify-center">
              <img
                src="/assets/logo.png"
                alt="AB Travel Surdo"
                className="w-48 h-48 object-contain filter drop-shadow-lg"
              />
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
