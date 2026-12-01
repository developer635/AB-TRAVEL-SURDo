import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useBooking } from '../context/BookingContext';
import { useAccessibility } from '../context/AccessibilityContext';
import { useHomepageContent } from '../hooks/useHomepageContent';
import { defaultTeamMembers, TeamMember } from '../data/teamMembersData';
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
  const { t, language } = useLanguage();
  const { openBooking } = useBooking();
  const { openSignVideoModal } = useAccessibility();
  const homeContent = useHomepageContent();
  const teamMembers: TeamMember[] = Array.isArray(homeContent.teamMembers) ? homeContent.teamMembers : defaultTeamMembers;
  const teamCount = teamMembers.length;
  const teamGridClass = teamCount === 1
    ? 'grid-cols-1 max-w-xl mx-auto'
    : teamCount === 2
      ? 'grid-cols-1 sm:grid-cols-2 max-w-4xl mx-auto'
      : teamCount === 3
        ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
        : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4';
  const teamCardSize = teamCount === 1 ? 'p-8 sm:p-10' : teamCount > 4 ? 'p-3 sm:p-4' : 'p-5 sm:p-6';
  const teamPhotoSize = teamCount === 1 ? 'w-36 h-36' : teamCount > 4 ? 'w-20 h-20' : 'w-28 h-28';
  const teamCopy = homeContent[language]?.about || {};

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
        {teamCount > 0 && <div className="bg-brand-navy rounded-3xl p-5 sm:p-8 lg:p-12 text-white">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-green">
              {teamCopy.teamTag || t.about.teamTag}
            </span>
            <h2 className="text-2xl sm:text-3xl font-black mt-1">
              {teamCopy.teamTitle || t.about.teamTitle}
            </h2>
            <p className="text-xs sm:text-sm text-white/75 mt-2">
              {teamCopy.teamDescription || t.about.teamDescription}
            </p>
          </div>

          <div className={`grid ${teamGridClass} gap-4 sm:gap-6`}>
            {teamMembers.map((member: TeamMember, i: number) => (
              <div key={member.id || i} className={`bg-white/5 border border-white/10 rounded-2xl ${teamCardSize} text-center space-y-3 sm:space-y-4 hover:bg-white/10 hover:border-brand-green/40 transition-colors`}>
                <img
                  src={member.image}
                  alt={member.name}
                  className={`${teamPhotoSize} rounded-full mx-auto object-cover object-top border-2 border-brand-green shadow-md`}
                />
                <div>
                  <h4 className={`${teamCount === 1 ? 'text-lg sm:text-xl' : teamCount > 4 ? 'text-xs sm:text-sm' : 'text-sm'} font-bold text-white`}>{member.name}</h4>
                  <p className="text-[11px] text-brand-blue-light mt-0.5">{member.role?.[language]}</p>
                  <span className="inline-block mt-2 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-white/10 text-brand-green">
                    {member.experience?.[language]}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>}

      </div>
    </div>
  );
};
