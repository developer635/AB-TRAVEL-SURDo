import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useHomepageContent } from '../hooks/useHomepageContent';
import { useAccessibility } from '../context/AccessibilityContext';
import { 
  MessageSquare, 
  Send, 
  Phone, 
  MapPin, 
  Clock, 
  CheckCircle2, 
  Sparkles, 
  Video, 
  User, 
  ShieldCheck
} from 'lucide-react';

export const ContactPage: React.FC = () => {
  const { t, language } = useLanguage();
  const homepageContent = useHomepageContent();
  const { openSignVideoModal } = useAccessibility();

  const [name, setName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [preferredApp, setPreferredApp] = useState<'telegram' | 'sms'>('telegram');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contactInfo.trim() || !message.trim()) {
      setError(language === 'uz' ? "Iltimos, barcha maydonlarni to'ldiring" : "Пожалуйста, заполните все поля");
      return;
    }
    setError('');

    try {
      await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer_name: name.trim(),
          contact_info: contactInfo.trim(),
          preferred_channel: preferredApp,
          message: message.trim(),
        }),
      });
    } catch (err) {
      console.error('Contact form submission error:', err);
    }

    setSubmitted(true);
  };

  return (
    <div className="py-12 sm:py-16 bg-brand-light-bg min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-100 text-brand-blue font-bold text-xs uppercase tracking-wider">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>{t.contact.badge}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-brand-navy tracking-tight">
            {t.contact.title}
          </h1>

          <p className="text-sm sm:text-base text-slate-600 font-normal leading-relaxed">
            {t.contact.subtitle}
          </p>

          <div className="pt-2">
            <button
              onClick={() => openSignVideoModal('intro')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-green/10 hover:bg-brand-green/20 text-brand-green font-bold text-xs transition border border-brand-green/20"
            >
              <Video className="w-3.5 h-3.5" />
              <span>{t.hero.signLanguagePlay} (Aloqa haqida)</span>
            </button>
          </div>
        </div>

        {/* 3 Real Contact Channels: Telegram, SMS / Tel, Instagram */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Telegram (@Xaydarov_099) */}
          <a
            href="https://t.me/Xaydarov_099"
            target="_blank"
            rel="noreferrer"
            className="p-6 rounded-3xl bg-white border border-slate-200 shadow-soft hover:shadow-soft-xl hover:border-sky-500 transition flex flex-col justify-between space-y-4 group"
          >
            <div className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-500 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Send className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-brand-navy group-hover:text-sky-600 transition">
                Telegram orqali yozish
              </h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Tezkor yozma javoblar va imo-ishora video maslahatlar
              </p>
            </div>
            <div className="pt-2 text-sm font-bold text-sky-600 flex items-center gap-1">
              <span>@Xaydarov_099</span>
              <span>→</span>
            </div>
          </a>

          {/* SMS & Telefon (+998 91 615 56 99) */}
          <a
            href="tel:+998916155699"
            className="p-6 rounded-3xl bg-white border border-slate-200 shadow-soft hover:shadow-soft-xl hover:border-brand-green transition flex flex-col justify-between space-y-4 group"
          >
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-brand-green flex items-center justify-center group-hover:scale-110 transition-transform">
              <Phone className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-brand-navy group-hover:text-brand-green transition">
                Telefon & SMS
              </h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                To'g'ridan-to'g'ri matnli xabar (SMS) yoki telefon orqali aloqa
              </p>
            </div>
            <div className="pt-2 text-sm font-bold text-brand-green flex items-center gap-1">
              <span>+998 91 615 56 99</span>
              <span>→</span>
            </div>
          </a>

          {/* Instagram (@ab_travel_uz) */}
          <a
            href="https://www.instagram.com/ab_travel_uz/"
            target="_blank"
            rel="noreferrer"
            className="p-6 rounded-3xl bg-white border border-slate-200 shadow-soft hover:shadow-soft-xl hover:border-pink-500 transition flex flex-col justify-between space-y-4 group"
          >
            <div className="w-12 h-12 rounded-2xl bg-pink-50 text-pink-600 flex items-center justify-center group-hover:scale-110 transition-transform">
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-bold text-brand-navy group-hover:text-pink-600 transition">
                Instagram sahifamiz
              </h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Foto-hisobotlar, sayohat videolari va yangiliklar
              </p>
            </div>
            <div className="pt-2 text-sm font-bold text-pink-600 flex items-center gap-1">
              <span>@ab_travel_uz</span>
              <span>→</span>
            </div>
          </a>

        </div>

        {/* Written Inquiry Form & Office Location */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Form (Col 7) */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-soft">
            <div className="mb-6">
              <h2 className="text-xl sm:text-2xl font-black text-brand-navy">
                {t.contact.formTitle}
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                {t.contact.formSubtitle}
              </p>
            </div>

            {submitted ? (
              <div className="py-10 text-center space-y-4 animate-fadeIn">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-brand-green flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-xl font-bold text-brand-navy">
                  {t.contact.sendSuccess}
                </h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  Mutaxassisimiz sizga {preferredApp === 'telegram' ? 'Telegram (@Xaydarov_099)' : 'SMS (+998 91 615 56 99)'} orqali tezda yozma javob yo'llaydi.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setMessage('');
                  }}
                  className="px-5 py-2.5 rounded-full bg-brand-blue text-white text-xs font-bold"
                >
                  Yana xabar yozish
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <div className="p-3 rounded-xl bg-red-50 text-red-600 text-xs font-semibold">
                    {error}
                  </div>
                )}

                <div>
                  <label htmlFor="contact-name" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    {t.contact.nameLabel} *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Masalan: Dilshod"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm font-medium focus:ring-2 focus:ring-brand-blue focus:outline-none"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-info" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    {t.contact.phoneLabel} (Telegram / SMS) *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                    <input
                      id="contact-info"
                      type="text"
                      value={contactInfo}
                      onChange={(e) => setContactInfo(e.target.value)}
                      placeholder="+998 91 615 56 99 yoki @telegram_username"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm font-medium focus:ring-2 focus:ring-brand-blue focus:outline-none"
                      required
                    />
                  </div>
                </div>

                {/* Preferred Messenger: Telegram or SMS */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Qaysi kanalga yozma javob kutasiz?
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setPreferredApp('telegram')}
                      className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition flex items-center justify-center gap-2 ${
                        preferredApp === 'telegram'
                          ? 'border-brand-blue bg-blue-50 text-brand-blue shadow-sm'
                          : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <Send className="w-3.5 h-3.5 text-sky-500" />
                      <span>Telegram (@Xaydarov_099)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreferredApp('sms')}
                      className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition flex items-center justify-center gap-2 ${
                        preferredApp === 'sms'
                          ? 'border-brand-green bg-emerald-50 text-emerald-800 shadow-sm'
                          : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <Phone className="w-3.5 h-3.5 text-brand-green" />
                      <span>SMS (+998 91 615 56 99)</span>
                    </button>
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-msg" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    {t.contact.msgLabel} *
                  </label>
                  <textarea
                    id="contact-msg"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Savolingiz yoki taklifingizni yozing..."
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-medium focus:ring-2 focus:ring-brand-blue focus:outline-none"
                    required
                  ></textarea>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full bg-brand-blue hover:bg-brand-blue-dark text-white font-bold text-sm py-3.5 rounded-xl shadow-md transition"
                  >
                    {t.contact.sendBtn}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Office & Direct Info (Col 5) */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-soft space-y-6">
              
              {/* Direct Telegram Box */}
              <div className="flex items-center gap-3 p-3 rounded-2xl bg-sky-50/60 border border-sky-100">
                <div className="w-10 h-10 rounded-2xl bg-sky-500 text-white flex items-center justify-center flex-shrink-0">
                  <Send className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-500">Telegram administrator:</div>
                  <a 
                    href="https://t.me/Xaydarov_099" 
                    target="_blank" 
                    rel="noreferrer"
                    className="text-sm font-extrabold text-sky-600 hover:underline"
                  >
                    @Xaydarov_099
                  </a>
                </div>
              </div>

              {/* Direct Phone Box */}
              <div className="flex items-center gap-3 p-3 rounded-2xl bg-emerald-50/60 border border-emerald-100">
                <div className="w-10 h-10 rounded-2xl bg-brand-green text-white flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-500">Telefon / SMS:</div>
                  <a 
                    href="tel:+998916155699" 
                    className="text-sm font-extrabold text-emerald-700 hover:underline"
                  >
                    +998 91 615 56 99
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-brand-light-bg flex items-center justify-center text-brand-navy flex-shrink-0">
                  <MapPin className="w-5 h-5 text-brand-green" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-brand-navy">{t.contact.addressTitle}</h3>
                  <p className="text-xs text-slate-600">{homepageContent[language]?.contact?.addressDesc || t.contact.addressDesc}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-brand-light-bg flex items-center justify-center text-brand-navy flex-shrink-0">
                  <Clock className="w-5 h-5 text-brand-blue" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-brand-navy">Ish jadvali</h3>
                  <p className="text-xs text-slate-600">{t.contact.officeHours}</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-brand-light-bg border border-slate-200 text-xs text-slate-700 space-y-2">
                <div className="flex items-center gap-2 font-bold text-brand-green">
                  <ShieldCheck className="w-4 h-4" />
                  <span>To'siqsiz aloqa kafolati</span>
                </div>
                <p className="text-slate-600 leading-relaxed">
                  Barcha savollaringizga Telegram (@Xaydarov_099) va SMS orqali tezkor yozma javob olasiz. Audio qo'ng'iroq majburiyati yo'q.
                </p>
              </div>
            </div>

            {/* Visual Reminder Card */}
            <div className="bg-brand-navy text-white rounded-3xl p-6 border border-white/10 shadow-soft space-y-3">
              <div className="flex items-center gap-2 text-brand-green font-bold text-xs uppercase tracking-wider">
                <Sparkles className="w-4 h-4" />
                <span>Ovozsiz muloqot kafolati</span>
              </div>
              <p className="text-xs text-white/80 leading-relaxed">
                Bizga murojaat qilganingizda, hech qachon "Iltimos, qo'ng'iroq qiling" degan javobni olmaysiz. Barcha savollaringizga matn yoki imo-ishora videosi orqali javob beramiz.
              </p>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
