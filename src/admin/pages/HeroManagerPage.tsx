import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Save, 
  Send, 
  RotateCcw, 
  Image as ImageIcon, 
  Video, 
  CheckCircle2, 
  Eye, 
  Globe, 
  FileText,
  Sliders,
  Columns,
  Maximize2,
  Clock,
  AlertTriangle
} from 'lucide-react';
import { LiveWebsitePreview } from '../components/LiveWebsitePreview';

export const HeroManagerPage: React.FC = () => {
  const [heroData, setHeroData] = useState<any>(null);
  const [publishedSnapshot, setPublishedSnapshot] = useState<any>(null);
  const [activeLang, setActiveLang] = useState<'uz' | 'ru' | 'en'>('uz');
  const [viewMode, setViewMode] = useState<'split' | 'editor' | 'preview'>('split');
  const [previewVersion, setPreviewVersion] = useState<'draft' | 'published'>('draft');

  const [isLoading, setIsLoading] = useState(true);
  const [isSavingDraft, setIsSavingDraft] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);
  const [toastMessage, setToastMessage] = useState<{ type: 'success' | 'info'; text: string } | null>(null);

  const fetchHeroData = () => {
    setIsLoading(true);
    fetch('/api/hero?preview=draft')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.hero) {
          setHeroData(data.hero);
          if (!data.hero.has_unpublished_changes) {
            setPublishedSnapshot(data.hero);
          }
        }
      })
      .catch(err => console.error(err))
      .finally(() => setIsLoading(false));
  };

  useEffect(() => {
    fetchHeroData();
  }, []);

  const handleChange = (field: string, value: any) => {
    setHeroData((prev: any) => ({
      ...prev,
      [field]: value,
      has_unpublished_changes: true,
    }));
  };

  // 1. Save Draft (Does NOT publish to public visitors)
  const handleSaveDraft = async () => {
    setIsSavingDraft(true);
    try {
      const res = await fetch('/api/hero/draft', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(heroData),
      });
      const data = await res.json();
      if (data.success) {
        setHeroData(data.hero);
        showToast('success', 'Qoralama saqlandi! Yon tomonda preview qilib ko‘ring.');
      } else {
        alert(data.error || 'Qoralamani saqlashda xatolik');
      }
    } catch (err: any) {
      alert(err.message || 'Server xatosi');
    } finally {
      setIsSavingDraft(false);
    }
  };

  // 2. Publish Live to Public Website
  const handlePublish = async () => {
    if (!confirm('Ushbu o‘zgarishlarni ommaga e‘lon qilishni (Publish) tasdiqlaysizmi? Barcha sayt foydalanuvchilariga ko‘rinadi.')) {
      return;
    }

    setIsPublishing(true);
    try {
      const res = await fetch('/api/hero/publish', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(heroData),
      });
      const data = await res.json();
      if (data.success) {
        setHeroData(data.hero);
        setPublishedSnapshot(data.hero);
        showToast('success', 'Muvaffaqiyatli e‘lon qilindi (Published)! Hozir jonli saytda ishlamoqda.');
      } else {
        alert(data.error || 'Publish qilishda xatolik');
      }
    } catch (err: any) {
      alert(err.message || 'Server xatosi');
    } finally {
      setIsPublishing(false);
    }
  };

  // 3. Discard Draft
  const handleDiscardDraft = async () => {
    if (!confirm('Qoralamadagi kiritilgan o‘zgarishlarni bekor qilib, asl e‘lon qilingan holatga qaytmoqchimisiz?')) {
      return;
    }

    try {
      const res = await fetch('/api/hero/discard', { method: 'POST' });
      const data = await res.json();
      if (data.success) {
        setHeroData(data.hero);
        showToast('info', 'Qoralama bekor qilindi va e‘lon qilingan holat tiklandi.');
      }
    } catch (err) {
      alert('Xatolik');
    }
  };

  const showToast = (type: 'success' | 'info', text: string) => {
    setToastMessage({ type, text });
    setTimeout(() => setToastMessage(null), 4000);
  };

  if (isLoading || !heroData) {
    return (
      <div className="p-12 text-center text-slate-400">
        <div className="w-8 h-8 border-2 border-brand-blue border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
        <span>Hero ma‘lumotlari yuklanmoqda...</span>
      </div>
    );
  }

  const hasDraft = Boolean(heroData.has_unpublished_changes);
  const dataForPreview = previewVersion === 'published' && publishedSnapshot ? publishedSnapshot : heroData;

  return (
    <div className="space-y-6 animate-fadeIn pb-12 font-sans">
      
      {/* Top Header & Publication Actions */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h1 className="text-xl sm:text-2xl font-black text-slate-800 tracking-tight flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-brand-blue" />
              <span>Hero Banner: Live Preview & Publish</span>
            </h1>
            {hasDraft ? (
              <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 border border-amber-200 text-xs font-black uppercase tracking-wider flex items-center gap-1.5 animate-pulse">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>Qoralama mavjud (Unpublished Draft)</span>
              </span>
            ) : (
              <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-black uppercase tracking-wider flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Ommaga e‘lon qilingan (Published)</span>
              </span>
            )}
          </div>
          <p className="text-xs text-slate-500">
            Sayt o‘zgarishlarini qoralama sifatida saqlang, yon tomonda jonli tekshiring va tayyor bo‘lganda Publish bosing.
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Toast Message */}
          {toastMessage && (
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200 animate-fadeIn">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>{toastMessage.text}</span>
            </div>
          )}

          {/* View mode switcher */}
          <div className="flex items-center bg-slate-100 p-1 rounded-xl text-xs font-bold text-slate-600 border border-slate-200">
            <button
              onClick={() => setViewMode('split')}
              className={`px-3 py-1.5 rounded-lg transition flex items-center gap-1.5 ${
                viewMode === 'split' ? 'bg-white text-slate-800 shadow' : 'hover:text-slate-800'
              }`}
            >
              <Columns className="w-3.5 h-3.5" />
              <span>Yonma-yon (Split)</span>
            </button>
            <button
              onClick={() => setViewMode('editor')}
              className={`px-3 py-1.5 rounded-lg transition ${
                viewMode === 'editor' ? 'bg-white text-slate-800 shadow' : 'hover:text-slate-800'
              }`}
            >
              Faqat forma
            </button>
            <button
              onClick={() => setViewMode('preview')}
              className={`px-3 py-1.5 rounded-lg transition ${
                viewMode === 'preview' ? 'bg-white text-slate-800 shadow' : 'hover:text-slate-800'
              }`}
            >
              Faqat Preview
            </button>
          </div>

          {/* Discard Draft button if changes exist */}
          {hasDraft && (
            <button
              type="button"
              onClick={handleDiscardDraft}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 font-bold text-xs transition"
              title="Qoralamani bekor qilish"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Bekor qilish</span>
            </button>
          )}

          {/* Save Draft */}
          <button
            type="button"
            onClick={handleSaveDraft}
            disabled={isSavingDraft}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs shadow transition disabled:opacity-70"
          >
            {isSavingDraft ? (
              <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : (
              <>
                <Save className="w-3.5 h-3.5 text-amber-400" />
                <span>Qoralama saqlash (Draft)</span>
              </>
            )}
          </button>

          {/* Publish Button */}
          <button
            type="button"
            onClick={handlePublish}
            disabled={isPublishing}
            className="flex items-center gap-2 px-5 py-2 rounded-xl bg-brand-green hover:bg-emerald-600 text-white font-black text-xs shadow-lg shadow-emerald-950/20 transition transform hover:scale-[1.02] active:scale-95 disabled:opacity-70"
          >
            {isPublishing ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Ommaga e‘lon qilish (Publish)</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Language Switcher & Preview Version Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-3">
        {/* Language Tabs */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-1 flex items-center gap-1.5">
            <Globe className="w-4 h-4 text-slate-400" />
            Til:
          </span>
          {(['uz', 'ru', 'en'] as const).map(lang => (
            <button
              key={lang}
              onClick={() => setActiveLang(lang)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold uppercase transition ${
                activeLang === lang
                  ? 'bg-[#102B50] text-white shadow'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {lang === 'uz' ? "O'zbekcha (UZ)" : lang === 'ru' ? 'Русский (RU)' : 'English (EN)'}
            </button>
          ))}
        </div>

        {/* Preview Version Selector */}
        <div className="flex items-center gap-2 text-xs">
          <span className="text-slate-400 font-semibold">Preview varianti:</span>
          <div className="inline-flex rounded-xl bg-slate-100 p-0.5 border border-slate-200">
            <button
              onClick={() => setPreviewVersion('draft')}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                previewVersion === 'draft' ? 'bg-white text-slate-800 shadow' : 'text-slate-500'
              }`}
            >
              Qoralama (Draft)
            </button>
            <button
              onClick={() => setPreviewVersion('published')}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                previewVersion === 'published' ? 'bg-white text-slate-800 shadow' : 'text-slate-500'
              }`}
            >
              Jonli sayt (Live)
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Layout (Split Screen / Editor / Preview) */}
      <div className={`grid gap-6 ${
        viewMode === 'split' ? 'grid-cols-1 xl:grid-cols-12' : 'grid-cols-1'
      }`}>
        
        {/* Left Column: Form Editor */}
        {(viewMode === 'split' || viewMode === 'editor') && (
          <div className={`${viewMode === 'split' ? 'xl:col-span-6' : 'max-w-4xl mx-auto'} space-y-6`}>
            
            {/* Headlines card */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm space-y-4">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                <FileText className="w-4 h-4 text-brand-blue" />
                Matn sozlamalari ({activeLang.toUpperCase()})
              </h2>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Asosiy sarlavha (Headline)
                </label>
                <input
                  type="text"
                  value={(heroData[`headline_${activeLang}`] || '').replace(/\\n/g, ' ')}
                  onChange={(e) => handleChange(`headline_${activeLang}`, e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold focus:border-brand-blue focus:ring-1 focus:ring-brand-blue/20"
                  placeholder="Sayohat qilish — har bir insonning"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1.5">
                  <span>Yashil rangda ajratiluvchi so‘z (Highlight)</span>
                  <span className="w-2.5 h-2.5 rounded-full bg-[#43B849] inline-block"></span>
                </label>
                <input
                  type="text"
                  value={heroData[`highlight_${activeLang}`] || ''}
                  onChange={(e) => handleChange(`highlight_${activeLang}`, e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-emerald-300 text-sm focus:border-brand-green focus:ring-1 focus:ring-brand-green/20 font-bold text-emerald-800"
                  placeholder="huquqi"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Qisqacha ta‘rif (Description)
                </label>
                <textarea
                  rows={2}
                  value={heroData[`description_${activeLang}`] || ''}
                  onChange={(e) => handleChange(`description_${activeLang}`, e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:border-brand-blue"
                  placeholder="O‘zbekiston bo‘ylab hamma uchun qulay va inklyuziv sayohatlar."
                ></textarea>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Kichik nishon (Badge)</label>
                  <input
                    type="text"
                    value={heroData[`badge_${activeLang}`] || ''}
                    onChange={(e) => handleChange(`badge_${activeLang}`, e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                    placeholder="Inklyuziv turizm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Asosiy tugma (CTA 1)</label>
                  <input
                    type="text"
                    value={heroData[`primary_cta_text_${activeLang}`] || ''}
                    onChange={(e) => handleChange(`primary_cta_text_${activeLang}`, e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                    placeholder="Sayohatlarni ko‘rish"
                  />
                </div>
              </div>
            </div>

            {/* Background Image / Video Settings */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm space-y-4">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-brand-blue" />
                Orqa fon rasmi va Video
              </h2>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleChange('background_type', 'image')}
                  className={`flex items-center justify-center gap-2 p-2.5 rounded-xl border text-xs font-bold transition ${
                    heroData.background_type === 'image'
                      ? 'border-[#0875D1] bg-blue-50/60 text-brand-blue'
                      : 'border-slate-200 text-slate-600'
                  }`}
                >
                  <ImageIcon className="w-4 h-4" />
                  <span>Sifatli rasm</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleChange('background_type', 'video')}
                  className={`flex items-center justify-center gap-2 p-2.5 rounded-xl border text-xs font-bold transition ${
                    heroData.background_type === 'video'
                      ? 'border-[#0875D1] bg-blue-50/60 text-brand-blue'
                      : 'border-slate-200 text-slate-600'
                  }`}
                >
                  <Video className="w-4 h-4" />
                  <span>Video fon</span>
                </button>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Fon rasmi URL manzili
                </label>
                <input
                  type="text"
                  value={heroData.background_image_url || ''}
                  onChange={(e) => handleChange('background_image_url', e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-mono"
                  placeholder="/assets/hero-bg.jpg"
                />
              </div>

              {heroData.background_type === 'video' && (
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Video URL manzili (.mp4)</label>
                    <input
                      type="text"
                      value={heroData.background_video_url || ''}
                      onChange={(e) => handleChange('background_video_url', e.target.value)}
                      placeholder="/uploads/hero-video.mp4"
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs font-mono"
                    />
                  </div>
                  <div className="flex gap-4 text-xs font-semibold text-slate-700">
                    <label className="flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={Boolean(heroData.video_autoplay)}
                        onChange={(e) => handleChange('video_autoplay', e.target.checked)}
                      />
                      <span>Autoplay</span>
                    </label>
                    <label className="flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={Boolean(heroData.video_loop)}
                        onChange={(e) => handleChange('video_loop', e.target.checked)}
                      />
                      <span>Loop</span>
                    </label>
                  </div>
                </div>
              )}
            </div>

            {/* 4 Benefits & Sign Video Toggle */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm space-y-4">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                <Sliders className="w-4 h-4 text-brand-blue" />
                Pastki 4 ta afzallik ({activeLang.toUpperCase()})
              </h2>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">1. Surdo-gidlar</label>
                  <input
                    type="text"
                    value={heroData[`feature_surdo_${activeLang}`] || ''}
                    onChange={(e) => handleChange(`feature_surdo_${activeLang}`, e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">2. Qulay transport</label>
                  <input
                    type="text"
                    value={heroData[`feature_transport_${activeLang}`] || ''}
                    onChange={(e) => handleChange(`feature_transport_${activeLang}`, e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">3. Xavfsiz sayohat</label>
                  <input
                    type="text"
                    value={heroData[`feature_safety_${activeLang}`] || ''}
                    onChange={(e) => handleChange(`feature_safety_${activeLang}`, e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">4. Inklyuziv xizmat</label>
                  <input
                    type="text"
                    value={heroData[`feature_inclusive_${activeLang}`] || ''}
                    onChange={(e) => handleChange(`feature_inclusive_${activeLang}`, e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200"
                  />
                </div>
              </div>

              {/* Sign Language Card Toggle */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-slate-800">Imo-ishora suzuvchi kartochkasi</div>
                  <div className="text-[11px] text-slate-400">Hero bannerdagi surdo-tarjimon video vidjeti</div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(heroData.sign_video_enabled)}
                    onChange={(e) => handleChange('sign_video_enabled', e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-500"></div>
                </label>
              </div>
            </div>

          </div>
        )}

        {/* Right Column: Live Website Preview */}
        {(viewMode === 'split' || viewMode === 'preview') && (
          <div className={`${viewMode === 'split' ? 'xl:col-span-6' : 'w-full'} sticky top-24 self-start`}>
            <LiveWebsitePreview
              heroData={dataForPreview}
              activeLang={activeLang}
              isDraft={previewVersion === 'draft'}
            />
          </div>
        )}

      </div>

    </div>
  );
};
