import React, { useState, useEffect } from 'react';
import { 
  Compass, 
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  Copy, 
  Eye, 
  EyeOff, 
  Check, 
  X, 
  Clock, 
  MapPin, 
  CheckCircle2, 
  AlertCircle,
  Accessibility,
  Languages
} from 'lucide-react';

export const ToursManagerPage: React.FC = () => {
  const [tours, setTours] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [editingTour, setEditingTour] = useState<any | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalTab, setModalTab] = useState<'uz' | 'ru' | 'en' | 'settings'>('uz');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const fetchTours = () => {
    setIsLoading(true);
    fetch('/api/tours?all=true')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.tours) {
          setTours(data.tours);
        }
      })
      .catch(err => console.error(err))
      .finally(() => setIsLoading(false));
  };

  useEffect(() => {
    fetchTours();
  }, []);

  const handleOpenCreate = () => {
    setEditingTour({
      slug: '',
      title_uz: '',
      title_ru: '',
      title_en: '',
      category_uz: 'Tarixiy',
      category_ru: 'Исторический',
      category_en: 'Historical',
      description_uz: '',
      description_ru: '',
      description_en: '',
      duration_uz: '1 kun',
      duration_ru: '1 день',
      duration_en: '1 day',
      location_uz: "O'zbekiston",
      location_ru: 'Узбекистан',
      location_en: 'Uzbekistan',
      price: 1200000,
      price_formatted_uz: "1 200 000 so'm",
      price_formatted_ru: '1 200 000 сум',
      price_formatted_en: '1 200 000 UZS',
      rating: 5.0,
      reviews_count: 12,
      image: '/assets/tours/khiva.jpg',
      badge_uz: 'Maxsus guruh',
      badge_ru: 'Спецгруппа',
      badge_en: 'Special group',
      surdo_guide: true,
      wheelchair_accessible: true,
      visual_alerts: true,
      easy_transport: true,
      highlights_uz: ["Surdo-gid xizmati", "To'siqsiz marshrut"],
      highlights_ru: ["Услуги сурдогида", "Безбарьерный маршрут"],
      highlights_en: ["Sign interpreter", "Accessible route"],
      itinerary: [
        { time: '09:00', title_uz: 'Kutib olish', desc_uz: 'Mehmonxonadan surdo-gid bilan chiqish' },
        { time: '14:00', title_uz: 'Tushlik va ekskursiya', desc_uz: 'Milliy taomlar va diqqatga sazovor joylar' }
      ],
      is_featured: true,
      is_published: true,
      display_order: tours.length + 1,
    });
    setModalTab('uz');
    setIsModalOpen(true);
  };

  const handleOpenEdit = (tour: any) => {
    setEditingTour({ ...tour });
    setModalTab('uz');
    setIsModalOpen(true);
  };

  const handleDuplicate = async (id: number | string) => {
    if (!confirm('Ushbu turpaketdan nusxa ko‘chirilsinmi?')) return;
    try {
      const res = await fetch(`/api/tours/${id}/duplicate`, { method: 'POST' });
      const data = await res.json();
      if (data.success) {
        showToast('Tur muvaffaqiyatli nusxalandi!');
        fetchTours();
      }
    } catch (err) {
      alert('Nusxalashda xatolik');
    }
  };

  const handleDelete = async (id: number | string) => {
    if (!confirm('Haqiqatan ham bu turni o‘chirmoqchimisiz?')) return;
    try {
      const res = await fetch(`/api/tours/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        showToast('Tur o‘chirildi!');
        fetchTours();
      }
    } catch (err) {
      alert('O‘chirishda xatolik');
    }
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleSaveTour = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTour.title_uz) {
      alert('O‘zbekcha sarlavhani kiritish shart!');
      return;
    }

    setIsSubmitting(true);
    try {
      const isEdit = Boolean(editingTour.id);
      const url = isEdit ? `/api/tours/${editingTour.id}` : '/api/tours';
      const method = isEdit ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingTour),
      });

      const data = await res.json();
      if (data.success) {
        setIsModalOpen(false);
        showToast(isEdit ? 'Tur yangilandi!' : 'Yangi tur yaratildi!');
        fetchTours();
      } else {
        alert(data.error || 'Xatolik yuz berdi');
      }
    } catch (err: any) {
      alert(err.message || 'Server xatosi');
    } finally {
      setIsSubmitting(false);
    }
  };

  const filtered = tours.filter(t => 
    t.title_uz?.toLowerCase().includes(search.toLowerCase()) ||
    t.title_ru?.toLowerCase().includes(search.toLowerCase()) ||
    t.location_uz?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight flex items-center gap-2.5">
            <Compass className="w-6 h-6 text-brand-blue" />
            Turpaketlar boshqaruvi
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Saytdagi barcha inklyuziv turlar, narxlar, kunlik dasturlar va surdo-xizmatlarni tahrirlang.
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
            <span>Yangi tur qo‘shish</span>
          </button>
        </div>
      </div>

      {/* Search & Stats Bar */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Tur nomi yoki shahar bo‘yicha izlash..."
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 text-xs focus:border-brand-blue focus:outline-none"
          />
        </div>

        <div className="text-xs font-bold text-slate-500 flex items-center gap-3">
          <span>Jami: <b className="text-slate-800">{tours.length}</b> ta tur</span>
          <span>•</span>
          <span>Faol: <b className="text-emerald-600">{tours.filter(t => t.is_published).length}</b> ta</span>
        </div>
      </div>

      {/* Tours Grid */}
      {isLoading ? (
        <div className="p-12 text-center text-slate-400">
          <div className="w-8 h-8 border-2 border-brand-blue border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
          <span>Turpaketlar yuklanmoqda...</span>
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 text-slate-400">
          Mos keladigan turlar topilmadi.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(tour => (
            <div
              key={tour.id}
              className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden flex flex-col group hover:shadow-md transition"
            >
              {/* Image banner */}
              <div className="relative h-44 bg-slate-100 overflow-hidden">
                <img
                  src={tour.image || '/assets/tours/khiva.jpg'}
                  alt={tour.title_uz}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>

                <div className="absolute top-3 left-3 flex gap-2">
                  <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-sm text-white text-[10px] font-bold flex items-center gap-1">
                    <Clock className="w-3 h-3 text-emerald-400" />
                    {tour.duration_uz}
                  </span>
                  {tour.badge_uz && (
                    <span className="px-2 py-0.5 rounded-full bg-brand-blue text-white text-[10px] font-bold">
                      {tour.badge_uz}
                    </span>
                  )}
                </div>

                <div className="absolute top-3 right-3">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    tour.is_published ? 'bg-emerald-500 text-white' : 'bg-slate-500 text-white'
                  }`}>
                    {tour.is_published ? 'Faol' : 'Qoralama'}
                  </span>
                </div>

                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <div className="text-xs text-slate-300 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-amber-400" />
                    <span>{tour.location_uz}</span>
                  </div>
                  <h3 className="text-base font-extrabold truncate">{tour.title_uz}</h3>
                </div>
              </div>

              {/* Body */}
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="text-slate-400 font-semibold">{tour.category_uz}</span>
                    <span className="font-extrabold text-brand-blue text-sm">
                      {tour.price_formatted_uz || `${Number(tour.price).toLocaleString()} so'm`}
                    </span>
                  </div>

                  <p className="text-xs text-slate-500 line-clamp-2 mb-3">
                    {tour.description_uz || "Maxsus inklyuziv sayohat dasturi."}
                  </p>

                  {/* Accessibility badges */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {tour.surdo_guide && (
                      <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-700 text-[10px] font-bold">
                        🤟 Surdo-gid
                      </span>
                    )}
                    {tour.wheelchair_accessible && (
                      <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                        ♿ To‘siqsiz
                      </span>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => handleOpenEdit(tour)}
                      className="p-2 rounded-lg bg-slate-100 hover:bg-brand-blue hover:text-white text-slate-700 text-xs font-semibold transition"
                      title="Tahrirlash"
                    >
                      <Edit className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDuplicate(tour.id)}
                      className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition"
                      title="Nusxalash"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button
                    onClick={() => handleDelete(tour.id)}
                    className="p-2 rounded-lg bg-red-50 hover:bg-red-500 hover:text-white text-red-600 text-xs font-semibold transition"
                    title="O‘chirish"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Edit / Create Modal */}
      {isModalOpen && editingTour && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
          <div className="relative bg-white rounded-3xl shadow-2xl max-w-3xl w-full max-h-[90vh] flex flex-col z-10 overflow-hidden font-sans">
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
              <div className="flex items-center gap-2.5">
                <Compass className="w-5 h-5 text-brand-blue" />
                <h3 className="font-extrabold text-slate-800 text-base">
                  {editingTour.id ? 'Turni tahrirlash' : 'Yangi turpaket yaratish'}
                </h3>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="p-1 rounded-lg text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Language Tabs */}
            <div className="px-6 pt-3 border-b border-slate-200 flex gap-2 text-xs font-bold">
              <button
                type="button"
                onClick={() => setModalTab('uz')}
                className={`py-2 px-3 border-b-2 transition ${modalTab === 'uz' ? 'border-brand-blue text-brand-blue' : 'border-transparent text-slate-500'}`}
              >
                O‘zbekcha (UZ)
              </button>
              <button
                type="button"
                onClick={() => setModalTab('ru')}
                className={`py-2 px-3 border-b-2 transition ${modalTab === 'ru' ? 'border-brand-blue text-brand-blue' : 'border-transparent text-slate-500'}`}
              >
                Русский (RU)
              </button>
              <button
                type="button"
                onClick={() => setModalTab('en')}
                className={`py-2 px-3 border-b-2 transition ${modalTab === 'en' ? 'border-brand-blue text-brand-blue' : 'border-transparent text-slate-500'}`}
              >
                English (EN)
              </button>
              <button
                type="button"
                onClick={() => setModalTab('settings')}
                className={`py-2 px-3 border-b-2 transition ${modalTab === 'settings' ? 'border-brand-blue text-brand-blue' : 'border-transparent text-slate-500'}`}
              >
                Narx & Inklyuziv parametrlar
              </button>
            </div>

            {/* Modal Body */}
            <form onSubmit={handleSaveTour} className="flex-1 overflow-y-auto p-6 space-y-4">
              {modalTab === 'uz' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Tur nomi (UZ)</label>
                    <input
                      type="text"
                      value={editingTour.title_uz || ''}
                      onChange={(e) => setEditingTour({ ...editingTour, title_uz: e.target.value })}
                      placeholder="Xiva va Ichan-Qal'a"
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm font-semibold"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Kategoriya (UZ)</label>
                      <input
                        type="text"
                        value={editingTour.category_uz || ''}
                        onChange={(e) => setEditingTour({ ...editingTour, category_uz: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Davomiyligi (UZ)</label>
                      <input
                        type="text"
                        value={editingTour.duration_uz || ''}
                        onChange={(e) => setEditingTour({ ...editingTour, duration_uz: e.target.value })}
                        placeholder="1 kun"
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Manzil (UZ)</label>
                    <input
                      type="text"
                      value={editingTour.location_uz || ''}
                      onChange={(e) => setEditingTour({ ...editingTour, location_uz: e.target.value })}
                      placeholder="Xiva"
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">To‘liq tavsif (UZ)</label>
                    <textarea
                      rows={3}
                      value={editingTour.description_uz || ''}
                      onChange={(e) => setEditingTour({ ...editingTour, description_uz: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs"
                    ></textarea>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Belgi / Badge (UZ)</label>
                    <input
                      type="text"
                      value={editingTour.badge_uz || ''}
                      onChange={(e) => setEditingTour({ ...editingTour, badge_uz: e.target.value })}
                      placeholder="Surdo-gid bilan"
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                    />
                  </div>
                </div>
              )}

              {modalTab === 'ru' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Название тура (RU)</label>
                    <input
                      type="text"
                      value={editingTour.title_ru || ''}
                      onChange={(e) => setEditingTour({ ...editingTour, title_ru: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm font-semibold"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Категория (RU)</label>
                      <input
                        type="text"
                        value={editingTour.category_ru || ''}
                        onChange={(e) => setEditingTour({ ...editingTour, category_ru: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Длительность (RU)</label>
                      <input
                        type="text"
                        value={editingTour.duration_ru || ''}
                        onChange={(e) => setEditingTour({ ...editingTour, duration_ru: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Локация (RU)</label>
                    <input
                      type="text"
                      value={editingTour.location_ru || ''}
                      onChange={(e) => setEditingTour({ ...editingTour, location_ru: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Описание (RU)</label>
                    <textarea
                      rows={3}
                      value={editingTour.description_ru || ''}
                      onChange={(e) => setEditingTour({ ...editingTour, description_ru: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs"
                    ></textarea>
                  </div>
                </div>
              )}

              {modalTab === 'en' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Tour Title (EN)</label>
                    <input
                      type="text"
                      value={editingTour.title_en || ''}
                      onChange={(e) => setEditingTour({ ...editingTour, title_en: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm font-semibold"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Category (EN)</label>
                      <input
                        type="text"
                        value={editingTour.category_en || ''}
                        onChange={(e) => setEditingTour({ ...editingTour, category_en: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Duration (EN)</label>
                      <input
                        type="text"
                        value={editingTour.duration_en || ''}
                        onChange={(e) => setEditingTour({ ...editingTour, duration_en: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Location (EN)</label>
                    <input
                      type="text"
                      value={editingTour.location_en || ''}
                      onChange={(e) => setEditingTour({ ...editingTour, location_en: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Description (EN)</label>
                    <textarea
                      rows={3}
                      value={editingTour.description_en || ''}
                      onChange={(e) => setEditingTour({ ...editingTour, description_en: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs"
                    ></textarea>
                  </div>
                </div>
              )}

              {modalTab === 'settings' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Narx (raqamda, so‘m)</label>
                      <input
                        type="number"
                        value={editingTour.price || 0}
                        onChange={(e) => setEditingTour({ ...editingTour, price: Number(e.target.value) })}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Formatlangan narx (UZ)</label>
                      <input
                        type="text"
                        value={editingTour.price_formatted_uz || ''}
                        onChange={(e) => setEditingTour({ ...editingTour, price_formatted_uz: e.target.value })}
                        placeholder="1 200 000 so'm"
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Rasm URL manzili</label>
                    <input
                      type="text"
                      value={editingTour.image || ''}
                      onChange={(e) => setEditingTour({ ...editingTour, image: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-mono"
                    />
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
                    <div className="text-xs font-bold text-slate-700 mb-1 uppercase tracking-wide">
                      Inklyuziv imkoniyatlar (Accessibility)
                    </div>
                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <label className="flex items-center gap-2 cursor-pointer font-medium text-slate-700">
                        <input
                          type="checkbox"
                          checked={Boolean(editingTour.surdo_guide)}
                          onChange={(e) => setEditingTour({ ...editingTour, surdo_guide: e.target.checked })}
                          className="rounded text-brand-blue"
                        />
                        <span>Surdo-gid biriktirilgan</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer font-medium text-slate-700">
                        <input
                          type="checkbox"
                          checked={Boolean(editingTour.wheelchair_accessible)}
                          onChange={(e) => setEditingTour({ ...editingTour, wheelchair_accessible: e.target.checked })}
                          className="rounded text-brand-blue"
                        />
                        <span>Aravachada harakatlanish imkoni</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer font-medium text-slate-700">
                        <input
                          type="checkbox"
                          checked={Boolean(editingTour.visual_alerts)}
                          onChange={(e) => setEditingTour({ ...editingTour, visual_alerts: e.target.checked })}
                          className="rounded text-brand-blue"
                        />
                        <span>Vizual ogohlantirishlar</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer font-medium text-slate-700">
                        <input
                          type="checkbox"
                          checked={Boolean(editingTour.easy_transport)}
                          onChange={(e) => setEditingTour({ ...editingTour, easy_transport: e.target.checked })}
                          className="rounded text-brand-blue"
                        />
                        <span>Maxsus qulay transport</span>
                      </label>
                    </div>
                  </div>

                  <div className="flex items-center gap-6 pt-2">
                    <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-slate-700">
                      <input
                        type="checkbox"
                        checked={Boolean(editingTour.is_published)}
                        onChange={(e) => setEditingTour({ ...editingTour, is_published: e.target.checked })}
                        className="rounded text-brand-blue w-4 h-4"
                      />
                      <span>Veb-saytda ko‘rsatilsin (Aktiv)</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-slate-700">
                      <input
                        type="checkbox"
                        checked={Boolean(editingTour.is_featured)}
                        onChange={(e) => setEditingTour({ ...editingTour, is_featured: e.target.checked })}
                        className="rounded text-brand-blue w-4 h-4"
                      />
                      <span>Eng yaxshi turlar ro‘yxatida (Featured)</span>
                    </label>
                  </div>
                </div>
              )}

              {/* Modal Footer */}
              <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-100 transition"
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-5 py-2 rounded-xl bg-brand-blue hover:bg-blue-600 text-white text-xs font-bold shadow-md shadow-blue-500/20 transition disabled:opacity-70"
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
