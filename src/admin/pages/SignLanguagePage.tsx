import React, { useState, useEffect } from 'react';
import { Video, Plus, Edit, Trash2, CheckCircle2, Clock, X } from 'lucide-react';

export const SignLanguagePage: React.FC = () => {
  const [videos, setVideos] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [editingVideo, setEditingVideo] = useState<any | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const fetchVideos = () => {
    setIsLoading(true);
    fetch('/api/sign-language?all=true')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.videos) {
          setVideos(data.videos);
        }
      })
      .catch(err => console.error(err))
      .finally(() => setIsLoading(false));
  };

  useEffect(() => {
    fetchVideos();
  }, []);

  const handleOpenCreate = () => {
    setEditingVideo({
      title_uz: '',
      title_ru: '',
      title_en: '',
      duration: '01:30',
      captions_uz: '',
      captions_ru: '',
      captions_en: '',
      video_url: '',
      thumbnail_url: '/assets/interpreter.jpg',
      related_section: 'general',
      display_order: videos.length + 1,
      is_published: true,
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (v: any) => {
    setEditingVideo({ ...v });
    setIsModalOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Ushbu imo-ishora videosini o‘chirmoqchimisiz?')) return;
    try {
      const res = await fetch(`/api/sign-language/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setToastMessage('Video o‘chirildi!');
        setTimeout(() => setToastMessage(null), 3000);
        fetchVideos();
      }
    } catch (err) {
      alert('Xatolik');
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingVideo.title_uz) {
      alert('Sarlavhani kiriting!');
      return;
    }

    setIsSubmitting(true);
    try {
      const isEdit = Boolean(editingVideo.id);
      const url = isEdit ? `/api/sign-language/${editingVideo.id}` : '/api/sign-language';
      const method = isEdit ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingVideo),
      });

      const data = await res.json();
      if (data.success) {
        setIsModalOpen(false);
        setToastMessage(isEdit ? 'Video yangilandi!' : 'Yangi video qo‘shildi!');
        setTimeout(() => setToastMessage(null), 3000);
        fetchVideos();
      }
    } catch (err) {
      alert('Xatolik');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight flex items-center gap-2.5">
            <Video className="w-6 h-6 text-brand-blue" />
            Imo-ishora tili videolari
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Eshitishida cheklovi bo‘lgan sayohatchilar uchun surdo-tarjimon videolari va subtitrlarni sozlang.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {toastMessage && (
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>{toastMessage}</span>
            </div>
          )}

          <button
            onClick={handleOpenCreate}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0875D1] hover:bg-blue-600 text-white font-bold text-xs shadow-md shadow-blue-500/20 transition"
          >
            <Plus className="w-4 h-4" />
            <span>Yangi video qo‘shish</span>
          </button>
        </div>
      </div>

      {isLoading ? (
        <div className="p-12 text-center text-slate-400">
          <div className="w-8 h-8 border-2 border-brand-blue border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
          <span>Yuklanmoqda...</span>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map(v => (
            <div key={v.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col group hover:shadow-md transition">
              <div className="h-44 bg-slate-100 relative overflow-hidden flex items-center justify-center">
                <img src={v.thumbnail_url || '/assets/interpreter.jpg'} alt={v.title_uz} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-white/90 text-brand-blue flex items-center justify-center shadow-lg group-hover:scale-110 transition">
                    <Video className="w-5 h-5" />
                  </div>
                </div>
                <span className="absolute bottom-3 right-3 px-2 py-0.5 rounded bg-black/70 text-white text-[10px] font-mono flex items-center gap-1">
                  <Clock className="w-3 h-3 text-emerald-400" />
                  {v.duration}
                </span>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-extrabold text-sm text-slate-800">{v.title_uz}</h3>
                  <p className="text-xs text-slate-500 line-clamp-2 mt-1">
                    {v.captions_uz || 'Subtitrlar mavjud emas.'}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 mt-4 flex items-center justify-between">
                  <span className="text-[10px] uppercase font-bold text-slate-400">
                    Bo‘lim: {v.related_section}
                  </span>
                  <div className="flex gap-1.5">
                    <button
                      onClick={() => handleOpenEdit(v)}
                      className="p-1.5 rounded-lg bg-slate-100 hover:bg-brand-blue hover:text-white text-slate-700 transition"
                    >
                      <Edit className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDelete(v.id)}
                      className="p-1.5 rounded-lg bg-red-50 hover:bg-red-500 hover:text-white text-red-600 transition"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {isModalOpen && editingVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
          <div className="relative bg-white rounded-3xl shadow-2xl max-w-xl w-full z-10 overflow-hidden font-sans">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
              <h3 className="font-extrabold text-slate-800 text-base">
                {editingVideo.id ? 'Videoni tahrirlash' : 'Yangi imo-ishora videosi'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="p-1 text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Video sarlavhasi (UZ)</label>
                <input
                  type="text"
                  value={editingVideo.title_uz || ''}
                  onChange={(e) => setEditingVideo({ ...editingVideo, title_uz: e.target.value })}
                  required
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Davomiyligi (masalan 01:45)</label>
                  <input
                    type="text"
                    value={editingVideo.duration || ''}
                    onChange={(e) => setEditingVideo({ ...editingVideo, duration: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Tegishli bo‘lim</label>
                  <input
                    type="text"
                    value={editingVideo.related_section || 'general'}
                    onChange={(e) => setEditingVideo({ ...editingVideo, related_section: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Subtitr matni (UZ)</label>
                <textarea
                  rows={2}
                  value={editingVideo.captions_uz || ''}
                  onChange={(e) => setEditingVideo({ ...editingVideo, captions_uz: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                ></textarea>
              </div>

              <div className="pt-4 border-t border-slate-200 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-100"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-5 py-2 rounded-xl bg-brand-blue hover:bg-blue-600 text-white text-xs font-bold transition disabled:opacity-70"
                >
                  {isSubmitting ? 'Saqlanmoqda...' : 'Saqlash'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
