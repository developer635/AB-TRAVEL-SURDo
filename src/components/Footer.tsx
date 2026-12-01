import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useHomepageContent } from '../hooks/useHomepageContent';
import { useBooking } from '../context/BookingContext';
import { useAccessibility } from '../context/AccessibilityContext';
import { PageId } from '../types';
import { 
  Send, 
  MapPin, 
  HelpCircle,
  Eye,
  Phone
} from 'lucide-react';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { t, language } = useLanguage();
  const homepageContent = useHomepageContent();
  const { openBooking } = useBooking();
  const { toggleHighContrast, setFontSize, fontSize, openSignVideoModal } = useAccessibility();

  return (
    <footer className="bg-[#0b1d36] text-white pt-14 pb-8 border-t border-slate-800" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Top Row: Logo, Navigation, Socials, City */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 pb-10 border-b border-white/10">
          
          {/* Logo & Brand */}
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-3 text-left focus:outline-none group"
            aria-label="AB Travel Surdo"
          >
            <div className="w-12 h-12 flex-shrink-0">
              <img 
                src="/assets/logo.png" 
                alt="AB Travel Surdo Logo" 
                className="w-full h-full object-contain filter drop-shadow" 
              />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-extrabold tracking-wide uppercase leading-tight text-white">
                AB TRAVEL
              </span>
              <span className="text-sm font-black tracking-widest text-brand-green leading-none">
                SURDO
              </span>
            </div>
          </button>

          {/* Navigation Links */}
          <nav className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 text-sm font-medium text-white/90" aria-label="Footer navigatsiyasi">
            <button onClick={() => onNavigate('home')} className="hover:text-brand-green transition">
              {t.nav.home}
            </button>
            <button onClick={() => onNavigate('tours')} className="hover:text-brand-green transition">
              {t.nav.tours}
            </button>
            <button onClick={() => onNavigate('destinations')} className="hover:text-brand-green transition">
              {t.nav.destinations}
            </button>
            <button onClick={() => onNavigate('gallery')} className="hover:text-brand-green transition">
              {t.nav.gallery}
            </button>
            <button onClick={() => onNavigate('about')} className="hover:text-brand-green transition">
              {t.nav.about}
            </button>
            <button onClick={() => onNavigate('contact')} className="hover:text-brand-green transition">
              {t.nav.contact}
            </button>
          </nav>

          {/* Social Icons & Contact */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <div className="flex items-center gap-3 text-white/80">
              {/* Telegram: @Xaydarov_099 */}
              <a 
                href="https://t.me/Xaydarov_099" 
                target="_blank" 
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-sky-500 flex items-center justify-center text-white transition shadow"
                aria-label="Telegram: @Xaydarov_099"
                title="Telegram: @Xaydarov_099"
              >
                <Send className="w-4 h-4" />
              </a>

              {/* Instagram: @ab_travel_uz */}
              <a 
                href="https://www.instagram.com/ab_travel_uz/" 
                target="_blank" 
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-pink-600 flex items-center justify-center text-white transition shadow"
                aria-label="Instagram: @ab_travel_uz"
                title="Instagram: @ab_travel_uz"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
            </div>

            {/* Phone / SMS direct link */}
            <a 
              href="tel:+998916155699" 
              className="flex items-center gap-1.5 text-xs text-white/90 hover:text-brand-green font-semibold transition"
            >
              <Phone className="w-3.5 h-3.5 text-brand-green" />
              <span>+998 91 615 56 99</span>
            </a>

            <div className="flex items-center gap-1.5 text-xs text-white/80 font-medium">
              <MapPin className="w-3.5 h-3.5 text-brand-green" />
              <span>{homepageContent[language]?.footer?.city || t.footer.city}</span>
            </div>
          </div>

        </div>

        {/* Bottom Row: Copyright + Accessibility Controls & Help */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-center sm:justify-start">
            <span>© {new Date().getFullYear()} AB Travel Surdo. {t.footer.rights}</span>
            <span>•</span>
            <span className="inline-flex items-center gap-1">
              <span>{language === 'ru' ? 'Разработчик:' : language === 'en' ? 'Developer:' : 'Dasturchi:'}</span>
              <a
                href="https://t.me/Hikmatdev"
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-white/80 hover:text-brand-green transition"
                aria-label={language === 'ru' ? 'Разработчик в Telegram: @Hikmatdev' : language === 'en' ? 'Developer on Telegram: @Hikmatdev' : 'Dasturchining Telegram sahifasi: @Hikmatdev'}
              >
                @Hikmatdev
              </a>
            </span>
            <span>•</span>
            <a 
              href="/admin" 
              onClick={(e) => {
                e.preventDefault();
                window.history.pushState({}, '', '/admin');
                window.dispatchEvent(new PopStateEvent('popstate'));
              }}
              className="text-white/40 hover:text-white/80 transition"
            >
              Boshqaruv
            </a>
          </div>

          <div className="flex items-center gap-4 sm:mr-44">
            {/* Text scaling */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setFontSize(fontSize === 'xlarge' ? 'normal' : fontSize === 'large' ? 'xlarge' : 'large')}
                className="px-2 py-0.5 rounded bg-white/10 hover:bg-white/20 text-white font-bold transition"
                aria-label="Kattalashtirish"
              >
                A+
              </button>
              <button
                onClick={() => setFontSize('normal')}
                className="px-2 py-0.5 rounded bg-white/10 hover:bg-white/20 text-white font-medium transition"
                aria-label="Standart o'lcham"
              >
                A-
              </button>
            </div>

            {/* High Contrast */}
            <button
              onClick={toggleHighContrast}
              className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition"
              title={t.a11y.highContrast}
              aria-label={t.a11y.highContrast}
            >
              <Eye className="w-4 h-4" />
            </button>

            {/* Help Pill Button */}
            <button
              onClick={() => openSignVideoModal('intro')}
              className="flex items-center gap-1.5 bg-brand-blue hover:bg-brand-blue-dark text-white font-bold text-xs px-3.5 py-1.5 rounded-full shadow transition"
              aria-label={t.a11y.help}
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>{t.a11y.help}</span>
            </button>
          </div>

        </div>

      </div>
    </footer>
  );
};
