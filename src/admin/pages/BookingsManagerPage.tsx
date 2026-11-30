import React, { useState, useEffect } from 'react';
import { 
  CalendarCheck, 
  Search, 
  Download, 
  Filter, 
  Clock, 
  CheckCircle, 
  PhoneCall, 
  XCircle, 
  MessageSquare, 
  Eye, 
  Trash2, 
  Save, 
  X,
  User,
  Phone,
  Calendar,
  Users,
  AlertCircle
} from 'lucide-react';

export const BookingsManagerPage: React.FC = () => {
  const [bookings, setBookings] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [selectedBooking, setSelectedBooking] = useState<any | null>(null);
  const [internalNotes, setInternalNotes] = useState('');
  const [isUpdating, setIsUpdating] = useState(false);

  const fetchBookings = () => {
    setIsLoading(true);
    let url = `/api/bookings?status=${statusFilter}`;
    if (search) url += `&search=${encodeURIComponent(search)}`;

    fetch(url)
      .then(res => res.json())
      .then(data => {
        if (data.success && data.bookings) {
          setBookings(data.bookings);
        }
      })
      .catch(err => console.error(err))
      .finally(() => setIsLoading(false));
  };

  useEffect(() => {
    fetchBookings();
  }, [statusFilter, search]);

  const handleOpenDetails = (b: any) => {
    setSelectedBooking(b);
    setInternalNotes(b.internal_notes || '');
  };

  const handleUpdateStatus = async (newStatus: string) => {
    if (!selectedBooking) return;
    setIsUpdating(true);
    try {
      const res = await fetch(`/api/bookings/${selectedBooking.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus, internal_notes: internalNotes }),
      });
      const data = await res.json();
      if (data.success) {
        setSelectedBooking((prev: any) => ({ ...prev, status: newStatus, internal_notes: internalNotes }));
        fetchBookings();
      }
    } catch (err) {
      alert('Holatni o‘zgartirishda xatolik');
    } finally {
      setIsUpdating(false);
    }
  };

  const handleSaveNotes = async () => {
    if (!selectedBooking) return;
    setIsUpdating(true);
    try {
      const res = await fetch(`/api/bookings/${selectedBooking.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ internal_notes: internalNotes }),
      });
      const data = await res.json();
      if (data.success) {
        alert('Izoh saqlandi!');
        fetchBookings();
      }
    } catch (err) {
      alert('Xatolik');
    } finally {
      setIsUpdating(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Haqiqatan ham ushbu buyurtmani o‘chirmoqchimisiz?')) return;
    try {
      const res = await fetch(`/api/bookings/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setSelectedBooking(null);
        fetchBookings();
      }
    } catch (err) {
      alert('O‘chirishda xatolik');
    }
  };

  const statusBadges: Record<string, { bg: string; text: string; label: string }> = {
    new: { bg: 'bg-amber-100', text: 'text-amber-800', label: 'Yangi' },
    contacted: { bg: 'bg-blue-100', text: 'text-blue-800', label: 'Bog‘lanildi' },
    confirmed: { bg: 'bg-emerald-100', text: 'text-emerald-800', label: 'Tasdiqlandi' },
    cancelled: { bg: 'bg-rose-100', text: 'text-rose-800', label: 'Bekor qilindi' },
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight flex items-center gap-2.5">
            <CalendarCheck className="w-6 h-6 text-brand-blue" />
            Bronlar va Buyurtmalar boshqaruvi
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Sayohatchilar tomonidan yuborilgan barcha arizalar, maxsus talablar va bron maqomi.
          </p>
        </div>

        <a
          href="/api/bookings/export/csv"
          download
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs shadow-sm transition"
        >
          <Download className="w-4 h-4 text-brand-blue" />
          <span>CSV yuklab olish (Eksport)</span>
        </a>
      </div>

      {/* Tabs & Search Filter */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex flex-wrap gap-1.5 w-full md:w-auto">
          {[
            { id: 'all', label: 'Barchasi' },
            { id: 'new', label: 'Yangi', dot: 'bg-amber-500' },
            { id: 'contacted', label: 'Bog‘lanildi', dot: 'bg-blue-500' },
            { id: 'confirmed', label: 'Tasdiqlangan', dot: 'bg-emerald-500' },
            { id: 'cancelled', label: 'Bekor qilingan', dot: 'bg-rose-500' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setStatusFilter(tab.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                statusFilter === tab.id
                  ? 'bg-[#102B50] text-white shadow'
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {tab.dot && <span className={`w-1.5 h-1.5 rounded-full ${tab.dot}`}></span>}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Kod, ism yoki telefon..."
            className="w-full pl-9 pr-4 py-1.5 rounded-xl border border-slate-200 text-xs focus:border-brand-blue focus:outline-none"
          />
        </div>
      </div>

      {/* Bookings Table */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider">
                <th className="py-3 px-4">Kod</th>
                <th className="py-3 px-4">Mijoz</th>
                <th className="py-3 px-4">Turpaket</th>
                <th className="py-3 px-4">Sana / Kishilar</th>
                <th className="py-3 px-4">Maxsus talablar</th>
                <th className="py-3 px-4">Aloqa kanali</th>
                <th className="py-3 px-4">Holati</th>
                <th className="py-3 px-4 text-right">Amal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700 font-medium">
              {isLoading ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-slate-400">
                    Buyurtmalar yuklanmoqda...
                  </td>
                </tr>
              ) : bookings.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-slate-400">
                    Arizalar topilmadi.
                  </td>
                </tr>
              ) : (
                bookings.map(b => {
                  const badge = statusBadges[b.status] || { bg: 'bg-slate-100', text: 'text-slate-700', label: b.status };
                  return (
                    <tr key={b.id} className="hover:bg-slate-50/80 transition">
                      <td className="py-3 px-4 font-mono font-bold text-slate-900">{b.code}</td>
                      <td className="py-3 px-4">
                        <div className="font-bold text-slate-800">{b.full_name}</div>
                        <div className="text-[11px] text-slate-400 font-mono">{b.phone_number}</div>
                      </td>
                      <td className="py-3 px-4 max-w-[160px] truncate font-semibold text-slate-600">
                        {b.tour_title}
                      </td>
                      <td className="py-3 px-4">
                        <div>{b.travel_date || 'Kelishilgan'}</div>
                        <div className="text-[10px] text-slate-400 font-bold">{b.travelers_count} kishi</div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex gap-1">
                          {b.need_surdo && <span title="Surdo-gid" className="p-1 rounded bg-blue-50 text-blue-700 text-[10px]">🤟</span>}
                          {b.need_wheelchair && <span title="Arava" className="p-1 rounded bg-emerald-50 text-emerald-700 text-[10px]">♿</span>}
                          {b.need_written && <span title="Yozma aloqa" className="p-1 rounded bg-purple-50 text-purple-700 text-[10px]">💬</span>}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-slate-100 text-slate-700">
                          {b.communication_channel}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${badge.bg} ${badge.text}`}>
                          {badge.label}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button
                          onClick={() => handleOpenDetails(b)}
                          className="px-3 py-1 rounded-lg bg-brand-blue/10 hover:bg-brand-blue hover:text-white text-brand-blue font-bold text-[11px] transition"
                        >
                          Ko‘rish
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Booking Details Drawer / Modal */}
      {selectedBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setSelectedBooking(null)}></div>
          <div className="relative bg-white rounded-3xl shadow-2xl max-w-xl w-full z-10 overflow-hidden font-sans">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-slate-900 text-base">Bron: {selectedBooking.code}</span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${statusBadges[selectedBooking.status]?.bg} ${statusBadges[selectedBooking.status]?.text}`}>
                  {statusBadges[selectedBooking.status]?.label}
                </span>
              </div>
              <button onClick={() => setSelectedBooking(null)} className="p-1 text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5 text-xs max-h-[80vh] overflow-y-auto">
              {/* Customer Info */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400 font-semibold">Sayohatchi:</span>
                  <span className="font-bold text-slate-800 text-sm">{selectedBooking.full_name}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400 font-semibold">Telefon raqam:</span>
                  <span className="font-mono font-bold text-brand-blue">{selectedBooking.phone_number}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400 font-semibold">Afzal aloqa kanali:</span>
                  <span className="font-bold uppercase text-slate-700">{selectedBooking.communication_channel} (Ovozsiz)</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400 font-semibold">Tanlangan turpaket:</span>
                  <span className="font-bold text-slate-800">{selectedBooking.tour_title}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400 font-semibold">Rejalashtirilgan sana:</span>
                  <span className="font-semibold text-slate-700">{selectedBooking.travel_date || 'Belgilanmagan'}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400 font-semibold">Sayohatchilar soni:</span>
                  <span className="font-semibold text-slate-700">{selectedBooking.travelers_count} kishi</span>
                </div>
              </div>

              {/* Special needs checklist */}
              <div>
                <h4 className="font-bold text-slate-700 uppercase tracking-wider mb-2">Inklyuziv ehtiyojlar</h4>
                <div className="grid grid-cols-2 gap-2">
                  <div className={`p-2.5 rounded-xl border flex items-center gap-2 ${selectedBooking.need_surdo ? 'bg-blue-50 border-blue-200 text-blue-800' : 'bg-slate-50 border-slate-200 text-slate-400'}`}>
                    <span>🤟</span>
                    <span className="font-semibold">Surdo-tarjimon kerak</span>
                  </div>
                  <div className={`p-2.5 rounded-xl border flex items-center gap-2 ${selectedBooking.need_wheelchair ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-slate-50 border-slate-200 text-slate-400'}`}>
                    <span>♿</span>
                    <span className="font-semibold">Nogironlar aravachasi</span>
                  </div>
                  <div className={`p-2.5 rounded-xl border flex items-center gap-2 ${selectedBooking.need_written ? 'bg-purple-50 border-purple-200 text-purple-800' : 'bg-slate-50 border-slate-200 text-slate-400'}`}>
                    <span>💬</span>
                    <span className="font-semibold">Faqat yozma muloqot</span>
                  </div>
                </div>
              </div>

              {/* Customer Notes */}
              {selectedBooking.notes && (
                <div>
                  <h4 className="font-bold text-slate-700 uppercase tracking-wider mb-1">Mijoz qoldirgan izoh:</h4>
                  <p className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900">
                    {selectedBooking.notes}
                  </p>
                </div>
              )}

              {/* Internal Admin Notes */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-bold text-slate-700 uppercase tracking-wider">Ichki admin izohi:</h4>
                  <button onClick={handleSaveNotes} className="text-brand-blue font-bold hover:underline">
                    Saqlash
                  </button>
                </div>
                <textarea
                  rows={2}
                  value={internalNotes}
                  onChange={(e) => setInternalNotes(e.target.value)}
                  placeholder="Mijoz bilan bog'lanildi, 3-may kuniga kelishildi..."
                  className="w-full p-2.5 rounded-xl border border-slate-200 text-xs focus:border-brand-blue"
                ></textarea>
              </div>

              {/* Status Update Actions */}
              <div>
                <h4 className="font-bold text-slate-700 uppercase tracking-wider mb-2">Buyurtma maqomini o‘zgartirish:</h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  <button
                    onClick={() => handleUpdateStatus('new')}
                    disabled={isUpdating}
                    className="p-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 font-bold border border-amber-200"
                  >
                    Yangi
                  </button>
                  <button
                    onClick={() => handleUpdateStatus('contacted')}
                    disabled={isUpdating}
                    className="p-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-800 font-bold border border-blue-200"
                  >
                    Bog‘lanildi
                  </button>
                  <button
                    onClick={() => handleUpdateStatus('confirmed')}
                    disabled={isUpdating}
                    className="p-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold border border-emerald-200"
                  >
                    Tasdiqlash
                  </button>
                  <button
                    onClick={() => handleUpdateStatus('cancelled')}
                    disabled={isUpdating}
                    className="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-800 font-bold border border-rose-200"
                  >
                    Bekor qilish
                  </button>
                </div>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-slate-200 flex justify-between bg-slate-50">
              <button
                onClick={() => handleDelete(selectedBooking.id)}
                className="text-red-600 hover:text-red-800 text-xs font-bold flex items-center gap-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>O‘chirish</span>
              </button>
              <button
                onClick={() => setSelectedBooking(null)}
                className="px-4 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-bold"
              >
                Yopish
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
