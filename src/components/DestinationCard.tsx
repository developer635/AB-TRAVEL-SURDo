import React from 'react';
import { Destination } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { MapPin, Star, Accessibility, Check } from 'lucide-react';

interface DestinationCardProps {
  destination: Destination;
  onExplore: (dest: Destination) => void;
}

export const DestinationCard: React.FC<DestinationCardProps> = ({ destination, onExplore }) => {
  const { t, language } = useLanguage();

  return (
    <article className="group bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-soft hover:shadow-soft-xl transition-all duration-300 flex flex-col hover:-translate-y-1">
      {/* Image & Badges */}
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
        <img
          src={destination.image}
          alt={destination.name[language]}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-white/90 text-brand-navy shadow-sm backdrop-blur-sm">
            {destination.badge[language]}
          </span>

          <span className="flex items-center gap-1 bg-black/60 backdrop-blur-sm px-2.5 py-1 rounded-full text-white text-xs font-semibold">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span>{destination.rating}</span>
          </span>
        </div>

        {/* Name over image */}
        <div className="absolute bottom-3 left-4 right-4 text-white">
          <div className="flex items-center gap-1.5 text-xs text-white/80 font-medium mb-0.5">
            <MapPin className="w-3.5 h-3.5 text-brand-green" />
            <span>{destination.region[language]}</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black tracking-tight leading-tight">
            {destination.name[language]}
          </h3>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-4 sm:p-6 flex flex-col flex-1 justify-between space-y-4">
        <div>
          <p className="text-xs sm:text-sm text-slate-600 line-clamp-3 leading-relaxed">
            {destination.description[language]}
          </p>

          {/* Accessible spots count badge */}
          <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-100">
            <Accessibility className="w-4 h-4 text-brand-green" />
            <span>{destination.accessibleSpotsCount} {t.destinations.spots}</span>
          </div>

          {/* Highlights */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {destination.highlights[language].slice(0, 3).map((hl, i) => (
              <span key={i} className="text-[11px] font-medium bg-slate-100 text-slate-700 px-2.5 py-1 rounded-lg flex items-center gap-1">
                <Check className="w-3 h-3 text-brand-green" />
                <span>{hl}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-3 border-t border-slate-100">
          <button
            onClick={() => onExplore(destination)}
            className="w-full text-center bg-slate-50 hover:bg-brand-blue hover:text-white text-brand-navy font-bold text-xs sm:text-sm py-2.5 rounded-xl transition duration-200 border border-slate-200 hover:border-brand-blue"
          >
            {t.destinations.exploreBtn}
          </button>
        </div>
      </div>
    </article>
  );
};
