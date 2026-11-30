import React, { useState, useEffect } from 'react';
import { MapPin, Plus, Search, Edit, Trash2, CheckCircle2, X } from 'lucide-react';

export const DestinationsManagerPage: React.FC = () => {
  const [destinations, setDestinations] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const fetchDestinations = () => {
    setIsLoading(true);
    fetch('/api/destinations?all=true')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.destinations) {
          setDestinations(data.destinations);
        }
      })
      .catch(err => console.error(err))
      .finally(() => setIsLoading(false));
  };

  useEffect(() => {
    fetchDestinations();
  }, []);

  const handleOpenCreate = () => {
    setEditingItem({
      name_uz: '',
      name_ru: '',
      name_en: '',
      region_uz: "O'zbekiston",
      region_ru: 'Узбекистан',
      region_en: 'Uzbekistan',
      description_uz: '',
      description_ru: '',
      description_en: '',
      image: '/assets/destinations/dest-khiva.jpg',
      accessible_spots_count: 10,
      rating: 4.95,
      badge_uz: 'UNESCO',
      badge_ru: 'ЮНЕСКО',
      badge_en: 'UNESCO',
      is_published: true,
      display_order: destinations.length + 1,
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (item: any) => {
    setEditingItem({ ...item });
    setIsModalOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Ushbu yo‘nalishni o‘chirmoqchimisiz?')) return;
    try {
      const res = await fetch(`/api/destinations/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        showToast('Yo‘nalish o‘chirildi!');
        fetchDestinations();
      }
    } catch (err) {
      alert('O‘chirishda xatolik');
    }
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem.name_uz) {
      alert('O‘zbekcha nom kiritilishi shart!');
      return;
    }

    setIsSubmitting(true);
    try {
      const isEdit = Boolean(editingItem.id);
      const url = isEdit ? `/api/destinations/${editingItem.id}` : '/api/destinations';
      const method = isEdit ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingItem),
      });

      const data = await res.json();
      if (data.success) {
        setIsModalOpen(false);
        showToast(isEdit ? 'Yo‘nalish yangilandi!' : 'Yangi yo‘nalish qo‘shildi!');
        fetchDestinations();
      } else {
        alert(data.error || 'Xatolik');
      }
    } catch (err: any) {
      alert(err.message || 'Server xatosi');
    } finally {
      setIsSubmitting(false);
    }
  };

  const filtered = destinations.filter(d => 
    d.name_uz?.toLowerCase().includes(search.toLowerCase()) ||
    d.region_uz?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight flex items-center gap-2.5">
            <MapPin className="w-6 h-6 text-brand-blue" />
            Yo‘nalishlar va Shaharlar
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Saytdagi mashhur maskanlar: Xiva, Samarqand, Buxoro, Mo'ynoq va boshqa hududlar boshqaruvi.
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
            <span>Yangi maskan qo‘shish</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-sm flex items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Maskan yoki viloyat nomi..."
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 text-xs focus:border-brand-blue focus:outline-none"
          />
        </div>
        <div className="text-xs font-bold text-slate-500">
          Jami: <b className="text-slate-800">{destinations.length}</b> ta shahar
        </div>
      </div>

      {isLoading ? (
        <div className="p-12 text-center text-slate-400">
          <div className="w-8 h-8 border-2 border-brand-blue border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
          <span>Yuklanmoqda...</span>
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 text-slate-400">
          Yo‘nalishlar topilmadi.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {filtered.map(item => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col group hover:shadow-md transition"
            >
              <div className="h-40 bg-slate-100 relative overflow-hidden">
                <img
                  src={item.image || '/assets/destinations/dest-khiva.jpg'}
                  alt={item.name_uz}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
                {item.badge_uz && (
                  <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-sm text-white text-[10px] font-bold">
                    {item.badge_uz}
                  </span>
                )}
                <div className="absolute bottom-2 left-2.5 text-white font-extrabold text-base drop-shadow">
                  {item.name_uz}
                </div>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-[11px] text-slate-400 font-semibold mb-1">{item.region_uz}</div>
                  <p className="text-xs text-slate-600 line-clamp-2 mb-3">
                    {item.description_uz || 'Tarixiy va to‘siqsiz qulay marshrutlar.'}
                  </p>
                  <div className="text-[11px] font-semibold text-slate-500 flex items-center justify-between">
                    <span>Obyektlar: <b>{item.accessible_spots_count}</b> ta</span>
                    <span>Reyting: ⭐ <b>{item.rating}</b></span>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 mt-4 flex items-center justify-between">
                  <button
                    onClick={() => handleOpenEdit(item)}
                    className="p-1.5 rounded-lg bg-slate-100 hover:bg-brand-blue hover:text-white text-slate-700 text-xs font-semibold transition"
                    title="Tahrirlash"
                  >
                    <Edit className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="p-1.5 rounded-lg bg-red-50 hover:bg-red-500 hover:text-white text-red-600 text-xs font-semibold transition"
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

      {/* Modal */}
      {isModalOpen && editingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
          <div className="relative bg-white rounded-3xl shadow-2xl max-w-xl w-full z-10 overflow-hidden font-sans">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
              <h3 className="font-extrabold text-slate-800 text-base">
                {editingItem.id ? 'Yo‘nalishni tahrirlash' : 'Yangi yo‘nalish qo‘shish'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="p-1 text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Nomi (UZ)</label>
                  <input
                    type="text"
                    value={editingItem.name_uz || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, name_uz: e.target.value })}
                    required
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Nomi (RU)</label>
                  <input
                    type="text"
                    value={editingItem.name_ru || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, name_ru: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Nomi (EN)</label>
                  <input
                    type="text"
                    value={editingItem.name_en || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, name_en: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Viloyat / Hudud (UZ)</label>
                <input
                  type="text"
                  value={editingItem.region_uz || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, region_uz: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Rasm URL manzili</label>
                <input
                  type="text"
                  value={editingItem.image || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, image: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Tavsif (UZ)</label>
                <textarea
                  rows={2}
                  value={editingItem.description_uz || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, description_uz: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                ></textarea>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Qulay obyektlar soni</label>
                  <input
                    type="number"
                    value={editingItem.accessible_spots_count || 5}
                    onChange={(e) => setEditingItem({ ...editingItem, accessible_spots_count: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Belgi (Badge)</label>
                  <input
                    type="text"
                    value={editingItem.badge_uz || ''}
                    onChange={(e) => setEditingItem({ ...editingItem, badge_uz: e.target.value })}
                    placeholder="UNESCO"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                  />
                </div>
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
