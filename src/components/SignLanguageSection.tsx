import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useAccessibility } from '../context/AccessibilityContext';
import { signDictionaryData, SignWord } from '../data/signDictionaryData';
import { 
  Video, 
  Play, 
  Sparkles, 
  Check, 
  HelpCircle, 
  VolumeX, 
  ArrowRight,
  BookOpen
} from 'lucide-react';

export const SignLanguageSection: React.FC = () => {
  const { t, language } = useLanguage();
  const { openSignVideoModal } = useAccessibility();
  const [selectedWord, setSelectedWord] = useState<SignWord>(signDictionaryData[0]);

  return (
    <section className="py-20 bg-gradient-to-b from-white to-brand-light-bg overflow-hidden" aria-labelledby="sign-hub-title">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-green/10 text-brand-green font-bold text-xs uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.signVideoSection.badge}</span>
          </div>

          <h2 id="sign-hub-title" className="text-3xl sm:text-4xl lg:text-5xl font-black text-brand-navy tracking-tight leading-tight">
            {t.signVideoSection.title}
          </h2>

          <p className="mt-4 text-base sm:text-lg text-slate-600 font-normal leading-relaxed">
            {t.signVideoSection.description}
          </p>
        </div>

        {/* Big Interactive Banner Card */}
        <div className="relative rounded-3xl bg-brand-navy text-white overflow-hidden shadow-soft-xl border border-white/10 mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 p-8 sm:p-12 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-blue/40 text-brand-blue-light text-xs font-semibold">
                <VolumeX className="w-3.5 h-3.5" />
                <span>100% Ovozsiz qulay xizmat kafolatlangan</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold leading-snug">
                {t.signVideoSection.videoTitle}
              </h3>

              <ul className="space-y-3">
                {t.signVideoSection.keyPoints.map((point, index) => (
                  <li key={index} className="flex items-start gap-3 text-sm text-white/90">
                    <div className="w-5 h-5 rounded-full bg-brand-green/20 text-brand-green flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <button
                  onClick={() => openSignVideoModal('intro')}
                  className="flex items-center gap-3 bg-brand-green hover:bg-brand-green-dark text-white font-bold text-sm sm:text-base px-6 py-3.5 rounded-full shadow-lg hover:shadow-xl transition transform hover:-translate-y-0.5 active:translate-y-0"
                >
                  <Play className="w-4 h-4 fill-white" />
                  <span>{t.hero.signLanguagePlay}</span>
                </button>
              </div>
            </div>

            {/* Right Visual Image */}
            <div className="lg:col-span-5 h-72 sm:h-96 lg:h-full relative overflow-hidden bg-slate-800">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80"
                alt="Surdo-gid"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-transparent to-transparent lg:bg-gradient-to-r lg:from-brand-navy lg:via-transparent"></div>
              
              <button
                onClick={() => openSignVideoModal('intro')}
                className="absolute inset-0 flex items-center justify-center group"
                aria-label={t.hero.signLanguagePlay}
              >
                <div className="w-20 h-20 rounded-full bg-white/90 group-hover:bg-white text-brand-navy flex items-center justify-center shadow-2xl transition transform group-hover:scale-110">
                  <Play className="w-8 h-8 fill-brand-navy text-brand-navy ml-1 group-hover:fill-brand-blue" />
                </div>
              </button>
            </div>

          </div>
        </div>

        {/* Mini Dictionary & Interactive Sign Learning Cards */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-100 shadow-soft">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 text-brand-blue text-xs font-bold uppercase tracking-wider mb-1">
                <BookOpen className="w-4 h-4" />
                <span>Lug'at</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-brand-navy">
                {t.signVideoSection.sampleSignsTitle}
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                {t.signVideoSection.sampleSignsDesc}
              </p>
            </div>

            <span className="text-xs text-slate-400">
              Imo-ishorani bilish uchun so'zni tanlang
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Word Chips (Left Col 7) */}
            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {signDictionaryData.map((item) => {
                const isSelected = selectedWord.id === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setSelectedWord(item)}
                    className={`p-3.5 rounded-2xl border text-center transition flex flex-col items-center justify-center gap-2 ${
                      isSelected
                        ? 'border-brand-blue bg-blue-50/70 shadow-sm text-brand-blue'
                        : 'border-slate-200 hover:border-slate-300 text-slate-700 bg-white'
                    }`}
                  >
                    <span className="text-2xl">{item.icon}</span>
                    <span className="text-xs font-bold leading-tight">
                      {item.word[language].split('/')[0]}
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium">
                      {item.category}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Gesture Card Display (Right Col 5) */}
            <div className="lg:col-span-5 p-6 rounded-2xl bg-brand-light-bg border border-slate-200 flex flex-col space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-4xl">{selectedWord.icon}</span>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand-blue text-white">
                  {selectedWord.category}
                </span>
              </div>

              <div>
                <h4 className="text-lg font-black text-brand-navy">
                  {selectedWord.word[language]}
                </h4>
                <p className="text-xs font-semibold text-brand-green mt-1">
                  Imo-ishora harakati:
                </p>
                <p className="text-sm text-slate-700 mt-1 leading-relaxed bg-white p-3.5 rounded-xl border border-slate-200">
                  {selectedWord.gestureDescription[language]}
                </p>
              </div>

              <div className="pt-2 flex items-center justify-between text-xs text-slate-500">
                <span className="flex items-center gap-1">
                  <HelpCircle className="w-3.5 h-3.5" />
                  <span>Surdo-gidlar tomonidan tushuntiriladi</span>
                </span>
                <button
                  onClick={() => openSignVideoModal('intro')}
                  className="font-bold text-brand-blue hover:underline flex items-center gap-1"
                >
                  <span>Video</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
