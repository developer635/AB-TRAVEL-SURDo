import React from 'react';
import { useAccessibility } from '../context/AccessibilityContext';
import { useLanguage } from '../context/LanguageContext';
import { Eye, Type, Video, Check } from 'lucide-react';

export const AccessibilityBar: React.FC = () => {
  const { highContrast, fontSize, toggleHighContrast, setFontSize, openSignVideoModal } = useAccessibility();
  const { t } = useLanguage();

  return (
    <div 
      className="bg-brand-navy text-white text-xs py-1.5 px-4 border-b border-brand-navy-dark transition-colors"
      role="region"
      aria-label="Maxsus imkoniyatlar paneli"
    >
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
        {/* Left: Quick notification about accessible features */}
        <div className="flex items-center gap-2 font-medium">
          <span className="inline-flex items-center justify-center w-2 h-2 rounded-full bg-brand-green animate-pulse"></span>
          <span className="hidden sm:inline opacity-90">{t.footer.noAudioNotice}</span>
        </div>

        {/* Right: Controls */}
        <div className="flex items-center gap-4 ml-auto">
          {/* Sign Language Video Assistant */}
          <button
            onClick={() => openSignVideoModal('intro')}
            className="flex items-center gap-1.5 bg-brand-blue/30 hover:bg-brand-blue/50 px-2.5 py-1 rounded-full text-white font-medium transition focus-visible:outline-white"
            aria-label={t.a11y.signVideo}
            title={t.a11y.signVideoDesc}
          >
            <Video className="w-3.5 h-3.5 text-brand-green" />
            <span className="text-[11px] font-semibold">{t.hero.signLanguageBadge}</span>
          </button>

          {/* High Contrast Toggle */}
          <button
            onClick={toggleHighContrast}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full transition focus-visible:outline-white ${
              highContrast ? 'bg-amber-400 text-slate-900 font-bold' : 'hover:bg-white/10 text-white/90'
            }`}
            aria-pressed={highContrast}
            title={t.a11y.highContrastDesc}
          >
            <Eye className="w-3.5 h-3.5" />
            <span className="text-[11px]">{t.a11y.highContrast}</span>
            {highContrast && <Check className="w-3 h-3 text-slate-900" />}
          </button>

          {/* Font Size Scaling */}
          <div className="flex items-center gap-1 bg-white/10 rounded-full p-0.5" role="group" aria-label={t.a11y.textSize}>
            <span className="sr-only">{t.a11y.textSize}</span>
            <Type className="w-3 h-3 ml-1.5 text-white/70" />
            <button
              onClick={() => setFontSize('normal')}
              className={`px-1.5 py-0.5 rounded text-[11px] font-medium transition ${
                fontSize === 'normal' ? 'bg-brand-blue text-white' : 'text-white/80 hover:text-white'
              }`}
              title="A - Standart"
              aria-label="Standart matn"
            >
              A
            </button>
            <button
              onClick={() => setFontSize('large')}
              className={`px-1.5 py-0.5 rounded text-[12px] font-semibold transition ${
                fontSize === 'large' ? 'bg-brand-blue text-white' : 'text-white/80 hover:text-white'
              }`}
              title="A+ - Katta"
              aria-label="Katta matn"
            >
              A+
            </button>
            <button
              onClick={() => setFontSize('xlarge')}
              className={`px-1.5 py-0.5 rounded text-[13px] font-bold transition ${
                fontSize === 'xlarge' ? 'bg-brand-blue text-white' : 'text-white/80 hover:text-white'
              }`}
              title="A++ - Juda katta"
              aria-label="Juda katta matn"
            >
              A++
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
