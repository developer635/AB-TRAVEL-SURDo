import React, { useEffect, useMemo, useState } from 'react';
import { Image as ImageIcon, Play, Images, X, Camera } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface GalleryItem {
  id: number;
  original_name: string;
  mime_type: string;
  file_url: string;
  file_category: string;
}

type GalleryFilter = 'all' | 'image' | 'video';

export const GalleryPage: React.FC = () => {
  const { language } = useLanguage();
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<GalleryFilter>('all');
  const [activeImage, setActiveImage] = useState<GalleryItem | null>(null);

  useEffect(() => {
    fetch('/api/media/gallery')
      .then((response) => response.json())
      .then((data) => { if (data.success && Array.isArray(data.media)) setItems(data.media); })
      .catch((error) => console.error('Galereyani yuklashda xatolik:', error))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!activeImage) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveImage(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeImage]);

  const isVideo = (item: GalleryItem) => item.file_category === 'video' || item.mime_type?.startsWith('video/');
  const photosCount = items.filter((item) => !isVideo(item)).length;
  const videosCount = items.length - photosCount;
  const visibleItems = useMemo(
    () => items.filter((item) => filter === 'all' || (filter === 'video' ? isVideo(item) : !isVideo(item))),
    [items, filter],
  );

  const copy = language === 'ru'
    ? {
        eyebrow: 'Моменты наших путешествий', title: 'Фото и видео галерея', intro: 'Настоящие впечатления и яркие моменты наших поездок по Узбекистану.', all: 'Все', photos: 'Фотографии', videos: 'Видео', empty: 'В этой категории пока нет файлов.', loading: 'Загружаем галерею...',
      }
    : language === 'en'
      ? {
          eyebrow: 'Moments from our trips', title: 'Travel photo gallery', intro: 'Real memories and special moments from our journeys across Uzbekistan.', all: 'All media', photos: 'Photos', videos: 'Videos', empty: 'There are no files in this category yet.', loading: 'Loading gallery...',
        }
      : {
          eyebrow: 'Sayohatlarimizdan lavhalar', title: 'Foto va video galereya', intro: 'O‘zbekiston bo‘ylab safarlarimizdan haqiqiy xotiralar va yorqin lahzalar.', all: 'Barchasi', photos: 'Rasmlar', videos: 'Videolar', empty: 'Bu turkumda hozircha fayllar yo‘q.', loading: 'Galereya yuklanmoqda...',
        };

  const filters: { id: GalleryFilter; label: string; count: number; icon: React.ReactNode }[] = [
    { id: 'all', label: copy.all, count: items.length, icon: <Images className="w-4 h-4" /> },
    { id: 'image', label: copy.photos, count: photosCount, icon: <ImageIcon className="w-4 h-4" /> },
    { id: 'video', label: copy.videos, count: videosCount, icon: <Play className="w-4 h-4" /> },
  ];

  return (
    <main className="min-h-screen bg-slate-50 pb-16">
      <header className="relative isolate overflow-hidden bg-[#102B50] text-white">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-brand-blue/70 via-[#102B50] to-[#0b1d36]" />
        <div className="absolute -right-24 -top-32 -z-10 h-96 w-96 rounded-full border border-white/10 sm:h-[30rem] sm:w-[30rem]" />
        <div className="absolute -right-12 -top-20 -z-10 h-72 w-72 rounded-full border border-white/10 sm:h-96 sm:w-96" />
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-emerald-300 backdrop-blur">
              <Camera className="h-4 w-4" />
              <span>{copy.eyebrow}</span>
            </div>
            <h1 className="mt-5 text-3xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">{copy.title}</h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">{copy.intro}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <div className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur">
                <div className="text-xl font-extrabold">{photosCount}</div>
                <div className="text-[11px] text-white/65">{copy.photos}</div>
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur">
                <div className="text-xl font-extrabold">{videosCount}</div>
                <div className="text-[11px] text-white/65">{copy.videos}</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 sm:pt-10 lg:px-8" aria-label={copy.title}>
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-extrabold text-brand-navy sm:text-xl">{language === 'ru' ? 'Все впечатления' : language === 'en' ? 'Explore the moments' : 'Sayohatlardan lavhalar'}</h2>
            <p className="mt-1 text-xs text-slate-500">{visibleItems.length} {language === 'ru' ? 'файлов' : language === 'en' ? 'items' : 'ta fayl'}</p>
          </div>
          <div className="inline-flex w-fit max-w-full flex-wrap gap-1 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-sm">
            {filters.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition sm:px-4 ${filter === item.id ? 'bg-brand-blue text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'}`}
              >
                {item.icon}<span>{item.label}</span><span className={`rounded-full px-1.5 py-0.5 text-[10px] ${filter === item.id ? 'bg-white/20' : 'bg-slate-100'}`}>{item.count}</span>
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="rounded-3xl border border-slate-200 bg-white py-20 text-center text-sm text-slate-500">
            <div className="mx-auto mb-3 h-8 w-8 animate-spin rounded-full border-2 border-brand-blue border-t-transparent" />{copy.loading}
          </div>
        ) : visibleItems.length === 0 ? (
          <div className="rounded-3xl border-2 border-dashed border-slate-300 bg-white px-5 py-20 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-brand-blue"><Images className="h-7 w-7" /></div>
            <p className="mt-4 text-sm font-semibold text-slate-600">{copy.empty}</p>
          </div>
        ) : (
          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4">
            {visibleItems.map((item, index) => {
              const video = isVideo(item);
              const imageShape = index % 7 === 3 ? 'aspect-[3/4]' : index % 5 === 2 ? 'aspect-square' : 'aspect-[4/3]';
              return (
                <article key={item.id} className="group relative mb-4 break-inside-avoid overflow-hidden rounded-2xl bg-slate-200 shadow-sm ring-1 ring-slate-900/5 transition hover:-translate-y-0.5 hover:shadow-xl">
                  {video ? (
                    <div className="relative">
                      <video src={item.file_url} controls preload="metadata" className="block h-auto max-h-[32rem] w-full bg-black" aria-label={item.original_name} />
                      <span className="pointer-events-none absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-black/65 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur"><Play className="h-3 w-3 fill-current" />{copy.videos}</span>
                    </div>
                  ) : (
                    <button type="button" onClick={() => setActiveImage(item)} className={`relative block w-full overflow-hidden ${imageShape}`} aria-label={language === 'en' ? `View ${item.original_name}` : `Rasmni ochish: ${item.original_name}`}>
                      <img src={item.file_url} alt={item.original_name} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]" />
                      <span className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                      <span className="absolute inset-x-0 bottom-0 truncate px-4 pb-4 pt-8 text-left text-xs font-bold text-white opacity-0 transition-opacity group-hover:opacity-100">{item.original_name}</span>
                    </button>
                  )}
                  {video && <div className="truncate px-3.5 py-3 text-xs font-semibold text-slate-700" title={item.original_name}>{item.original_name}</div>}
                </article>
              );
            })}
          </div>
        )}
      </section>

      {activeImage && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-3 backdrop-blur-sm sm:p-8" role="dialog" aria-modal="true" aria-label={activeImage.original_name} onClick={() => setActiveImage(null)}>
          <button type="button" onClick={() => setActiveImage(null)} aria-label="Yopish" className="absolute right-4 top-4 z-10 rounded-full bg-white/15 p-2.5 text-white transition hover:bg-white/25"><X className="h-5 w-5" /></button>
          <figure className="max-h-full max-w-full" onClick={(event) => event.stopPropagation()}>
            <img src={activeImage.file_url} alt={activeImage.original_name} className="mx-auto max-h-[82vh] max-w-full rounded-xl object-contain shadow-2xl" />
            <figcaption className="mt-3 text-center text-sm font-medium text-white/85">{activeImage.original_name}</figcaption>
          </figure>
        </div>
      )}
    </main>
  );
};
