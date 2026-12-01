import React, { useState, useEffect } from 'react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { AccessibilityProvider, useAccessibility } from './context/AccessibilityContext';
import { BookingProvider, useBooking } from './context/BookingContext';
import { Navbar } from './components/Navbar';
import { AccessibilityBar } from './components/AccessibilityBar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ToursPage } from './pages/ToursPage';
import { DestinationsPage } from './pages/DestinationsPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { GalleryPage } from './pages/GalleryPage';
import { SignLanguageVideoModal } from './components/SignLanguageVideoModal';
import { BookingModal } from './components/BookingModal';
import { TourDetailsModal } from './components/TourDetailsModal';
import { PageId } from './types';
import { Video, Calendar } from 'lucide-react';
import { AdminApp } from './admin/AdminApp';

const MainLayout: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const { openSignVideoModal } = useAccessibility();
  const { openBooking } = useBooking();
  const { t } = useLanguage();

  // Scroll to top on page navigation
  const handleNavigate = (page: PageId) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800 font-sans selection:bg-brand-blue selection:text-white">
      
      {/* Sticky Main Navbar: seamlessly overlays hero at the top, transitions to frosted glass on scroll */}
      <div className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        currentPage === 'home' ? '-mb-20 sm:-mb-24' : ''
      }`}>
        <Navbar 
          currentPage={currentPage} 
          onNavigate={handleNavigate}
          isTransparent={currentPage === 'home'}
        />
      </div>

      {/* Page Content */}
      <main className="flex-1" id="main-content" tabIndex={-1}>
        {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
        {currentPage === 'tours' && <ToursPage />}
        {currentPage === 'destinations' && <DestinationsPage onNavigate={handleNavigate} />}
        {currentPage === 'gallery' && <GalleryPage />}
        {currentPage === 'about' && <AboutPage />}
        {currentPage === 'contact' && <ContactPage />}
      </main>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Global Interactive Modals */}
      <SignLanguageVideoModal />
      <BookingModal />
      <TourDetailsModal />

      {/* Floating Quick Action Button: Sign Language Video Assistant */}
      <aside aria-label="Tezkor imo-ishora tugmasi" className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
        <button
          onClick={() => openSignVideoModal('intro')}
          className="group flex items-center gap-2.5 bg-brand-navy hover:bg-slate-900 text-white p-3 sm:px-4 sm:py-3 rounded-full shadow-2xl border-2 border-brand-green transition-all duration-300 transform hover:scale-105 active:scale-95 focus-visible:outline-brand-green"
          title={t.hero.signLanguagePlay}
          aria-label={t.hero.signLanguageBadge}
        >
          <div className="relative">
            <Video className="w-5 h-5 text-brand-green" />
            <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-brand-green animate-ping"></span>
          </div>
          <span className="hidden sm:inline text-xs font-extrabold tracking-wide">
            {t.hero.signLanguageBadge}
          </span>
        </button>

        {/* Mobile Floating Booking Button */}
        <button
          onClick={() => openBooking()}
          className="sm:hidden flex items-center justify-center w-12 h-12 bg-brand-blue hover:bg-brand-blue-dark text-white rounded-full shadow-2xl border-2 border-white transition transform active:scale-90"
          aria-label={t.nav.bookNow}
        >
          <Calendar className="w-5 h-5" />
        </button>
      </aside>

    </div>
  );
};

export const App: React.FC = () => {
  const [isAdminRoute, setIsAdminRoute] = useState(() => {
    return window.location.pathname.startsWith('/admin');
  });

  useEffect(() => {
    const handlePopState = () => {
      setIsAdminRoute(window.location.pathname.startsWith('/admin'));
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleExitAdmin = () => {
    window.history.pushState({}, '', '/');
    setIsAdminRoute(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (isAdminRoute) {
    return <AdminApp onExitAdmin={handleExitAdmin} />;
  }

  return (
    <LanguageProvider>
      <AccessibilityProvider>
        <BookingProvider>
          <MainLayout />
        </BookingProvider>
      </AccessibilityProvider>
    </LanguageProvider>
  );
};

export default App;
