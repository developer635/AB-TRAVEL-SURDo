import React, { useState, useRef, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useBooking } from '../context/BookingContext';
import { useAccessibility } from '../context/AccessibilityContext';
import { PageId, Language } from '../types';
import { 
  Home, 
  Compass, 
  MapPin, 
  Users, 
  MessageSquare, 
  Globe, 
  ArrowRight, 
  Menu, 
  X,
  ChevronDown,
  Eye,
  Images,
} from 'lucide-react';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  isTransparent?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate, isTransparent = false }) => {
  const { language, setLanguage, t } = useLanguage();
  const { openBooking } = useBooking();
  const { highContrast, toggleHighContrast } = useAccessibility();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  // Track scroll position to handle sticky transition smoothly
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close language dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navLinks: { id: PageId; label: string; icon: React.FC<{ className?: string }> }[] = [
    { id: 'home', label: t.nav.home, icon: Home },
    { id: 'tours', label: t.nav.tours, icon: Compass },
    { id: 'destinations', label: t.nav.destinations, icon: MapPin },
    { id: 'gallery', label: t.nav.gallery, icon: Images },
    { id: 'about', label: t.nav.about, icon: Users },
    { id: 'contact', label: t.nav.contact, icon: MessageSquare },
  ];

  const languages: { code: Language; label: string; flag: string }[] = [
    { code: 'uz', label: "O'zbekcha", flag: "🇺🇿" },
    { code: 'ru', label: "Русский", flag: "🇷🇺" },
    { code: 'en', label: "English", flag: "🇬🇧" },
  ];

  // Dynamic header styling: transparent over hero when at top; frosted backdrop-blur on scroll, subpages, or when mobile menu is open
  const isNavSolid = !isTransparent || isScrolled || mobileMenuOpen;

  return (
    <header 
      className={`w-full z-40 transition-all duration-300 ${
        isNavSolid
          ? 'bg-brand-navy/95 backdrop-blur-md text-white shadow-lg py-2'
          : 'bg-gradient-to-b from-black/40 via-black/15 to-transparent text-white py-3'
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-5 xl:px-6">
        <div className="flex min-h-16 sm:min-h-[4.5rem] items-center justify-between gap-3">
          
          {/* Logo & Brand Name */}
          <button
            onClick={() => { onNavigate('home'); setMobileMenuOpen(false); }}
            className="flex shrink-0 items-center gap-2 sm:gap-2.5 group text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-green rounded-xl p-1"
            aria-label="AB Travel Surdo Asosiy sahifa"
          >
            <div className="relative w-11 h-11 sm:w-12 sm:h-12 flex-shrink-0 transition-transform duration-300 group-hover:scale-105">
              <img 
                src="/assets/logo.png" 
                alt="AB Travel Surdo Logo" 
                className="w-full h-full object-contain filter drop-shadow-md"
              />
            </div>
            <div className="flex min-w-0 flex-col">
              <span className="whitespace-nowrap text-base sm:text-lg font-extrabold tracking-wide uppercase leading-tight text-white drop-shadow">
                AB TRAVEL
              </span>
              <span className="whitespace-nowrap text-[11px] sm:text-xs font-black tracking-widest text-brand-green leading-none">
                SURDO
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden 2xl:flex min-w-0 flex-1 items-center justify-center gap-0.5" aria-label="Asosiy navigatsiya">
            {navLinks.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`relative flex shrink-0 items-center gap-1.5 px-2 py-2 text-xs font-medium rounded-xl transition-all duration-200 ${
                    isActive
                      ? 'text-white font-bold bg-white/10'
                      : 'text-white/85 hover:text-white hover:bg-white/10'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <Icon className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-brand-green' : 'text-white/70'}`} />
                  <span className="whitespace-nowrap">{item.label}</span>
                  {isActive && (
                    <span className="absolute bottom-1 left-2 right-2 h-0.5 bg-brand-green rounded-full"></span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Actions: Language Switcher, Accessibility & "Bron qilish" CTA Button */}
          <div className="hidden 2xl:flex shrink-0 items-center gap-2">
            
            {/* Quick High Contrast Toggle */}
            <button
              type="button"
              onClick={toggleHighContrast}
              className={`flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-bold rounded-full border border-white/30 backdrop-blur-sm transition-all focus-visible:outline-white ${
                highContrast ? 'bg-amber-400 text-slate-900 font-extrabold shadow-md' : 'bg-black/25 text-white hover:bg-black/45'
              }`}
              title={t.a11y.highContrast}
              aria-label={t.a11y.highContrast}
              aria-pressed={highContrast}
            >
              <Eye className="w-3.5 h-3.5 text-brand-green" />
              <span className="hidden md:inline">{highContrast ? 'Oddiy' : 'Kontrast'}</span>
            </button>

            {/* Language Selector Dropdown */}
            <div className="relative" ref={langRef}>
              <button
                type="button"
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
              className="flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-bold rounded-full border border-white/30 bg-black/25 text-white hover:bg-black/45 backdrop-blur-sm transition-all focus-visible:outline-white"
                aria-expanded={langDropdownOpen}
                aria-haspopup="true"
                aria-label={t.nav.language}
              >
                <Globe className="w-3.5 h-3.5 text-brand-green" />
                <span className="uppercase">{language}</span>
                <ChevronDown className="w-3 h-3 opacity-75" />
              </button>

              {langDropdownOpen && (
                <div 
                  className="absolute right-0 mt-2 w-40 bg-white rounded-2xl shadow-2xl border border-slate-100 py-2 z-50 text-slate-800 animate-fadeIn"
                  role="menu"
                >
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setLanguage(lang.code);
                        setLangDropdownOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-3.5 py-2 text-xs font-medium text-left hover:bg-slate-50 transition ${
                        language === lang.code ? 'text-brand-blue font-bold bg-blue-50/50' : 'text-slate-700'
                      }`}
                      role="menuitem"
                    >
                      <span className="flex items-center gap-2">
                        <span>{lang.flag}</span>
                        <span>{lang.label}</span>
                      </span>
                      {language === lang.code && (
                        <span className="w-2 h-2 rounded-full bg-brand-green"></span>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Prominent Blue "Bron qilish" Button */}
            <button
              onClick={() => openBooking()}
              className="group flex shrink-0 items-center gap-1.5 whitespace-nowrap bg-brand-blue hover:bg-brand-blue-dark text-white font-bold text-xs px-3.5 py-2.5 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 border border-white/20 focus-visible:outline-brand-blue"
            >
              <span>{t.nav.bookNow}</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          {/* Mobile Menu Button & Quick Lang Switcher */}
          <div className="flex 2xl:hidden shrink-0 items-center gap-2">
            <button
              onClick={() => {
                const nextLang: Language = language === 'uz' ? 'ru' : language === 'ru' ? 'en' : 'uz';
                setLanguage(nextLang);
              }}
              className="px-2.5 py-1 text-xs font-bold rounded-lg bg-white/20 text-white uppercase border border-white/30"
              aria-label="Switch language"
            >
              {language}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-white hover:bg-white/10 transition focus-visible:outline-white"
              aria-label={mobileMenuOpen ? "Menyuni yopish" : "Menyuni ochish"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Accessible Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-brand-navy/98 backdrop-blur-xl text-white border-b border-white/10 px-4 pt-3 pb-6 shadow-2xl animate-fadeIn">
          <nav className="flex flex-col space-y-1">
            {navLinks.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-base font-medium transition ${
                    isActive
                      ? 'bg-brand-blue/30 text-white font-bold border-l-4 border-brand-green'
                      : 'text-white/80 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${isActive ? 'text-brand-green' : 'text-white/60'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="mt-5 pt-4 border-t border-white/10 flex flex-col gap-3">
            <div className="flex items-center justify-between px-2">
              <span className="text-xs font-semibold text-white/70">{t.nav.language}:</span>
              <div className="flex items-center gap-2">
                {languages.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => {
                      setLanguage(l.code);
                    }}
                    className={`px-3 py-1 text-xs rounded-xl font-bold transition ${
                      language === l.code ? 'bg-brand-blue text-white' : 'bg-white/10 text-white/80'
                    }`}
                  >
                    {l.code.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                openBooking();
              }}
              className="w-full flex items-center justify-center gap-2 bg-brand-blue hover:bg-brand-blue-dark text-white font-bold py-3.5 rounded-2xl shadow-lg text-sm mt-2 border border-white/20"
            >
              <span>{t.nav.bookNow}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
