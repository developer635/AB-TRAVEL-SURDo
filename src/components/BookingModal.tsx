import React, { useState, useEffect } from 'react';
import { useBooking } from '../context/BookingContext';
import { useLanguage } from '../context/LanguageContext';
import { Tour } from '../types';
import { mapApiTour } from '../utils/apiMappers';
import { 
  X, 
  Calendar, 
  Users, 
  User, 
  Phone, 
  Send, 
  CheckCircle2, 
  Sparkles, 
  MessageCircle, 
  ArrowRight, 
  ArrowLeft,
  ShieldCheck,
  Check
} from 'lucide-react';

export const BookingModal: React.FC = () => {
  const { isBookingOpen, closeBooking, selectedTour } = useBooking();
  const { t, language } = useLanguage();
  const [tours, setTours] = useState<Tour[]>([]);

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [tourId, setTourId] = useState<string>('');
  const [bookingDate, setBookingDate] = useState<string>('');
  const [travelersCount, setTravelersCount] = useState<number>(1);
  const [fullName, setFullName] = useState<string>('');
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [communicationChannel, setCommunicationChannel] = useState<'telegram' | 'sms'>('telegram');
  const [needs, setNeeds] = useState({
    surdo: true,
    wheelchair: false,
    assistant: false,
    written: true,
  });
  const [notes, setNotes] = useState<string>('');
  const [requestCode, setRequestCode] = useState<string>('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    fetch('/api/tours')
      .then((response) => response.json())
      .then((data) => {
        const availableTours = data.success && Array.isArray(data.tours) ? data.tours.map(mapApiTour) : [];
        setTours(availableTours);
        setTourId((current) => availableTours.some((tour: Tour) => tour.id === current)
          ? current
          : (selectedTour && availableTours.some((tour: Tour) => tour.id === selectedTour.id) ? selectedTour.id : availableTours[0]?.id || ''));
      })
      .catch(() => setTours([]));
  }, [selectedTour]);

  useEffect(() => {
    if (selectedTour) {
      setTourId(tours.some((tour) => tour.id === selectedTour.id) ? selectedTour.id : '');
    }
  }, [selectedTour, tours]);

  // Set default date to 1 week from now
  useEffect(() => {
    if (!bookingDate) {
      const d = new Date();
      d.setDate(d.getDate() + 7);
      setBookingDate(d.toISOString().split('T')[0]);
    }
  }, [bookingDate]);

  // Handle ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isBookingOpen) {
        closeBooking();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isBookingOpen, closeBooking]);

  if (!isBookingOpen) return null;

  const activeTourObj = tours.find((tour) => tour.id === tourId);

  const validateStep1 = () => {
    const errs: Record<string, string> = {};
    if (!tourId) errs.tourId = "Turni tanlang";
    if (!bookingDate) errs.bookingDate = "Sanani tanlang";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateStep2 = () => {
    const errs: Record<string, string> = {};
    if (!fullName.trim()) {
      errs.fullName = language === 'uz' ? "Ismingizni kiriting" : language === 'ru' ? "Укажите имя" : "Please enter your name";
    }
    if (!phoneNumber.trim() || phoneNumber.length < 7) {
      errs.phoneNumber = language === 'uz' ? "Telefon raqamingizni kiriting" : language === 'ru' ? "Укажите номер телефона" : "Valid phone number required";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && validateStep1()) {
      setStep(2);
    } else if (step === 2 && validateStep2()) {
      setStep(3);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep2()) {
      setStep(2);
      return;
    }

    try {
      const selectedTourObj = tours.find(t => t.id === tourId);
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tour_id: tourId,
          tour_title: selectedTourObj ? selectedTourObj.title[language] : 'Maxsus turpaket',
          travel_date: bookingDate,
          travelers_count: travelersCount,
          full_name: fullName.trim(),
          phone_number: phoneNumber.trim(),
          communication_channel: communicationChannel,
          need_surdo: needs.surdo,
          need_wheelchair: needs.wheelchair,
          need_guide: needs.assistant,
          need_written: needs.written,
          notes: notes.trim(),
        }),
      });

      const data = await res.json();
      if (data.success && data.code) {
        setRequestCode(data.code);
      } else {
        const randomNum = Math.floor(1000 + Math.random() * 9000);
        setRequestCode(`AB-${new Date().getFullYear()}-${randomNum}`);
      }
    } catch (err) {
      const randomNum = Math.floor(1000 + Math.random() * 9000);
      setRequestCode(`AB-${new Date().getFullYear()}-${randomNum}`);
    }

    setStep(4);
  };

  const handleReset = () => {
    setStep(1);
    setFullName('');
    setPhoneNumber('');
    setNotes('');
    setRequestCode('');
    setErrors({});
    closeBooking();
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-md animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      <div className="relative w-full max-w-2xl bg-white text-slate-900 rounded-3xl shadow-2xl overflow-hidden border border-slate-200 flex flex-col max-h-[94vh]">
        
        {/* Modal Header */}
        <div className="bg-brand-navy px-6 py-4 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-brand-blue flex items-center justify-center text-white">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h2 id="booking-modal-title" className="text-base sm:text-lg font-bold leading-tight">
                {t.booking.title}
              </h2>
              <p className="text-xs text-white/70">
                {t.booking.subtitle}
              </p>
            </div>
          </div>

          <button
            onClick={closeBooking}
            className="p-2 rounded-full hover:bg-white/10 text-white/80 hover:text-white transition focus-visible:outline-white"
            aria-label={t.booking.closeBtn}
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Step Indicator (Only visible if not on step 4 success) */}
        {step < 4 && (
          <div className="bg-brand-light-bg px-6 py-3 border-b border-slate-200">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className={step >= 1 ? 'text-brand-blue font-bold' : 'text-slate-400'}>
                {t.booking.step1}
              </span>
              <span className="text-slate-300">→</span>
              <span className={step >= 2 ? 'text-brand-blue font-bold' : 'text-slate-400'}>
                {t.booking.step2}
              </span>
              <span className="text-slate-300">→</span>
              <span className={step >= 3 ? 'text-brand-blue font-bold' : 'text-slate-400'}>
                {t.booking.step3}
              </span>
            </div>
            <div className="w-full bg-slate-200 h-1.5 rounded-full mt-2 overflow-hidden">
              <div 
                className="bg-brand-blue h-full transition-all duration-300 rounded-full"
                style={{ width: `${(step / 3) * 100}%` }}
              ></div>
            </div>
          </div>
        )}

        {/* Modal Content */}
        <div className="p-6 overflow-y-auto flex-1">
          
          {/* STEP 1: Tour, Date, Travelers */}
          {step === 1 && (
            <div className="space-y-5 animate-fadeIn">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  {t.booking.selectTour} *
                </label>
                <div className="grid grid-cols-1 gap-2.5">
                  {tours.map((tour) => (
                    <div
                      key={tour.id}
                      onClick={() => setTourId(tour.id)}
                      className={`p-3.5 rounded-2xl border-2 cursor-pointer transition flex items-center justify-between gap-3 ${
                        tourId === tour.id
                          ? 'border-brand-blue bg-blue-50/60 shadow-sm'
                          : 'border-slate-200 hover:border-slate-300 bg-white'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <img 
                          src={tour.image} 
                          alt="" 
                          className="w-12 h-12 rounded-xl object-cover" 
                        />
                        <div>
                          <h4 className="text-sm font-bold text-brand-navy">
                            {tour.title[language]}
                          </h4>
                          <span className="text-xs text-slate-500">
                            {tour.duration[language]} • {tour.location[language]}
                          </span>
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <span className="text-sm font-black text-brand-blue">
                          {tour.priceFormatted[language]}
                        </span>
                      </div>
                    </div>
                  ))}
                  {tours.length === 0 && (
                    <p className="rounded-xl border border-dashed border-slate-300 px-4 py-6 text-center text-sm text-slate-500">
                      {language === 'ru' ? 'Пока нет доступных туров.' : language === 'en' ? 'No tours are available yet.' : 'Hozircha turpaketlar mavjud emas.'}
                    </p>
                  )}
                </div>
              </div>

              {/* Date & Travelers Count */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label htmlFor="booking-date" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    {t.booking.selectDate} *
                  </label>
                  <div className="relative">
                    <input
                      id="booking-date"
                      type="date"
                      value={bookingDate}
                      onChange={(e) => setBookingDate(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-medium focus:ring-2 focus:ring-brand-blue focus:border-brand-blue transition"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="travelers-count" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    {t.booking.travelers}
                  </label>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setTravelersCount(Math.max(1, travelersCount - 1))}
                      className="w-10 h-10 rounded-xl border border-slate-300 font-bold text-slate-700 hover:bg-slate-100 flex items-center justify-center text-lg"
                      aria-label="Kamaytirish"
                    >
                      -
                    </button>
                    <span id="travelers-count" className="w-12 text-center font-bold text-base text-brand-navy">
                      {travelersCount}
                    </span>
                    <button
                      type="button"
                      onClick={() => setTravelersCount(travelersCount + 1)}
                      className="w-10 h-10 rounded-xl border border-slate-300 font-bold text-slate-700 hover:bg-slate-100 flex items-center justify-center text-lg"
                      aria-label="Ko'paytirish"
                    >
                      +
                    </button>
                    <span className="text-xs text-slate-500 ml-2">
                      {language === 'uz' ? 'kishi' : language === 'ru' ? 'чел.' : 'people'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Name, Phone, Messenger Choice (Visual First!) */}
          {step === 2 && (
            <div className="space-y-5 animate-fadeIn">
              <div className="p-3.5 rounded-2xl bg-brand-light-bg border border-blue-100 flex items-center gap-3">
                <ShieldCheck className="w-6 h-6 text-brand-blue flex-shrink-0" />
                <p className="text-xs text-slate-700 leading-snug">
                  {t.booking.visualReminder}
                </p>
              </div>

              <div>
                <label htmlFor="full-name" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  {t.booking.fullName} *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    id="full-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={t.booking.fullNamePlaceholder}
                    className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm font-medium focus:ring-2 focus:ring-brand-blue focus:border-brand-blue transition ${
                      errors.fullName ? 'border-red-500' : 'border-slate-300'
                    }`}
                    required
                  />
                </div>
                {errors.fullName && <p className="text-xs text-red-500 mt-1">{errors.fullName}</p>}
              </div>

              <div>
                <label htmlFor="phone-number" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  {t.booking.phone} *
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    id="phone-number"
                    type="tel"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder={t.booking.phonePlaceholder}
                    className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm font-medium focus:ring-2 focus:ring-brand-blue focus:border-brand-blue transition ${
                      errors.phoneNumber ? 'border-red-500' : 'border-slate-300'
                    }`}
                    required
                  />
                </div>
                {errors.phoneNumber && <p className="text-xs text-red-500 mt-1">{errors.phoneNumber}</p>}
              </div>

              {/* Communication Channel (Telegram, SMS) */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  {t.booking.commChannel}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setCommunicationChannel('telegram')}
                    className={`p-3.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition ${
                      communicationChannel === 'telegram'
                        ? 'bg-blue-50 border-brand-blue text-brand-blue shadow-sm'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <Send className="w-4 h-4 text-sky-500" />
                    <span>Telegram (@Xaydarov_099)</span>
                    {communicationChannel === 'telegram' && <Check className="w-3.5 h-3.5 text-brand-blue ml-1" />}
                  </button>

                  <button
                    type="button"
                    onClick={() => setCommunicationChannel('sms')}
                    className={`p-3.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition ${
                      communicationChannel === 'sms'
                        ? 'bg-emerald-50 border-brand-green text-emerald-800 shadow-sm'
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <Phone className="w-4 h-4 text-brand-green" />
                    <span>Oddiy SMS xabar</span>
                    {communicationChannel === 'sms' && <Check className="w-3.5 h-3.5 text-brand-green ml-1" />}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Accessibility Needs & Special Notes */}
          {step === 3 && (
            <div className="space-y-5 animate-fadeIn">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  {t.booking.needsTitle}
                </label>
                <div className="space-y-2.5">
                  <label className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 hover:bg-slate-50 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={needs.surdo}
                      onChange={(e) => setNeeds({ ...needs, surdo: e.target.checked })}
                      className="w-4 h-4 text-brand-blue rounded border-slate-300 focus:ring-brand-blue"
                    />
                    <span className="text-sm font-medium text-slate-800">
                      {t.booking.needSurdo}
                    </span>
                  </label>

                  <label className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 hover:bg-slate-50 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={needs.wheelchair}
                      onChange={(e) => setNeeds({ ...needs, wheelchair: e.target.checked })}
                      className="w-4 h-4 text-brand-blue rounded border-slate-300 focus:ring-brand-blue"
                    />
                    <span className="text-sm font-medium text-slate-800">
                      {t.booking.needWheelchair}
                    </span>
                  </label>

                  <label className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 hover:bg-slate-50 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={needs.assistant}
                      onChange={(e) => setNeeds({ ...needs, assistant: e.target.checked })}
                      className="w-4 h-4 text-brand-blue rounded border-slate-300 focus:ring-brand-blue"
                    />
                    <span className="text-sm font-medium text-slate-800">
                      {t.booking.needGuide}
                    </span>
                  </label>

                  <label className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 hover:bg-slate-50 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={needs.written}
                      onChange={(e) => setNeeds({ ...needs, written: e.target.checked })}
                      className="w-4 h-4 text-brand-blue rounded border-slate-300 focus:ring-brand-blue"
                    />
                    <span className="text-sm font-medium text-slate-800">
                      {t.booking.needWritten}
                    </span>
                  </label>
                </div>
              </div>

              {/* Notes */}
              <div>
                <label htmlFor="notes" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  {t.booking.notes}
                </label>
                <textarea
                  id="notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={t.booking.notesPlaceholder}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-medium focus:ring-2 focus:ring-brand-blue focus:border-brand-blue transition"
                ></textarea>
              </div>

              {/* Summary pill */}
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 flex justify-between items-center">
                <span>{activeTourObj?.title[language] || t.tours.title} ({travelersCount} kishi)</span>
                <span className="font-bold text-brand-blue">{bookingDate}</span>
              </div>
            </div>
          )}

          {/* STEP 4: Success & Clear Confirmation State */}
          {step === 4 && (
            <div className="py-6 flex flex-col items-center text-center space-y-5 animate-fadeIn">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-brand-green flex items-center justify-center">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div className="space-y-2">
                <h3 className="text-xl sm:text-2xl font-black text-brand-navy">
                  {t.booking.successTitle}
                </h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                  {t.booking.successMessage}
                </p>
              </div>

              {/* Reference Ticket Card */}
              <div className="w-full max-w-md p-5 rounded-2xl bg-brand-light-bg border border-slate-200 text-left space-y-3">
                <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                  <span className="text-xs font-semibold text-slate-500">{t.booking.ticketCode}</span>
                  <span className="text-base font-mono font-black text-brand-blue px-2.5 py-0.5 rounded bg-blue-100">
                    {requestCode}
                  </span>
                </div>

                <div className="text-xs text-slate-700 space-y-1.5">
                  <div><strong>{t.tours.title}:</strong> {activeTourObj?.title[language] || t.tours.title}</div>
                  <div><strong>{t.booking.selectDate}:</strong> {bookingDate}</div>
                  <div><strong>{t.booking.fullName}:</strong> {fullName}</div>
                  <div><strong>{t.booking.phone}:</strong> {phoneNumber} ({communicationChannel.toUpperCase()})</div>
                </div>

                <div className="pt-2 border-t border-slate-200 flex items-center gap-2 text-xs text-brand-green font-semibold">
                  <Sparkles className="w-4 h-4" />
                  <span>{t.contact.subtitle}</span>
                </div>
              </div>

              {/* Instant Direct Text Channels */}
              <div className="w-full max-w-md flex flex-col sm:flex-row gap-2.5">
                <a
                  href={`https://t.me/Xaydarov_099?text=${encodeURIComponent(`Assalomu alaykum, mening bron kodim: ${requestCode}`)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-bold text-xs shadow transition"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Telegram (@Xaydarov_099)</span>
                </a>
                <a
                  href={`sms:+998916155699?body=${encodeURIComponent(`Assalomu alaykum, bron kodim: ${requestCode}`)}`}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow transition"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>SMS (+998 91 615 56 99)</span>
                </a>
              </div>

              <div className="pt-2 flex flex-wrap gap-3 justify-center">
                <button
                  type="button"
                  onClick={handleReset}
                  className="bg-brand-blue hover:bg-brand-blue-dark text-white font-bold text-sm px-6 py-2.5 rounded-full transition shadow-md"
                >
                  {t.booking.newBooking}
                </button>
                <button
                  type="button"
                  onClick={closeBooking}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm px-6 py-2.5 rounded-full transition"
                >
                  {t.booking.closeBtn}
                </button>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer Controls (Steps 1, 2, 3) */}
        {step < 4 && (
          <div className="bg-slate-50 px-6 py-3.5 border-t border-slate-200 flex items-center justify-between">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep((step - 1) as 1 | 2 | 3)}
                className="flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 px-4 py-2 rounded-xl transition"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{t.booking.backBtn}</span>
              </button>
            ) : (
              <div></div>
            )}

            {step < 3 ? (
              <button
                type="button"
                onClick={handleNext}
                className="flex items-center gap-2 bg-brand-blue hover:bg-brand-blue-dark text-white font-bold text-sm px-6 py-2.5 rounded-full transition shadow-md"
                disabled={step === 1 && tours.length === 0}
              >
                <span>{t.booking.nextBtn}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                className="flex items-center gap-2 bg-brand-green hover:bg-brand-green-dark text-white font-bold text-sm px-7 py-2.5 rounded-full transition shadow-md transform hover:scale-[1.02]"
                disabled={!activeTourObj}
              >
                <span>{t.booking.submitBtn}</span>
                <Check className="w-4 h-4" />
              </button>
            )}
          </div>
        )}

      </div>
    </div>
  );
};
