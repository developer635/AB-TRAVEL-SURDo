import React, { useState, useEffect, useRef } from 'react';
import { 
  Image as ImageIcon, 
  Upload, 
  Trash2, 
  Copy, 
  Check, 
  Video, 
  File, 
  ExternalLink,
  Search,
  Filter,
  CheckCircle2
} from 'lucide-react';

export const MediaLibraryPage: React.FC = () => {
  const [mediaList, setMediaList] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [category, setCategory] = useState<'all' | 'image' | 'video'>('all');
  const [isUploading, setIsUploading] = useState(false);
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const fetchMedia = () => {
    setIsLoading(true);
    let url = '/api/media';
    if (category !== 'all') url += `?category=${category}`;

    fetch(url)
      .then(res => res.json())
      .then(data => {
        if (data.success && data.media) {
          setMediaList(data.media);
        }
      })
      .catch(err => console.error(err))
      .finally(() => setIsLoading(false));
  };

  useEffect(() => {
    fetchMedia();
  }, [category]);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    const formData = new FormData();
    formData.append('file', file);
    formData.append('category', file.type.startsWith('video') ? 'video' : 'image');

    setIsUploading(true);
    try {
      const res = await fetch('/api/media/upload', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (data.success) {
        showToast('Fayl muvaffaqiyatli yuklandi!');
        fetchMedia();
      } else {
        alert(data.error || 'Yuklashda xatolik');
      }
    } catch (err: any) {
      alert(err.message || 'Server xatosi');
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleCopyUrl = (id: number, url: string) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Ushbu faylni butunlay o‘chirmoqchimisiz?')) return;
    try {
      const res = await fetch(`/api/media/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        showToast('Fayl o‘chirildi!');
        fetchMedia();
      }
    } catch (err) {
      alert('O‘chirishda xatolik');
    }
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight flex items-center gap-2.5">
            <ImageIcon className="w-6 h-6 text-brand-blue" />
            Media kutubxonasi
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Saytdagi barcha fotosuratlar, surdo-videolar va media fayllarni yuklang va boshqaring.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {toastMessage && (
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>{toastMessage}</span>
            </div>
          )}

          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            accept="image/*,video/*"
            className="hidden"
          />

          <button
            onClick={() => fileInputRef.current?.click()}
            disabled={isUploading}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0875D1] hover:bg-blue-600 text-white font-bold text-xs shadow-md shadow-blue-500/20 transition disabled:opacity-70"
          >
            {isUploading ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : (
              <>
                <Upload className="w-4 h-4" />
                <span>Yangi fayl yuklash</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-sm flex items-center justify-between">
        <div className="flex gap-2">
          {(['all', 'image', 'video'] as const).map(cat => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold capitalize transition ${
                category === cat
                  ? 'bg-[#102B50] text-white shadow'
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {cat === 'all' ? 'Barcha fayllar' : cat === 'image' ? 'Fotosuratlar' : 'Videolar'}
            </button>
          ))}
        </div>
        <div className="text-xs font-bold text-slate-500">
          Jami: <b className="text-slate-800">{mediaList.length}</b> ta fayl
        </div>
      </div>

      {/* Media Grid */}
      {isLoading ? (
        <div className="p-12 text-center text-slate-400">
          <div className="w-8 h-8 border-2 border-brand-blue border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
          <span>Media kutubxona yuklanmoqda...</span>
        </div>
      ) : mediaList.length === 0 ? (
        <div className="bg-white rounded-3xl p-16 text-center border-2 border-dashed border-slate-200">
          <div className="w-12 h-12 rounded-2xl bg-slate-50 text-slate-400 flex items-center justify-center mx-auto mb-3">
            <Upload className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-slate-700 text-sm">Hozircha yuklangan fayllar yo‘q</h3>
          <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
            Turpaketlar, hero banner yoki imo-ishora videolari uchun yangi fayllarni yuklashingiz mumkin.
          </p>
          <button
            onClick={() => fileInputRef.current?.click()}
            className="mt-4 px-4 py-2 rounded-xl bg-brand-blue text-white text-xs font-bold shadow"
          >
            Fayl tanlash
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {mediaList.map(item => {
            const isVideo = item.file_category === 'video' || item.mime_type?.startsWith('video');
            const sizeKb = (item.file_size / 1024).toFixed(0);
            const sizeMb = (item.file_size / (1024 * 1024)).toFixed(1);
            const displaySize = item.file_size > 1024 * 1024 ? `${sizeMb} MB` : `${sizeKb} KB`;

            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden flex flex-col group hover:shadow-md transition"
              >
                <div className="relative h-32 bg-slate-100 flex items-center justify-center overflow-hidden">
                  {isVideo ? (
                    <div className="flex flex-col items-center justify-center text-slate-500">
                      <Video className="w-8 h-8 text-amber-500" />
                      <span className="text-[10px] font-bold mt-1">Video fayl</span>
                    </div>
                  ) : (
                    <img
                      src={item.file_url}
                      alt={item.original_name}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-200"
                    />
                  )}
                  <span className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded bg-black/60 text-white text-[9px] font-mono">
                    {displaySize}
                  </span>
                </div>

                <div className="p-3 flex-1 flex flex-col justify-between">
                  <div className="truncate text-xs font-bold text-slate-800" title={item.original_name}>
                    {item.original_name}
                  </div>
                  <div className="text-[10px] text-slate-400 mt-0.5 truncate font-mono">
                    {item.file_url}
                  </div>

                  <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between">
                    <button
                      onClick={() => handleCopyUrl(item.id, item.file_url)}
                      className="flex items-center gap-1 text-[11px] font-bold text-brand-blue hover:underline"
                    >
                      {copiedId === item.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span className="text-emerald-600">Nusxalandi!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>URL olish</span>
                        </>
                      )}
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="p-1 rounded text-slate-400 hover:text-red-600 transition"
                      title="O‘chirish"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
