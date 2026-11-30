import React, { useEffect, useState } from 'react';
import { useAdminAuth } from '../AdminAuthContext';
import { AdminTab } from '../AdminLayout';
import { 
  CalendarCheck, 
  Compass, 
  MapPin, 
  Mail, 
  ArrowUpRight, 
  TrendingUp, 
  Plus, 
  Video, 
  Image as ImageIcon,
  CheckCircle,
  Clock,
  Sparkles,
  PhoneCall,
  Activity
} from 'lucide-react';

interface DashboardPageProps {
  onNavigateTab: (tab: AdminTab) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({ onNavigateTab }) => {
  const { user } = useAdminAuth();
  const [data, setData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchDashboardData = () => {
    setIsLoading(true);
    fetch('/api/dashboard')
      .then(res => res.json())
      .then(res => {
        if (res.success) {
          setData(res);
        }
      })
      .catch(err => console.error(err))
      .finally(() => setIsLoading(false));
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const stats = data?.stats || {
    totalBookings: 0,
    newBookings: 0,
    confirmedBookings: 0,
    totalTours: 0,
    totalDestinations: 0,
    totalMessages: 0,
    unreadMessages: 0,
  };

  const statCards = [
    {
      title: 'Jami bronlar',
      value: stats.totalBookings,
      subtitle: `${stats.newBookings} ta yangi kutayotgan`,
      icon: CalendarCheck,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-100',
      action: () => onNavigateTab('bookings'),
    },
    {
      title: 'Yangi buyurtmalar',
      value: stats.newBookings,
      subtitle: 'Ko‘rib chiqilishi kerak',
      icon: Clock,
      color: 'text-amber-600',
      bgColor: 'bg-amber-50',
      borderColor: 'border-amber-100',
      action: () => onNavigateTab('bookings'),
    },
    {
      title: 'Tasdiqlangan bronlar',
      value: stats.confirmedBookings,
      subtitle: 'Muvaffaqiyatli band qilingan',
      icon: CheckCircle,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
      borderColor: 'border-emerald-100',
      action: () => onNavigateTab('bookings'),
    },
    {
      title: 'Jami turpaketlar',
      value: stats.totalTours,
      subtitle: 'Aktiv takliflar',
      icon: Compass,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      borderColor: 'border-indigo-100',
      action: () => onNavigateTab('tours'),
    },
    {
      title: 'Yo‘nalishlar',
      value: stats.totalDestinations,
      subtitle: 'O‘zbekiston bo‘ylab shaharlar',
      icon: MapPin,
      color: 'text-rose-600',
      bgColor: 'bg-rose-50',
      borderColor: 'border-rose-100',
      action: () => onNavigateTab('destinations'),
    },
    {
      title: 'Saytga kelgan murojaatlar',
      value: stats.totalMessages,
      subtitle: `${stats.unreadMessages} ta yangi o‘qilmagan`,
      icon: Mail,
      color: 'text-cyan-600',
      bgColor: 'bg-cyan-50',
      borderColor: 'border-cyan-100',
      action: () => onNavigateTab('messages'),
    },
  ];

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Top Welcome Section */}
      <div className="bg-gradient-to-r from-[#102B50] to-[#0875D1] rounded-3xl p-6 sm:p-8 text-white shadow-xl shadow-blue-950/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-emerald-300 text-xs font-semibold backdrop-blur-sm mb-3">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            Super Admin Tizimi Faol
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Xush kelibsiz, {user?.full_name || 'Admin'}! 👋
          </h1>
          <p className="text-sm text-blue-100 mt-1 max-w-xl">
            AB Travel Surdo platformasining barcha kontenti, yangi bronlari va surdo-turizm xizmatlarini shu yerdan to'liq boshqaring.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => onNavigateTab('hero')}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold backdrop-blur-sm border border-white/20 transition shadow-sm"
          >
            <Sparkles className="w-4 h-4 text-emerald-300" />
            <span>Hero banner</span>
          </button>
          <button
            onClick={() => onNavigateTab('bookings')}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-green hover:bg-emerald-500 text-white text-xs font-bold transition shadow-md shadow-emerald-950/20"
          >
            <CalendarCheck className="w-4 h-4" />
            <span>Bronlarni ko‘rish</span>
          </button>
        </div>
      </div>

      {/* 6 Key Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {statCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <div
              key={idx}
              onClick={card.action}
              className={`bg-white rounded-2xl p-5 border ${card.borderColor} shadow-sm hover:shadow-md transition cursor-pointer group flex flex-col justify-between`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    {card.title}
                  </span>
                  <div className="text-3xl font-black text-slate-800 mt-2 tracking-tight">
                    {isLoading ? (
                      <div className="h-8 w-16 bg-slate-200 animate-pulse rounded"></div>
                    ) : (
                      card.value
                    )}
                  </div>
                </div>
                <div className={`p-3 rounded-2xl ${card.bgColor} ${card.color} group-hover:scale-110 transition`}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span>{card.subtitle}</span>
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-brand-blue transition transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Actions Shortcuts */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm">
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-4 flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-brand-blue" />
          Tezkor amallar
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          <button
            onClick={() => onNavigateTab('tours')}
            className="p-4 rounded-xl border border-slate-200 hover:border-brand-blue hover:bg-blue-50/50 transition text-left group"
          >
            <div className="w-9 h-9 rounded-xl bg-blue-100 text-brand-blue flex items-center justify-center mb-3 group-hover:scale-105 transition">
              <Plus className="w-5 h-5" />
            </div>
            <div className="text-xs font-bold text-slate-800">Yangi tur qo‘shish</div>
            <div className="text-[11px] text-slate-400 mt-0.5">Turpaket yaratish</div>
          </button>

          <button
            onClick={() => onNavigateTab('hero')}
            className="p-4 rounded-xl border border-slate-200 hover:border-brand-blue hover:bg-blue-50/50 transition text-left group"
          >
            <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-3 group-hover:scale-105 transition">
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="text-xs font-bold text-slate-800">Hero banner</div>
            <div className="text-[11px] text-slate-400 mt-0.5">Bosh matn va rasm</div>
          </button>

          <button
            onClick={() => onNavigateTab('media')}
            className="p-4 rounded-xl border border-slate-200 hover:border-brand-blue hover:bg-blue-50/50 transition text-left group"
          >
            <div className="w-9 h-9 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center mb-3 group-hover:scale-105 transition">
              <ImageIcon className="w-5 h-5" />
            </div>
            <div className="text-xs font-bold text-slate-800">Media kutubxona</div>
            <div className="text-[11px] text-slate-400 mt-0.5">Fayl va video yuklash</div>
          </button>

          <button
            onClick={() => onNavigateTab('sign-language')}
            className="p-4 rounded-xl border border-slate-200 hover:border-brand-blue hover:bg-blue-50/50 transition text-left group"
          >
            <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center mb-3 group-hover:scale-105 transition">
              <Video className="w-5 h-5" />
            </div>
            <div className="text-xs font-bold text-slate-800">Imo-ishora videosi</div>
            <div className="text-[11px] text-slate-400 mt-0.5">Surdo video yangilash</div>
          </button>

          <button
            onClick={() => onNavigateTab('destinations')}
            className="p-4 rounded-xl border border-slate-200 hover:border-brand-blue hover:bg-blue-50/50 transition text-left group"
          >
            <div className="w-9 h-9 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center mb-3 group-hover:scale-105 transition">
              <MapPin className="w-5 h-5" />
            </div>
            <div className="text-xs font-bold text-slate-800">Yangi maskan</div>
            <div className="text-[11px] text-slate-400 mt-0.5">Shahar va lokatsiya</div>
          </button>
        </div>
      </div>

      {/* Tables: Recent Bookings & Audit Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Bookings (2 Cols) */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-extrabold text-slate-800">So‘nggi bron arizalari</h2>
              <p className="text-xs text-slate-400 mt-0.5">Sayohatchilardan kelib tushgan oxirgi buyurtmalar</p>
            </div>
            <button
              onClick={() => onNavigateTab('bookings')}
              className="text-xs font-bold text-brand-blue hover:underline flex items-center gap-1"
            >
              <span>Barchasini ko‘rish</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-100 text-slate-400 uppercase font-semibold">
                  <th className="py-2.5 px-3">Kod</th>
                  <th className="py-2.5 px-3">Sayohatchi</th>
                  <th className="py-2.5 px-3">Turpaket</th>
                  <th className="py-2.5 px-3">Aloqa</th>
                  <th className="py-2.5 px-3">Holati</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                {(!data?.recentBookings || data.recentBookings.length === 0) ? (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-slate-400">
                      Hozircha yangi buyurtmalar mavjud emas.
                    </td>
                  </tr>
                ) : (
                  data.recentBookings.map((b: any) => {
                    const statusBadge = {
                      new: { bg: 'bg-amber-100 text-amber-800', label: 'Yangi' },
                      contacted: { bg: 'bg-blue-100 text-blue-800', label: 'Bog‘lanildi' },
                      confirmed: { bg: 'bg-emerald-100 text-emerald-800', label: 'Tasdiqlandi' },
                      cancelled: { bg: 'bg-red-100 text-red-800', label: 'Bekor qilindi' },
                    }[b.status as string] || { bg: 'bg-slate-100 text-slate-700', label: b.status };

                    return (
                      <tr key={b.id} className="hover:bg-slate-50/70 transition">
                        <td className="py-3 px-3 font-bold text-slate-900">{b.code}</td>
                        <td className="py-3 px-3">{b.full_name}</td>
                        <td className="py-3 px-3 text-slate-500 max-w-[150px] truncate">{b.tour_title}</td>
                        <td className="py-3 px-3">
                          <span className="font-semibold">{b.phone_number}</span>
                          <span className="text-[10px] text-slate-400 block uppercase">{b.communication_channel}</span>
                        </td>
                        <td className="py-3 px-3">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${statusBadge.bg}`}>
                            {statusBadge.label}
                          </span>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Audit Log Activity (1 Col) */}
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-extrabold text-slate-800 flex items-center gap-2">
                <Activity className="w-4 h-4 text-emerald-600" />
                Tizim faoliyati
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">Oxirgi amal va o‘zgarishlar</p>
            </div>
            <button
              onClick={() => onNavigateTab('activity-log')}
              className="text-xs font-bold text-brand-blue hover:underline flex items-center gap-1"
            >
              <span>Jurnalga o‘tish</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3.5 flex-1 overflow-y-auto max-h-[340px]">
            {(!data?.recentLogs || data.recentLogs.length === 0) ? (
              <div className="text-center py-8 text-xs text-slate-400">
                Faoliyat jurnali bo'sh
              </div>
            ) : (
              data.recentLogs.map((log: any) => (
                <div key={log.id} className="p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-800">{log.action}</span>
                    <span className="text-[10px] text-slate-400">{log.created_at?.slice(11, 16)}</span>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1 truncate">{log.details}</p>
                  <div className="text-[10px] text-slate-400 mt-1.5 flex items-center gap-1">
                    <span>Admin:</span>
                    <span className="font-semibold text-slate-600">{log.username}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
