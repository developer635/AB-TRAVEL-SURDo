import React, { useState, useEffect } from 'react';
import { MessageSquareQuote, Plus, Edit, Trash2, CheckCircle2, Star, X } from 'lucide-react';

export const TestimonialsManagerPage: React.FC = () => {
  const [items, setItems] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [editingItem, setEditingItem] = useState<any | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const fetchItems = () => {
    setIsLoading(true);
    fetch('/api/testimonials?all=true')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.testimonials) {
          setItems(data.testimonials);
        }
      })
      .catch(err => console.error(err))
      .finally(() => setIsLoading(false));
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleOpenCreate = () => {
    setEditingItem({
      author_name: '',
      quote_uz: '',
      quote_ru: '',
      quote_en: '',
      avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
      rating: 5,
      is_featured: true,
      is_published: true,
      display_order: items.length + 1,
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (item: any) => {
    setEditingItem({ ...item });
    setIsModalOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Ushbu fikrni o‘chirmoqchimisiz?')) return;
    try {
      const res = await fetch(`/api/testimonials/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setToastMessage('Fikr o‘chirildi!');
        setTimeout(() => setToastMessage(null), 3000);
        fetchItems();
      }
    } catch (err) {
      alert('Xatolik');
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem.author_name || !editingItem.quote_uz) {
      alert('Ism va fikr matnini kiriting!');
      return;
    }

    setIsSubmitting(true);
    try {
      const isEdit = Boolean(editingItem.id);
      const url = isEdit ? `/api/testimonials/${editingItem.id}` : '/api/testimonials';
      const method = isEdit ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingItem),
      });

      const data = await res.json();
      if (data.success) {
        setIsModalOpen(false);
        setToastMessage(isEdit ? 'Fikr yangilandi!' : 'Yangi fikr qo‘shildi!');
        setTimeout(() => setToastMessage(null), 3000);
        fetchItems();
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
            <MessageSquareQuote className="w-6 h-6 text-brand-blue" />
            Sayohatchilarimiz fikrlari (Testimonials)
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Bosh sahifadagi karuselda chiqadigan mijozlarning ijobiy taassurotlari.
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
            <span>Yangi fikr qo‘shish</span>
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
          {items.map(t => (
            <div key={t.id} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <img src={t.avatar_url} alt={t.author_name} className="w-10 h-10 rounded-full object-cover border" />
                  <div>
                    <h4 className="font-extrabold text-slate-800 text-sm">{t.author_name}</h4>
                    <div className="flex text-amber-400 text-xs">
                      {[...Array(t.rating || 5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                  </div>
                </div>

                <p className="text-xs text-slate-600 italic">
                  "{t.quote_uz}"
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 mt-4 flex justify-end gap-2">
                <button
                  onClick={() => handleOpenEdit(t)}
                  className="p-1.5 rounded-lg bg-slate-100 hover:bg-brand-blue hover:text-white text-slate-700 transition"
                >
                  <Edit className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleDelete(t.id)}
                  className="p-1.5 rounded-lg bg-red-50 hover:bg-red-500 hover:text-white text-red-600 transition"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {isModalOpen && editingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
          <div className="relative bg-white rounded-3xl shadow-2xl max-w-lg w-full z-10 overflow-hidden font-sans">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
              <h3 className="font-extrabold text-slate-800 text-base">Fikrni tahrirlash</h3>
              <button onClick={() => setIsModalOpen(false)} className="p-1 text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Mijoz ismi</label>
                <input
                  type="text"
                  value={editingItem.author_name || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, author_name: e.target.value })}
                  required
                  placeholder="Dilnoza Raximova"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Avatar foto URL</label>
                <input
                  type="text"
                  value={editingItem.avatar_url || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, avatar_url: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Fikr matni (UZ)</label>
                <textarea
                  rows={3}
                  value={editingItem.quote_uz || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, quote_uz: e.target.value })}
                  required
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
                  className="px-5 py-2 rounded-xl bg-brand-blue hover:bg-blue-600 text-white text-xs font-bold transition"
                >
                  Saqlash
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
