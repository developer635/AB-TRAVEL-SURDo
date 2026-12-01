import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Image as ImageIcon, LoaderCircle, Trash2, Upload, Video } from 'lucide-react';

interface GalleryItem {
  id: number;
  original_name: string;
  mime_type: string;
  file_size: number;
  file_url: string;
  file_category: string;
}

export const GalleryManagerPage: React.FC = () => {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [toast, setToast] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const loadItems = () => {
    fetch('/api/media/gallery')
      .then((response) => response.json())
      .then((data) => { if (data.success && Array.isArray(data.media)) setItems(data.media); })
      .catch((error) => console.error('Galereya fayllarini yuklashda xatolik:', error))
      .finally(() => setLoading(false));
  };

  useEffect(() => { loadItems(); }, []);

  const handleUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    if (!files.length) return;
    setUploading(true);
    try {
      for (const file of files) {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('category', 'gallery');
        const response = await fetch('/api/media/upload', { method: 'POST', body: formData });
        const data = await response.json();
        if (!response.ok || !data.success) throw new Error(data.error || `${file.name} yuklanmadi`);
      }
      setToast(`${files.length} ta fayl galereyaga qo‘shildi`);
      loadItems();
      setTimeout(() => setToast(''), 3500);
    } catch (error: any) {
      alert(error.message || 'Fayllarni yuklashda xatolik');
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  const handleDelete = async (item: GalleryItem) => {
    if (!confirm(`“${item.original_name}” faylini galereyadan o‘chirasizmi?`)) return;
    try {
      const response = await fetch(`/api/media/${item.id}`, { method: 'DELETE' });
      const data = await response.json();
      if (!response.ok || !data.success) throw new Error(data.error || 'Fayl o‘chirilmadi');
      loadItems();
    } catch (error: any) {
      alert(error.message || 'Faylni o‘chirishda xatolik');
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight flex items-center gap-2.5"><ImageIcon className="w-6 h-6 text-brand-blue" />Galereya boshqaruvi</h1>
          <p className="text-xs text-slate-500 mt-1">Kompyuteringizdan rasm va videolarni yuklang. Ular saytdagi Galereya sahifasida va bosh sahifada ko‘rinadi.</p>
        </div>
        <div className="flex items-center gap-3">
          {toast && <span className="text-xs text-emerald-700 font-bold flex items-center gap-1"><CheckCircle2 className="w-4 h-4" />{toast}</span>}
          <input ref={inputRef} type="file" accept="image/*,video/*" multiple className="hidden" onChange={handleUpload} />
          <button type="button" onClick={() => inputRef.current?.click()} disabled={uploading} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-blue text-white text-xs font-bold shadow disabled:opacity-60">
            {uploading ? <LoaderCircle className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
            {uploading ? 'Yuklanmoqda...' : 'Kompyuterdan yuklash'}
          </button>
        </div>
      </header>

      <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4 text-xs text-blue-900">
        Bir nechta faylni bir vaqtda tanlash mumkin. Rasm va video fayllar doimiy saqlash uchun media omboriga yuklanadi.
      </div>

      {loading ? (
        <div className="p-12 text-center text-slate-400">Galereya yuklanmoqda...</div>
      ) : items.length === 0 ? (
        <div className="bg-white rounded-3xl p-14 text-center border-2 border-dashed border-slate-200">
          <div className="w-12 h-12 rounded-2xl bg-slate-50 text-slate-400 flex items-center justify-center mx-auto mb-3"><Upload className="w-6 h-6" /></div>
          <h2 className="font-bold text-slate-700 text-sm">Galereyada fayl yo‘q</h2>
          <p className="text-xs text-slate-400 mt-1">Sayohat rasmlari yoki videolarini kompyuteringizdan yuklang.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {items.map((item) => {
            const video = item.mime_type?.startsWith('video/');
            return (
              <article key={item.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm group">
                <div className="relative aspect-[4/3] bg-slate-100">
                  {video ? <video src={item.file_url} controls preload="metadata" className="w-full h-full object-cover" /> : <img src={item.file_url} alt={item.original_name} className="w-full h-full object-cover" />}
                  <span className="absolute top-2 left-2 inline-flex items-center gap-1 rounded-full bg-black/60 text-white px-2 py-1 text-[10px] font-bold">{video ? <Video className="w-3 h-3" /> : <ImageIcon className="w-3 h-3" />}{video ? 'Video' : 'Rasm'}</span>
                </div>
                <div className="p-3 flex items-center justify-between gap-2">
                  <span className="truncate text-xs font-semibold text-slate-700" title={item.original_name}>{item.original_name}</span>
                  <button type="button" onClick={() => handleDelete(item)} aria-label={`${item.original_name} faylini o‘chirish`} className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50"><Trash2 className="w-4 h-4" /></button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
