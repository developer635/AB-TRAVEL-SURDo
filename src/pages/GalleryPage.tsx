import React, { useEffect, useState } from 'react';
import { Image as ImageIcon, Play } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface GalleryItem {
  id: number;
  original_name: string;
  mime_type: string;
  file_url: string;
  file_category: string;
}

export const GalleryPage: React.FC = () => {
  const { language } = useLanguage();
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/media/gallery')
      .then((response) => response.json())
      .then((data) => { if (data.success && Array.isArray(data.media)) setItems(data.media); })
      .catch((error) => console.error('Galereyani yuklashda xatolik:', error))
      .finally(() => setLoading(false));
  }, []);

  const heading = language === 'ru' ? 'Галерея путешествий' : language === 'en' ? 'Travel Gallery' : 'Sayohat galereyasi';
  const intro = language === 'ru'
    ? 'Фотографии и видео наших путешествий.'
    : language === 'en'
      ? 'Photos and videos from our journeys.'
      : 'Sayohatlarimizdan foto va videolar.';
  const emptyMessage = language === 'ru' ? 'Галерея пока пуста.' : language === 'en' ? 'The gallery is empty for now.' : 'Galereya hozircha bo‘sh.';

  return (
    <main className="min-h-screen bg-[#fbfcfd] py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="max-w-3xl mb-9 sm:mb-12">
          <div className="flex items-center gap-2 text-xs font-bold text-brand-green uppercase tracking-wider mb-2">
            <ImageIcon className="w-4 h-4" />
            <span>{language === 'ru' ? 'Наши путешествия' : language === 'en' ? 'Our journeys' : 'Sayohatlarimiz'}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-brand-navy tracking-tight">{heading}</h1>
          <p className="text-sm sm:text-base text-slate-600 mt-3">{intro}</p>
        </header>

        {loading ? (
          <div className="py-16 text-center text-slate-500">{language === 'uz' ? 'Yuklanmoqda...' : language === 'ru' ? 'Загрузка...' : 'Loading...'}</div>
        ) : items.length === 0 ? (
          <div className="py-16 text-center rounded-3xl border border-dashed border-slate-300 bg-white text-slate-500">{emptyMessage}</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {items.map((item) => {
              const isVideo = item.mime_type?.startsWith('video/');
              return (
                <article key={item.id} className="group relative aspect-[4/3] rounded-2xl sm:rounded-3xl overflow-hidden bg-slate-200 shadow-sm">
                  {isVideo ? (
                    <video src={item.file_url} controls preload="metadata" className="w-full h-full object-cover" aria-label={item.original_name} />
                  ) : (
                    <img src={item.file_url} alt={item.original_name} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  )}
                  {isVideo && <div className="absolute top-3 left-3 pointer-events-none inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 text-white text-[10px] font-bold"><Play className="w-3 h-3 fill-current" />{language === 'ru' ? 'Видео' : 'Video'}</div>}
                </article>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
};
