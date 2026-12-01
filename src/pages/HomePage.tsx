import React, { useEffect, useState } from 'react';
import { Hero } from '../components/Hero';
import { toursData } from '../data/toursData';
import { destinationsData } from '../data/destinationsData';
import { useLanguage } from '../context/LanguageContext';
import { useBooking } from '../context/BookingContext';
import { PageId } from '../types';
import { useHomepageContent } from '../hooks/useHomepageContent';
import { 
  ArrowRight, 
  MapPin, 
  Clock, 
  Star, 
  ChevronLeft, 
  ChevronRight,
  Calendar,
  CheckSquare,
  Bus,
  Bed,
  ShieldCheck,
  HandMetal,
  Play
} from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
}

interface GalleryMedia {
  id: number;
  original_name: string;
  mime_type: string;
  file_url: string;
  file_category: 'image' | 'video';
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const { t, language } = useLanguage();
  const { openBooking, openTourDetails } = useBooking();
  const [currentTestimonialIndex, setCurrentTestimonialIndex] = useState(0);
  const [galleryMedia, setGalleryMedia] = useState<GalleryMedia[]>([]);
  const homeContent = useHomepageContent();
  const [homeTours, setHomeTours] = useState(toursData);
  const [homeDestinations, setHomeDestinations] = useState(destinationsData);
  const [adminTestimonials, setAdminTestimonials] = useState<any[] | null>(null);

  const pageText = {
    bestTours: { ...t.bestTours, ...homeContent[language]?.bestTours },
    whyUs: { ...t.whyUs, ...homeContent[language]?.whyUs },
    popularDestinations: { ...t.popularDestinations, ...homeContent[language]?.popularDestinations },
    howItWorks: { ...t.howItWorks, ...homeContent[language]?.howItWorks },
    aboutHighlight: { ...t.aboutHighlight, ...homeContent[language]?.aboutHighlight },
    testimonials: { ...t.testimonials, ...homeContent[language]?.testimonials },
    ctaBanner: { ...t.ctaBanner, ...homeContent[language]?.ctaBanner },
  };

  useEffect(() => {
    fetch('/api/tours')
      .then((response) => response.json())
      .then((data) => {
        if (data.success && Array.isArray(data.tours)) {
          setHomeTours(data.tours.map((tour: any) => ({
            id: String(tour.id),
            title: { uz: tour.title_uz, ru: tour.title_ru, en: tour.title_en },
            category: { uz: tour.category_uz, ru: tour.category_ru, en: tour.category_en },
            description: { uz: tour.description_uz, ru: tour.description_ru, en: tour.description_en },
            duration: { uz: tour.duration_uz, ru: tour.duration_ru, en: tour.duration_en },
            location: { uz: tour.location_uz, ru: tour.location_ru, en: tour.location_en },
            price: Number(tour.price),
            priceFormatted: { uz: tour.price_formatted_uz, ru: tour.price_formatted_ru, en: tour.price_formatted_en },
            rating: Number(tour.rating),
            reviewsCount: Number(tour.reviews_count),
            image: tour.image,
            badge: { uz: tour.badge_uz, ru: tour.badge_ru, en: tour.badge_en },
            accessibilityFeatures: {
              surdoGuide: tour.surdo_guide,
              visualAlerts: tour.visual_alerts,
              wheelchairAccessible: tour.wheelchair_accessible,
              subtitlesAvailable: Boolean(tour.sign_video_url),
              easyTransport: tour.easy_transport,
            },
            highlights: { uz: tour.highlights_uz || [], ru: tour.highlights_ru || [], en: tour.highlights_en || [] },
            itinerary: tour.itinerary || [],
            signLanguageVideoAvailable: Boolean(tour.sign_video_url),
          })));
        }
      })
      .catch(() => {});

    fetch('/api/destinations')
      .then((response) => response.json())
      .then((data) => {
        if (data.success && Array.isArray(data.destinations)) {
          setHomeDestinations(data.destinations.map((destination: any) => ({
            id: String(destination.id),
            name: { uz: destination.name_uz, ru: destination.name_ru, en: destination.name_en },
            region: { uz: destination.region_uz, ru: destination.region_ru, en: destination.region_en },
            description: { uz: destination.description_uz, ru: destination.description_ru, en: destination.description_en },
            image: destination.image,
            accessibleSpotsCount: Number(destination.accessible_spots_count),
            rating: Number(destination.rating),
            highlights: { uz: destination.highlights_uz || [], ru: destination.highlights_ru || [], en: destination.highlights_en || [] },
            badge: { uz: destination.badge_uz, ru: destination.badge_ru, en: destination.badge_en },
          })));
        }
      })
      .catch(() => {});

    fetch('/api/testimonials')
      .then((response) => response.json())
      .then((data) => {
        if (data.success && Array.isArray(data.testimonials)) {
          setAdminTestimonials(data.testimonials);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    let isMounted = true;
    fetch('/api/media/gallery')
      .then((response) => response.json())
      .then((data) => {
        if (isMounted && data.success && Array.isArray(data.media)) {
          setGalleryMedia(data.media);
        }
      })
      .catch((error) => console.error('Galereya mediasini yuklashda xatolik:', error));

    return () => { isMounted = false; };
  }, []);

  const testimonials = [
    {
      id: 1,
      quote: t.testimonials.quote,
      author: t.testimonials.author,
      role: language === 'uz' ? 'Sayohatchi' : language === 'ru' ? 'Путешественник' : 'Traveler',
      avatar: "/assets/about/dilnoza-avatar.jpg",
      rating: 5,
    },
    {
      id: 2,
      quote: language === 'uz' 
        ? "Samarqand Registonida surdo-gid bilan sayohat qilish shunchaki ajoyib bo'ldi. Barcha do'stlarimga tavsiya qilaman!" 
        : language === 'ru'
        ? "Экскурсия с сурдогидом по Регистану была великолепной. Огромное спасибо за заботу и комфорт!"
        : "Touring Registan with a licensed sign interpreter was an unforgettable experience. Highly recommended!",
      author: language === 'uz' ? "Jasur Alimov" : language === 'ru' ? "Жасур Алимов" : "Jasur Alimov",
      role: language === 'uz' ? 'Sayohatchi' : language === 'ru' ? 'Путешественник' : 'Traveler',
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
      rating: 5,
    },
    {
      id: 3,
      quote: language === 'uz'
        ? "Buxoroning qadimiy ko'chalari va Labi Hovuzda ovozsiz, sokin dam olish men uchun eng yaxshi xotira bo'lib qoldi."
        : language === 'ru'
        ? "Уютные улочки Бухары и Ляби-Хауз без лишнего шума и звонков. Всё продумано до мелочей!"
        : "Bukhara was completely barrier-free and peaceful. The visual support made our vacation effortless.",
      author: language === 'uz' ? "Nilufar Karimova" : language === 'ru' ? "Нилуфар Каримова" : "Nilufar Karimova",
      role: language === 'uz' ? 'Sayohatchi' : language === 'ru' ? 'Путешественник' : 'Traveler',
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80",
      rating: 5,
    }
  ];

  const displayedTestimonials = adminTestimonials?.length
    ? adminTestimonials.map((item) => ({
        id: item.id,
        quote: item[`quote_${language}`] || item.quote_uz || '',
        author: item.author_name,
        role: language === 'uz' ? 'Sayohatchi' : language === 'ru' ? 'Путешественник' : 'Traveler',
        avatar: item.avatar_url,
        rating: Number(item.rating) || 5,
      }))
    : testimonials;
  const safeTestimonialIndex = currentTestimonialIndex % displayedTestimonials.length;
  const activeTestimonial = displayedTestimonials[safeTestimonialIndex];

  return (
    <div className="space-y-0 bg-white">
      
      {/* 1. HERO SECTION (Exact replica of mockup) */}
      <Hero onNavigate={onNavigate} />

      {/* 2. ENG YAXSHI TURPAKETLAR (BEST TOUR PACKAGES) */}
      <section id="best-tours-section" className="py-14 sm:py-20 bg-white" aria-labelledby="best-tours-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-brand-green uppercase tracking-wider mb-1">
                <span className="w-5 h-0.5 bg-brand-green rounded-full"></span>
                <span>{pageText.bestTours.subBadge}</span>
              </div>
              <h2 id="best-tours-heading" className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-brand-navy tracking-tight">
                {pageText.bestTours.title}
              </h2>
            </div>

            <button
              onClick={() => onNavigate('tours')}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-brand-blue hover:text-brand-blue-dark transition group"
            >
              <span>{pageText.bestTours.viewAll}</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          {/* 3 Tour Cards Grid matching exact mockup layout */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {homeTours.slice(0, 3).map((tour) => (
              <div 
                key={tour.id}
                className="group relative rounded-3xl overflow-hidden aspect-[16/11] sm:aspect-[4/3] bg-slate-900 shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer"
                onClick={() => openTourDetails(tour)}
              >
                {/* Background image */}
                <img
                  src={tour.image}
                  alt={tour.title[language]}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"></div>

                {/* Top Left: Duration Pill */}
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white text-xs font-semibold">
                    <Clock className="w-3.5 h-3.5 text-brand-blue-light" />
                    <span>{tour.duration[language]}</span>
                  </span>
                </div>

                {/* Bottom Content: Title, Location and Price Pill with Arrow */}
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3 text-white">
                  <div>
                    <h3 className="text-base sm:text-lg font-bold leading-tight group-hover:text-brand-blue-light transition-colors">
                      {tour.title[language]}
                    </h3>
                    <div className="flex items-center gap-1.5 text-xs text-white/80 mt-1 font-medium">
                      <MapPin className="w-3.5 h-3.5 text-brand-green" />
                      <span>{tour.location[language]}</span>
                    </div>
                  </div>

                  {/* Price Button with Arrow */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      openBooking(tour);
                    }}
                    className="flex-shrink-0 flex items-center gap-2 bg-white/95 hover:bg-white text-brand-navy px-3.5 py-1.5 rounded-full text-xs font-bold shadow-md hover:shadow-lg transition transform group-hover:scale-105"
                  >
                    <span>{tour.priceFormatted[language]}</span>
                    <div className="w-5 h-5 rounded-full bg-brand-blue text-white flex items-center justify-center">
                      <ArrowRight className="w-3 h-3" />
                    </div>
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 3. NEGA AB TRAVEL SURDO? (WHY AB TRAVEL SURDO?) */}
      <section className="py-8 sm:py-12 bg-white" aria-labelledby="why-us-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl bg-[#f4f7fb] p-8 sm:p-12 overflow-hidden border border-slate-100 shadow-sm">
            
            {/* Outline skyline watermark in background */}
            <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-10 pointer-events-none flex items-center justify-end pr-8">
              <svg viewBox="0 0 200 120" className="w-full h-full text-brand-navy" fill="currentColor">
                <path d="M10,120 L10,80 L20,80 L20,60 L25,50 L30,60 L30,80 L40,80 L40,120 Z M50,120 L50,40 L60,30 L70,40 L70,120 Z M80,120 L80,70 L95,50 L110,70 L110,120 Z M120,120 L120,30 L125,20 L130,30 L130,120 Z M140,120 L140,60 L155,45 L170,60 L170,120 Z" />
              </svg>
            </div>

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              
              {/* Left Column: Heading and Subtitle */}
              <div className="lg:col-span-4 space-y-3">
                <h3 id="why-us-heading" className="text-2xl sm:text-3xl font-black text-brand-navy tracking-tight leading-tight">
                  {pageText.whyUs.titleLine1} <br />
                  {pageText.whyUs.titleLine2}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 font-medium">
                  {pageText.whyUs.subtitle}
                </p>
                <div className="w-10 h-1 bg-brand-green rounded-full pt-0.5"></div>
              </div>

              {/* Right Column: 4 Features */}
              <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-6">
                
                {/* 1. Surdo-gidlar */}
                <div className="flex flex-col items-start space-y-2">
                  <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center text-brand-blue">
                    <HandMetal className="w-6 h-6 text-brand-blue" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-brand-navy leading-tight">
                      {pageText.whyUs.surdoTitle}
                    </h4>
                    <p className="text-[11px] text-slate-500 mt-1 leading-snug">
                      {pageText.whyUs.surdoDesc}
                    </p>
                  </div>
                </div>

                {/* 2. Qulay transport */}
                <div className="flex flex-col items-start space-y-2">
                  <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center text-brand-blue">
                    <Bus className="w-6 h-6 text-brand-blue" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-brand-navy leading-tight">
                      {pageText.whyUs.transportTitle}
                    </h4>
                    <p className="text-[11px] text-slate-500 mt-1 leading-snug">
                      {pageText.whyUs.transportDesc}
                    </p>
                  </div>
                </div>

                {/* 3. Mehmonxona */}
                <div className="flex flex-col items-start space-y-2">
                  <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center text-brand-blue">
                    <Bed className="w-6 h-6 text-brand-blue" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-brand-navy leading-tight">
                      {pageText.whyUs.hotelTitle}
                    </h4>
                    <p className="text-[11px] text-slate-500 mt-1 leading-snug">
                      {pageText.whyUs.hotelDesc}
                    </p>
                  </div>
                </div>

                {/* 4. Maxsus turpaketlar */}
                <div className="flex flex-col items-start space-y-2">
                  <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center text-brand-green">
                    <ShieldCheck className="w-6 h-6 text-brand-green" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-brand-navy leading-tight">
                      {pageText.whyUs.toursTitle}
                    </h4>
                    <p className="text-[11px] text-slate-500 mt-1 leading-snug">
                      {pageText.whyUs.toursDesc}
                    </p>
                  </div>
                </div>

              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 4. MASHHUR MASKANLAR (POPULAR DESTINATIONS - 4 CARDS) */}
      <section className="py-14 sm:py-20 bg-white" aria-labelledby="destinations-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-brand-blue uppercase tracking-wider mb-1">
                <span className="w-5 h-0.5 bg-brand-blue rounded-full"></span>
                <span>{pageText.popularDestinations.subBadge}</span>
              </div>
              <h2 id="destinations-heading" className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-brand-navy tracking-tight">
                {pageText.popularDestinations.title}
              </h2>
            </div>

            <button
              onClick={() => onNavigate('destinations')}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-brand-blue hover:text-brand-blue-dark transition group"
            >
              <span>{pageText.popularDestinations.viewAll}</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          {/* 4 Destination Cards in a row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {homeDestinations.map((dest) => (
              <div
                key={dest.id}
                onClick={() => onNavigate('tours')}
                className="group relative rounded-3xl overflow-hidden aspect-[4/5] bg-slate-900 shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer"
              >
                <img
                  src={dest.image}
                  alt={dest.name[language]}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                {/* Bottom Title and Arrow Button */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                  <h3 className="text-base sm:text-lg font-bold">
                    {dest.name[language]}
                  </h3>
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/90 group-hover:bg-white text-brand-navy flex items-center justify-center transition-transform group-hover:scale-110 shadow">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. SAYOHATNI BOSHLASH JUDA OSON (HOW IT WORKS - 3 STEPS) */}
      <section className="py-12 sm:py-16 bg-[#fbfcfd] border-y border-slate-100" aria-labelledby="how-it-works-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-left mb-10">
            <div className="flex items-center gap-2 text-xs font-bold text-brand-green uppercase tracking-wider mb-1">
              <span className="w-5 h-0.5 bg-brand-green rounded-full"></span>
              <span>{pageText.howItWorks.subBadge}</span>
            </div>
            <h2 id="how-it-works-heading" className="text-2xl sm:text-3xl font-extrabold text-brand-navy tracking-tight">
              {pageText.howItWorks.title}
            </h2>
          </div>

          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            
            {/* 3 Step Icons in Row with Connecting Arrows */}
            <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-4 items-center w-full">
              
              {/* Step 1 */}
              <div className="flex flex-col items-center text-center relative">
                <div className="relative mb-3">
                  <div className="w-16 h-16 rounded-2xl bg-white border-2 border-slate-100 shadow-sm flex items-center justify-center text-brand-blue">
                    <MapPin className="w-7 h-7 text-brand-blue" />
                  </div>
                  <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-brand-blue text-white text-xs font-black flex items-center justify-center shadow">
                    1
                  </span>
                </div>
                <h4 className="text-xs sm:text-sm font-bold text-brand-navy">
                  {pageText.howItWorks.step1Title}
                </h4>
              </div>

              {/* Step 2 */}
              <div className="flex flex-col items-center text-center relative">
                <div className="relative mb-3">
                  <div className="w-16 h-16 rounded-2xl bg-white border-2 border-slate-100 shadow-sm flex items-center justify-center text-brand-blue">
                    <Calendar className="w-7 h-7 text-brand-blue" />
                  </div>
                  <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-brand-blue text-white text-xs font-black flex items-center justify-center shadow">
                    2
                  </span>
                </div>
                <h4 className="text-xs sm:text-sm font-bold text-brand-navy">
                  {pageText.howItWorks.step2Title}
                </h4>
              </div>

              {/* Step 3 */}
              <div className="flex flex-col items-center text-center relative">
                <div className="relative mb-3">
                  <div className="w-16 h-16 rounded-2xl bg-white border-2 border-slate-100 shadow-sm flex items-center justify-center text-brand-blue">
                    <CheckSquare className="w-7 h-7 text-brand-blue" />
                  </div>
                  <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-brand-blue text-white text-xs font-black flex items-center justify-center shadow">
                    3
                  </span>
                </div>
                <h4 className="text-xs sm:text-sm font-bold text-brand-navy">
                  {pageText.howItWorks.step3Title}
                </h4>
              </div>

            </div>

            {/* Right Action: Bron qilish button */}
            <div className="flex-shrink-0">
              <button
                onClick={() => openBooking()}
                className="flex items-center gap-2 bg-brand-blue hover:bg-brand-blue-dark text-white font-bold text-sm px-7 py-3.5 rounded-full shadow-md transition transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>{pageText.howItWorks.ctaBtn}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>
      </section>

      {/* 6. TWO COLUMNS: BIZ HAQIMIZDA (ABOUT US) & MIJOZLAR FIKRI (TESTIMONIALS) */}
      <section className="py-14 sm:py-20 bg-white" aria-label="Biz haqimizda va mijozlar fikri">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            
            {/* Left Column: About Us Highlight with Traveler Photo */}
            <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
              
              {/* Photo of traveler looking at ancient city with Uzbekistan flag */}
              <div className="relative rounded-3xl overflow-hidden aspect-[16/10] bg-slate-900 shadow-md">
                <img
                  src={homeContent.assets?.aboutImageUrl || "/assets/about/traveler-flag.jpg"}
                  alt="Inklyuziv sayohatchi O'zbekistonda"
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <div className="flex items-center gap-2 text-xs font-bold text-brand-green uppercase tracking-wider mb-1">
                  <span className="w-5 h-0.5 bg-brand-green rounded-full"></span>
                  <span>{pageText.aboutHighlight.subBadge}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-brand-navy tracking-tight">
                  {pageText.aboutHighlight.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                  {pageText.aboutHighlight.description}
                </p>

                <div className="pt-3">
                  <button
                    onClick={() => onNavigate('about')}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-brand-blue hover:text-brand-blue-dark transition group"
                  >
                    <span>{pageText.aboutHighlight.readMore}</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </div>

            </div>

            {/* Right Column: Sayohatchilarimiz taassurotlari (Testimonials Card) */}
            <div className="lg:col-span-6 flex flex-col justify-between bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-soft">
              
              <div>
                <div className="flex items-center gap-2 text-xs font-bold text-brand-green uppercase tracking-wider mb-1">
                  <span className="w-5 h-0.5 bg-brand-green rounded-full"></span>
                  <span>{pageText.testimonials.subBadge}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-brand-navy tracking-tight mb-6">
                  {pageText.testimonials.title}
                </h3>

                {/* Testimonial Box */}
                <div className="p-6 rounded-2xl bg-brand-light-bg border border-slate-100 flex items-start gap-4">
                  <img
                    src={activeTestimonial.avatar}
                    alt={activeTestimonial.author}
                    className="w-14 h-14 rounded-full object-cover object-top border-2 border-white shadow flex-shrink-0"
                  />
                  <div className="space-y-2">
                    <p className="text-xs sm:text-sm text-slate-700 italic leading-relaxed">
                      "{activeTestimonial.quote}"
                    </p>
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-brand-navy">
                        {activeTestimonial.author}
                      </h4>
                      <div className="flex items-center gap-1 text-amber-400 mt-0.5">
                        {[...Array(activeTestimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-current" />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Carousel Controls: Arrows and Dots */}
              <div className="flex items-center justify-between pt-6 border-t border-slate-100">
                <button
                  onClick={() => setCurrentTestimonialIndex((prev) => (prev - 1 + displayedTestimonials.length) % displayedTestimonials.length)}
                  className="w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:text-brand-blue hover:border-brand-blue transition"
                  aria-label="Oldingi fikr"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                {/* Pagination Dots */}
                <div className="flex items-center gap-1.5">
                  {displayedTestimonials.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentTestimonialIndex(i)}
                      className={`h-2 rounded-full transition-all ${
                        safeTestimonialIndex === i ? 'w-5 bg-brand-blue' : 'w-2 bg-slate-300'
                      }`}
                      aria-label={`Fikr ${i + 1}`}
                    />
                  ))}
                </div>

                <button
                  onClick={() => setCurrentTestimonialIndex((prev) => (prev + 1) % displayedTestimonials.length)}
                  className="w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:text-brand-blue hover:border-brand-blue transition"
                  aria-label="Keyingi fikr"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 7. GALEREYA: ADMIN YUKLAGAN SAYOHAT FOTO VA VIDEOLARI */}
      {galleryMedia.length > 0 && (
        <section className="py-14 sm:py-20 bg-[#fbfcfd]" aria-labelledby="gallery-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8 sm:mb-10">
              <div className="flex items-center gap-2 text-xs font-bold text-brand-green uppercase tracking-wider mb-1">
                <span className="w-5 h-0.5 bg-brand-green rounded-full"></span>
                <span>{language === 'ru' ? 'Наши путешествия' : language === 'en' ? 'Our journeys' : 'Sayohatlarimiz'}</span>
              </div>
              <h2 id="gallery-heading" className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-brand-navy tracking-tight">
                {language === 'ru' ? 'Галерея' : language === 'en' ? 'Gallery' : 'Galereya'}
              </h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
              {galleryMedia.map((item) => {
                const isVideo = item.file_category === 'video' || item.mime_type?.startsWith('video/');
                return (
                  <div key={item.id} className="group relative aspect-[4/3] rounded-2xl sm:rounded-3xl overflow-hidden bg-slate-200 shadow-sm">
                    {isVideo ? (
                      <>
                        <video
                          src={item.file_url}
                          className="w-full h-full object-cover"
                          controls
                          preload="metadata"
                          aria-label={item.original_name}
                        />
                        <div className="absolute left-3 top-3 pointer-events-none inline-flex items-center gap-1.5 rounded-full bg-black/55 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-sm">
                          <Play className="w-3 h-3 fill-current" />
                          <span>{language === 'ru' ? 'Видео' : language === 'en' ? 'Video' : 'Video'}</span>
                        </div>
                      </>
                    ) : (
                      <img
                        src={item.file_url}
                        alt={item.original_name}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 8. BLUE CTA BANNER: KEYINGI SAYOHATINGIZNI BIZ BILAN BOSHLANG! */}
      <section className="py-6 sm:py-10 bg-white" aria-label="Tezkor bron qilish">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl bg-brand-blue text-white px-6 sm:px-12 py-8 sm:py-10 overflow-hidden shadow-lg flex flex-col sm:flex-row items-center justify-between gap-6">
            
            {/* Globe watermark on left */}
            <div className="absolute -left-10 -bottom-10 w-44 h-44 opacity-15 pointer-events-none">
              <img src="/assets/logo.png" alt="" className="w-full h-full object-contain filter invert" />
            </div>

            {/* Silhouette watermark on right */}
            <div className="absolute right-0 top-0 bottom-0 w-1/4 opacity-15 pointer-events-none flex items-center justify-end pr-6">
              <svg viewBox="0 0 160 80" className="w-full h-full fill-white">
                <path d="M10,80 L10,50 L20,40 L30,50 L30,80 Z M40,80 L40,30 L50,20 L60,30 L60,80 Z M70,80 L70,45 L85,35 L100,45 L100,80 Z" />
              </svg>
            </div>

            <div className="relative z-10 text-center sm:text-left">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold tracking-tight">
                {pageText.ctaBanner.title}
              </h3>
            </div>

            <div className="relative z-10 flex-shrink-0">
              <button
                onClick={() => openBooking()}
                className="flex items-center gap-2 bg-white text-brand-navy hover:bg-slate-100 font-bold text-xs sm:text-sm px-6 py-3 rounded-full shadow-md transition transform hover:scale-105 active:scale-100"
              >
                <span>{pageText.ctaBanner.button}</span>
                <ArrowRight className="w-4 h-4 text-brand-blue" />
              </button>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
};
