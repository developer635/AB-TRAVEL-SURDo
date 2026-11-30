import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useAccessibility } from '../context/AccessibilityContext';
import { useBooking } from '../context/BookingContext';
import { PageId } from '../types';
import { 
  Play, 
  ArrowRight, 
  Sparkles, 
  UserCheck,
  Bus,
  ShieldCheck,
  HeartHandshake,
  MessageSquareQuote
} from 'lucide-react';

interface HeroProps {
  onNavigate: (page: PageId) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const { t, language } = useLanguage();
  const { openSignVideoModal } = useAccessibility();
  const { openBooking } = useBooking();
  const [dynamicHero, setDynamicHero] = React.useState<any>(null);

  React.useEffect(() => {
    fetch('/api/hero')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.hero) {
          setDynamicHero(data.hero);
        }
      })
      .catch(() => {});
  }, []);

  const bgImg = dynamicHero?.background_image_url || '/assets/hero-bg.jpg';
  const isVideo = dynamicHero?.background_type === 'video' && dynamicHero?.background_video_url;

  const headline = (dynamicHero ? dynamicHero[`headline_${language}`] : null) || `${t.hero.titlePart1} ${t.hero.titlePart2}`;
  const highlight = (dynamicHero ? dynamicHero[`highlight_${language}`] : null) || t.hero.titleHighlight;
  const subtitle = (dynamicHero ? dynamicHero[`description_${language}`] : null) || t.hero.subtitle;
  const badge = (dynamicHero ? dynamicHero[`badge_${language}`] : null) || t.hero.badge;
  const featureSurdo = (dynamicHero ? dynamicHero[`feature_surdo_${language}`] : null) || t.hero.features.surdo;
  const featureTransport = (dynamicHero ? dynamicHero[`feature_transport_${language}`] : null) || t.hero.features.transport;
  const featureSafety = (dynamicHero ? dynamicHero[`feature_safety_${language}`] : null) || t.hero.features.safety;
  const featureInclusive = (dynamicHero ? dynamicHero[`feature_inclusive_${language}`] : null) || t.hero.features.inclusive;

  return (
    <section 
      className="relative min-h-[96vh] flex flex-col justify-between overflow-hidden bg-brand-navy"
      aria-label="Asosiy qism"
    >
      {/* Cinematic Background Image or Video */}
      <div className="absolute inset-0 z-0">
        {isVideo ? (
          <video
            src={dynamicHero.background_video_url}
            poster={dynamicHero.video_poster_url || bgImg}
            autoPlay={Boolean(dynamicHero.video_autoplay)}
            muted={Boolean(dynamicHero.video_muted)}
            loop={Boolean(dynamicHero.video_loop)}
            playsInline
            className="w-full h-full object-cover object-center"
          />
        ) : (
          <img
            src={bgImg}
            alt="Samarqand Registon maydoni va inklyuziv sayohatchi"
            className="w-full h-full object-cover object-center filter brightness-[1.02] contrast-[1.04] saturate-[1.06]"
          />
        )}
        {/* Natural, clear lighting: gentle soft left vignette for text readability without darkening Registan and sunny sky */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b1d36]/65 via-[#0b1d36]/25 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b1d36]/40 via-transparent to-black/10"></div>
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 sm:pt-36 pb-12 w-full my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Badge, Headline, Description, CTAs, 4 Compact Benefits */}
          <div className="lg:col-span-8 flex flex-col items-start text-white space-y-6">
            
            {/* Subtle Badge: ✦ Inklyuziv turizm */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 hover:bg-white/20 backdrop-blur-md border border-white/25 text-white shadow-sm transition-all">
              <Sparkles className="w-3.5 h-3.5 text-brand-green" />
              <span className="text-xs sm:text-sm font-semibold tracking-wide">
                {badge}
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.08] max-w-3xl drop-shadow-[0_4px_16px_rgba(0,0,0,0.85)] text-white">
              {headline.replace(/\\n/g, ' ')}{' '}
              <span className="text-brand-green drop-shadow-[0_4px_16px_rgba(0,0,0,0.85)]">
                {highlight}
              </span>
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg md:text-xl text-white max-w-2xl font-medium leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
              {subtitle}
            </p>

            {/* Action Buttons: Primary & Secondary CTA */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              
              {/* Primary CTA: "Sayohatlarni ko‘rish" (White rounded pill button with play icon) */}
              <button
                onClick={() => onNavigate('tours')}
                className="group flex items-center gap-2.5 bg-white hover:bg-slate-100 text-brand-navy font-bold text-sm sm:text-base px-6 sm:px-7 py-3.5 rounded-full shadow-xl hover:shadow-2xl transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <div className="w-6 h-6 rounded-full bg-brand-blue/15 flex items-center justify-center group-hover:bg-brand-blue group-hover:text-white transition-colors">
                  <Play className="w-3 h-3 fill-current ml-0.5" />
                </div>
                <span>{t.hero.exploreBtn}</span>
              </button>

              {/* Secondary CTA: "Bron qilish" (Translucent pill button with border & arrow) */}
              <button
                onClick={() => openBooking()}
                className="group flex items-center gap-2.5 bg-black/40 hover:bg-black/60 backdrop-blur-md border border-white/40 hover:border-white text-white font-bold text-sm sm:text-base px-6 sm:px-7 py-3.5 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>{t.hero.bookBtn}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>

            {/* Below main hero content: 4 Creative Floating Glassmorphism Cards */}
            <div className="pt-8 w-full">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
                
                {/* 1. Surdo-gidlar */}
                <div className="group relative overflow-hidden flex items-center gap-3.5 p-3.5 sm:p-4 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#102B50]/80 via-[#0b1d36]/70 to-[#102B50]/50 backdrop-blur-xl border border-white/20 hover:border-brand-green/60 shadow-[0_8px_30px_rgb(0,0,0,0.35)] hover:shadow-[0_12px_36px_rgba(67,184,73,0.25)] transition-all duration-300 transform hover:-translate-y-1">
                  {/* Creative ambient corner glow */}
                  <div className="absolute -top-8 -right-8 w-20 h-20 bg-brand-green/20 rounded-full blur-2xl group-hover:bg-brand-green/35 transition-all"></div>
                  
                  {/* Glowing Icon Pod */}
                  <div className="relative w-11 h-11 rounded-2xl bg-gradient-to-br from-brand-green/25 to-brand-green/10 border border-brand-green/40 flex items-center justify-center flex-shrink-0 text-brand-green shadow-[0_0_15px_rgba(67,184,73,0.3)] group-hover:scale-110 transition-transform">
                    <UserCheck className="w-5 h-5" />
                  </div>
                  <div className="relative z-10 min-w-0">
                    <h4 className="text-xs sm:text-sm font-extrabold text-white leading-tight group-hover:text-brand-green transition-colors truncate">
                      {featureSurdo}
                    </h4>
                    <p className="text-[11px] text-white/75 font-medium leading-tight mt-0.5">
                      {t.hero.features.surdoDesc}
                    </p>
                  </div>
                </div>

                {/* 2. Qulay transport */}
                <div className="group relative overflow-hidden flex items-center gap-3.5 p-3.5 sm:p-4 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#102B50]/80 via-[#0b1d36]/70 to-[#102B50]/50 backdrop-blur-xl border border-white/20 hover:border-sky-400/60 shadow-[0_8px_30px_rgb(0,0,0,0.35)] hover:shadow-[0_12px_36px_rgba(56,189,248,0.25)] transition-all duration-300 transform hover:-translate-y-1">
                  <div className="absolute -top-8 -right-8 w-20 h-20 bg-sky-500/20 rounded-full blur-2xl group-hover:bg-sky-500/35 transition-all"></div>
                  
                  <div className="relative w-11 h-11 rounded-2xl bg-gradient-to-br from-sky-500/25 to-blue-600/10 border border-sky-400/40 flex items-center justify-center flex-shrink-0 text-sky-400 shadow-[0_0_15px_rgba(56,189,248,0.3)] group-hover:scale-110 transition-transform">
                    <Bus className="w-5 h-5" />
                  </div>
                  <div className="relative z-10 min-w-0">
                    <h4 className="text-xs sm:text-sm font-extrabold text-white leading-tight group-hover:text-sky-300 transition-colors truncate">
                      {featureTransport}
                    </h4>
                    <p className="text-[11px] text-white/75 font-medium leading-tight mt-0.5">
                      {t.hero.features.transportDesc}
                    </p>
                  </div>
                </div>

                {/* 3. Xavfsiz sayohat */}
                <div className="group relative overflow-hidden flex items-center gap-3.5 p-3.5 sm:p-4 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#102B50]/80 via-[#0b1d36]/70 to-[#102B50]/50 backdrop-blur-xl border border-white/20 hover:border-emerald-400/60 shadow-[0_8px_30px_rgb(0,0,0,0.35)] hover:shadow-[0_12px_36px_rgba(52,211,153,0.25)] transition-all duration-300 transform hover:-translate-y-1">
                  <div className="absolute -top-8 -right-8 w-20 h-20 bg-emerald-500/20 rounded-full blur-2xl group-hover:bg-emerald-500/35 transition-all"></div>
                  
                  <div className="relative w-11 h-11 rounded-2xl bg-gradient-to-br from-emerald-500/25 to-teal-600/10 border border-emerald-400/40 flex items-center justify-center flex-shrink-0 text-emerald-400 shadow-[0_0_15px_rgba(52,211,153,0.3)] group-hover:scale-110 transition-transform">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div className="relative z-10 min-w-0">
                    <h4 className="text-xs sm:text-sm font-extrabold text-white leading-tight group-hover:text-emerald-300 transition-colors truncate">
                      {featureSafety}
                    </h4>
                    <p className="text-[11px] text-white/75 font-medium leading-tight mt-0.5">
                      {t.hero.features.safetyDesc}
                    </p>
                  </div>
                </div>

                {/* 4. Inklyuziv xizmat */}
                <div className="group relative overflow-hidden flex items-center gap-3.5 p-3.5 sm:p-4 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#102B50]/80 via-[#0b1d36]/70 to-[#102B50]/50 backdrop-blur-xl border border-white/20 hover:border-amber-400/60 shadow-[0_8px_30px_rgb(0,0,0,0.35)] hover:shadow-[0_12px_36px_rgba(251,191,36,0.25)] transition-all duration-300 transform hover:-translate-y-1">
                  <div className="absolute -top-8 -right-8 w-20 h-20 bg-amber-500/20 rounded-full blur-2xl group-hover:bg-amber-500/35 transition-all"></div>
                  
                  <div className="relative w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-500/25 to-yellow-600/10 border border-amber-400/40 flex items-center justify-center flex-shrink-0 text-amber-300 shadow-[0_0_15px_rgba(251,191,36,0.3)] group-hover:scale-110 transition-transform">
                    <HeartHandshake className="w-5 h-5" />
                  </div>
                  <div className="relative z-10 min-w-0">
                    <h4 className="text-xs sm:text-sm font-extrabold text-white leading-tight group-hover:text-amber-300 transition-colors truncate">
                      {featureInclusive}
                    </h4>
                    <p className="text-[11px] text-white/75 font-medium leading-tight mt-0.5">
                      {t.hero.features.inclusiveDesc}
                    </p>
                  </div>
                </div>

              </div>
            </div>

          </div>

          {/* Right Column: Floating Sign Language Video Card */}
          <div className="lg:col-span-4 flex justify-center lg:justify-end">
            <div 
              onClick={() => openSignVideoModal('intro')}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openSignVideoModal('intro');
                }
              }}
              className="relative group cursor-pointer w-full max-w-[280px] sm:max-w-[310px] rounded-3xl overflow-hidden shadow-2xl bg-slate-900 border-2 border-white/40 hover:border-brand-green transition-all duration-300 transform hover:-translate-y-2 hover:shadow-brand-green/20 focus-visible:outline-white"
              aria-label="Imo-ishora tili videosini ko'rish"
            >
              {/* Interpreter Video Visual */}
              <div className="relative aspect-[3/4] overflow-hidden bg-slate-950">
                <video
                  src="/assets/surdo-guide.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />

                {/* Subtle dark gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20"></div>

                {/* Center Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-white/90 group-hover:bg-white text-brand-navy shadow-2xl flex items-center justify-center transition-all duration-300 transform group-hover:scale-110 border-4 border-white/50">
                    <Play className="w-7 h-7 fill-brand-navy text-brand-navy ml-1 group-hover:fill-brand-blue group-hover:text-brand-blue transition-colors" />
                  </div>
                </div>

                {/* Bottom Left Badge: CC + Imo-ishora tili */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/70 backdrop-blur-md border border-white/20 text-white text-xs font-semibold">
                    <MessageSquareQuote className="w-3.5 h-3.5 text-brand-green" />
                    <span>{t.hero.signLanguageBadge}</span>
                  </div>

                  <span className="w-2.5 h-2.5 rounded-full bg-brand-green animate-ping"></span>
                </div>
              </div>

              {/* Card Footer Bar */}
              <div className="bg-brand-navy/95 backdrop-blur-md p-3 text-center border-t border-white/10">
                <p className="text-xs font-medium text-white/90 group-hover:text-brand-green transition-colors">
                  {t.hero.signLanguagePlay}
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Subtle Curved Bottom Wave transitioning into the white section */}
      <div className="relative z-10 w-full leading-none">
        <svg 
          viewBox="0 0 1440 80" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-8 sm:h-12 lg:h-16 block text-white preserve-3d"
        >
          <path 
            d="M0,48 C320,80 640,16 960,48 C1200,72 1360,60 1440,48 L1440,80 L0,80 Z" 
            fill="currentColor"
          />
        </svg>
      </div>
    </section>
  );
};
