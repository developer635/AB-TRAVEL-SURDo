import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useBooking } from '../context/BookingContext';
import { useAccessibility } from '../context/AccessibilityContext';
import { 
  Users, 
  Heart, 
  ShieldCheck, 
  Award, 
  Video, 
  ArrowRight, 
  Sparkles,
  Accessibility,
  MessageCircle,
  Building,
  CheckCircle2
} from 'lucide-react';

export const AboutPage: React.FC = () => {
  const { t } = useLanguage();
  const { openBooking } = useBooking();
  const { openSignVideoModal } = useAccessibility();

  const teamMembers = [
    {
      name: "Dilnoza Rahimova",
      role: "Bosh surdo-tarjimon & Loyiha rahbari",
      experience: "12 yillik tajriba",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
    },
    {
      name: "Bobur Usmonov",
      role: "Tarixiy obidalar bo'yicha surdo-gid",
      experience: "8 yillik tajriba (Samarqand)",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
    },
    {
      name: "Shahnoza Alimova",
      role: "Inklyuziv logistika va xavfsizlik koordinatori",
      experience: "7 yillik tajriba",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80",
    },
    {
      name: "Farhod Karimov",
      role: "To'siqsiz transport va transferlar boshlig'i",
      experience: "10 yillik tajriba",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
    }
  ];

  return (
    <div className="py-12 sm:py-16 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Page Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-green/10 text-brand-green font-bold text-xs uppercase tracking-wider">
              <Users className="w-3.5 h-3.5" />
              <span>{t.about.badge}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-brand-navy tracking-tight leading-tight">
              {t.about.title}
            </h1>

            <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-normal">
              {t.about.p1}
            </p>

            <p className="text-base text-slate-600 leading-relaxed">
              {t.about.p2}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                onClick={() => openBooking()}
                className="flex items-center gap-2 bg-brand-blue hover:bg-brand-blue-dark text-white font-bold text-sm px-6 py-3.5 rounded-full shadow-md transition"
              >
                <span>{t.nav.bookNow}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => openSignVideoModal('intro')}
                className="flex items-center gap-2 bg-brand-light-bg hover:bg-slate-100 text-brand-navy font-bold text-sm px-6 py-3.5 rounded-full border border-slate-200 transition"
              >
                <Video className="w-4 h-4 text-brand-green" />
                <span>{t.hero.signLanguagePlay}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-sm aspect-square rounded-3xl bg-brand-light-bg p-8 flex items-center justify-center border border-slate-100 shadow-soft">
              <img
                src="/assets/logo.png"
                alt="AB Travel Surdo Emblem"
                className="w-full h-full object-contain filter drop-shadow-xl"
              />
            </div>
          </div>

        </div>

        {/* 4 Pillars Grid */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-navy">
              Bizning asosiy tamoyillarimiz
            </h2>
            <p className="text-sm text-slate-500 mt-2">
              Har bir xizmatimiz to'liq ishonchlilik va qulaylik ustiga qurilgan
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.about.features.map((feature, i) => (
              <div 
                key={i} 
                className="p-6 rounded-3xl bg-brand-light-bg border border-slate-200 flex flex-col justify-between space-y-4 hover:shadow-soft transition"
              >
                <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center text-brand-blue font-black text-lg">
                  0{i + 1}
                </div>

                <div>
                  <h3 className="text-base font-bold text-brand-navy">
                    {feature.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                    {feature.desc}
                  </p>
                </div>

                <div className="pt-2 text-brand-green flex items-center gap-1.5 text-xs font-semibold">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Kafolatlangan standart</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certified Team */}
        <div className="bg-brand-navy rounded-3xl p-8 sm:p-12 text-white">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-green">
              Mutaxassislarimiz
            </span>
            <h2 className="text-2xl sm:text-3xl font-black mt-1">
              Malakali surdo-gidlar va yo'l boshlovchilar
            </h2>
            <p className="text-xs sm:text-sm text-white/75 mt-2">
              Bizning barcha surdo-gidlarimiz maxsus xalqaro sertifikatga ega va imo-ishora tilida erkin muloqot qiladi.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-4 text-center space-y-3">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-24 h-24 rounded-full mx-auto object-cover object-top border-2 border-brand-green shadow-md"
                />
                <div>
                  <h4 className="text-sm font-bold text-white">{member.name}</h4>
                  <p className="text-[11px] text-brand-blue-light mt-0.5">{member.role}</p>
                  <span className="inline-block mt-2 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-white/10 text-brand-green">
                    {member.experience}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
