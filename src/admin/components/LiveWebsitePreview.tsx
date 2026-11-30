import React, { useState } from 'react';
import { Monitor, Tablet, Smartphone, ExternalLink, Play, ArrowRight, UserCheck, Bus, ShieldCheck, HeartHandshake, Eye } from 'lucide-react';

interface LiveWebsitePreviewProps {
  heroData: any;
  activeLang: 'uz' | 'ru' | 'en';
  isDraft?: boolean;
}

export const LiveWebsitePreview: React.FC<LiveWebsitePreviewProps> = ({
  heroData,
  activeLang,
  isDraft = true,
}) => {
  const [viewport, setViewport] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');

  const headline = (heroData[`headline_${activeLang}`] || '').replace(/\\n/g, ' ');
  const highlight = heroData[`highlight_${activeLang}`] || '';
  const desc = heroData[`description_${activeLang}`] || '';
  const badge = heroData[`badge_${activeLang}`] || 'Inklyuziv turizm';
  const primaryCta = heroData[`primary_cta_text_${activeLang}`] || 'Sayohatlarni ko‘rish';
  const secondaryCta = heroData[`secondary_cta_text_${activeLang}`] || 'Bron qilish';
  const bgImg = heroData.background_image_url || '/assets/hero-bg.jpg';
  const isVideo = heroData.background_type === 'video' && heroData.background_video_url;

  const featureSurdo = heroData[`feature_surdo_${activeLang}`] || 'Surdo-gidlar';
  const featureTransport = heroData[`feature_transport_${activeLang}`] || 'Qulay transport';
  const featureSafety = heroData[`feature_safety_${activeLang}`] || 'Xavfsiz sayohat';
  const featureInclusive = heroData[`feature_inclusive_${activeLang}`] || 'Inklyuziv xizmat';

  const containerStyles = {
    desktop: 'w-full max-w-full',
    tablet: 'w-[768px] mx-auto shadow-2xl border-x-4 border-slate-700 rounded-3xl overflow-hidden',
    mobile: 'w-[390px] mx-auto shadow-2xl border-4 border-slate-700 rounded-[40px] overflow-hidden',
  }[viewport];

  return (
    <div className="bg-slate-900 rounded-3xl border border-slate-800 p-4 flex flex-col h-full overflow-hidden shadow-2xl">
      {/* Viewport Control Bar */}
      <div className="flex flex-wrap items-center justify-between pb-3 mb-3 border-b border-slate-800 gap-3 text-xs">
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 font-bold text-[11px]">
            <Eye className="w-3.5 h-3.5 text-brand-blue" />
            <span>Jonli sayt ko‘rinishi</span>
          </span>
          {isDraft ? (
            <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[10px] font-bold">
              Qoralama (Draft)
            </span>
          ) : (
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-bold">
              Jonli (Published)
            </span>
          )}
        </div>

        {/* Device Switcher */}
        <div className="flex items-center gap-1 bg-slate-800/80 p-1 rounded-xl border border-slate-700">
          <button
            type="button"
            onClick={() => setViewport('desktop')}
            className={`p-1.5 rounded-lg transition ${
              viewport === 'desktop' ? 'bg-[#0875D1] text-white shadow' : 'text-slate-400 hover:text-white'
            }`}
            title="Desktop (100%)"
          >
            <Monitor className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setViewport('tablet')}
            className={`p-1.5 rounded-lg transition ${
              viewport === 'tablet' ? 'bg-[#0875D1] text-white shadow' : 'text-slate-400 hover:text-white'
            }`}
            title="Planshet (768px)"
          >
            <Tablet className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setViewport('mobile')}
            className={`p-1.5 rounded-lg transition ${
              viewport === 'mobile' ? 'bg-[#0875D1] text-white shadow' : 'text-slate-400 hover:text-white'
            }`}
            title="Mobil (390px)"
          >
            <Smartphone className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Frame Container */}
      <div className="flex-1 overflow-y-auto flex items-start justify-center p-1 bg-slate-950/40 rounded-2xl">
        <div className={`transition-all duration-300 relative ${containerStyles}`}>
          
          {/* Simulated Web Viewport */}
          <div className="relative min-h-[520px] rounded-2xl overflow-hidden bg-[#102B50] text-white flex flex-col justify-between p-6 sm:p-8">
            
            {/* Background Image or Video */}
            <div className="absolute inset-0 z-0">
              {isVideo ? (
                <video
                  src={heroData.background_video_url}
                  poster={heroData.video_poster_url || bgImg}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="w-full h-full object-cover"
                />
              ) : (
                <img
                  src={bgImg}
                  alt="Hero fon"
                  className="w-full h-full object-cover object-center filter brightness-[1.02] contrast-[1.04] saturate-[1.06]"
                />
              )}
              {/* Overlays */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#0b1d36]/65 via-[#0b1d36]/25 to-transparent"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b1d36]/40 via-transparent to-black/10"></div>
            </div>

            {/* Top Simulated Navbar */}
            <div className="relative z-10 flex items-center justify-between pb-4 border-b border-white/10">
              <div className="flex items-center gap-2">
                <img src="/assets/logo.png" alt="Logo" className="w-7 h-7 object-contain" />
                <span className="font-extrabold text-xs tracking-wider uppercase">AB TRAVEL SURDO</span>
              </div>
              <div className="flex items-center gap-2 text-[10px]">
                <span className="px-2 py-0.5 rounded-full bg-white/10 font-bold uppercase">{activeLang}</span>
                <span className="px-3 py-1 rounded-full bg-brand-blue font-bold text-white shadow">
                  Bron qilish
                </span>
              </div>
            </div>

            {/* Center Content */}
            <div className="relative z-10 py-6 my-auto max-w-xl space-y-4">
              {/* Badge */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white text-[11px] font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-green"></span>
                <span>{badge}</span>
              </div>

              {/* Headline */}
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight drop-shadow-md">
                {headline}{' '}
                <span className="text-[#43B849] underline decoration-[#43B849]/40">{highlight}</span>
              </h1>

              {/* Description */}
              <p className="text-xs sm:text-sm text-slate-200 line-clamp-3 leading-relaxed drop-shadow">
                {desc}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-2.5 pt-1">
                <div className="flex items-center gap-2 bg-white text-slate-900 font-bold text-xs px-4 py-2 rounded-full shadow">
                  <Play className="w-3 h-3 fill-current text-brand-blue" />
                  <span>{primaryCta}</span>
                </div>
                <div className="flex items-center gap-1.5 bg-black/40 border border-white/30 text-white font-bold text-xs px-4 py-2 rounded-full backdrop-blur-sm">
                  <span>{secondaryCta}</span>
                  <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            </div>

            {/* Sign Language Floating Card Simulation */}
            {heroData.sign_video_enabled && (
              <div className="absolute right-4 top-20 hidden md:flex flex-col items-center p-2 rounded-2xl bg-slate-900/80 backdrop-blur-md border border-white/20 shadow-xl w-32 text-center z-10">
                <div className="w-full h-24 rounded-xl overflow-hidden relative bg-slate-950">
                  <video
                    src="/assets/surdo-guide.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                    <div className="w-7 h-7 rounded-full bg-white/90 text-brand-blue flex items-center justify-center shadow">
                      <Play className="w-3 h-3 fill-current ml-0.5" />
                    </div>
                  </div>
                </div>
                <span className="text-[10px] font-bold text-white mt-1.5">
                  {heroData.sign_video_title_uz || 'Imo-ishora tili'}
                </span>
              </div>
            )}

            {/* Bottom 4 Creative Benefits Cards */}
            <div className="relative z-10 pt-4 grid grid-cols-2 sm:grid-cols-4 gap-2 text-[10px]">
              <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-900/60 backdrop-blur-md border border-white/15">
                <div className="w-6 h-6 rounded-lg bg-emerald-500/20 text-brand-green flex items-center justify-center shrink-0">
                  <UserCheck className="w-3.5 h-3.5" />
                </div>
                <span className="font-bold text-white truncate">{featureSurdo}</span>
              </div>
              <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-900/60 backdrop-blur-md border border-white/15">
                <div className="w-6 h-6 rounded-lg bg-sky-500/20 text-sky-400 flex items-center justify-center shrink-0">
                  <Bus className="w-3.5 h-3.5" />
                </div>
                <span className="font-bold text-white truncate">{featureTransport}</span>
              </div>
              <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-900/60 backdrop-blur-md border border-white/15">
                <div className="w-6 h-6 rounded-lg bg-teal-500/20 text-teal-400 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-3.5 h-3.5" />
                </div>
                <span className="font-bold text-white truncate">{featureSafety}</span>
              </div>
              <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-900/60 backdrop-blur-md border border-white/15">
                <div className="w-6 h-6 rounded-lg bg-amber-500/20 text-amber-300 flex items-center justify-center shrink-0">
                  <HeartHandshake className="w-3.5 h-3.5" />
                </div>
                <span className="font-bold text-white truncate">{featureInclusive}</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};
