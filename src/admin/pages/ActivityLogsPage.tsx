import React, { useState, useEffect } from 'react';
import { 
  Activity, 
  Search, 
  Filter, 
  ShieldCheck, 
  User, 
  Clock, 
  Globe, 
  Compass, 
  CalendarCheck, 
  Sparkles, 
  CheckCircle2, 
  RotateCcw,
  Layers,
  ChevronRight
} from 'lucide-react';

export const ActivityLogsPage: React.FC = () => {
  const [logs, setLogs] = useState<any[]>([]);
  const [stats, setStats] = useState<any>({ totalLogs: 0, publishCount: 0, heroCount: 0, toursCount: 0 });
  const [isLoading, setIsLoading] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [search, setSearch] = useState('');

  const fetchLogs = () => {
    setIsLoading(true);
    let url = `/api/settings/logs?category=${categoryFilter}`;
    if (search) url += `&search=${encodeURIComponent(search)}`;

    fetch(url)
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setLogs(data.logs || []);
          if (data.stats) setStats(data.stats);
        }
      })
      .catch(err => console.error(err))
      .finally(() => setIsLoading(false));
  };

  useEffect(() => {
    fetchLogs();
  }, [categoryFilter, search]);

  const categoryBadges: Record<string, { bg: string; text: string; label: string; icon: any }> = {
    publish: { bg: 'bg-emerald-100', text: 'text-emerald-800', label: 'E‘LON QILISH (PUBLISH)', icon: CheckCircle2 },
    hero: { bg: 'bg-blue-100', text: 'text-blue-800', label: 'HERO BANNER', icon: Sparkles },
    tours: { bg: 'bg-indigo-100', text: 'text-indigo-800', label: 'TURPAKET', icon: Compass },
    destinations: { bg: 'bg-rose-100', text: 'text-rose-800', label: 'YO‘NALISH', icon: Globe },
    bookings: { bg: 'bg-amber-100', text: 'text-amber-800', label: 'BRONLAR', icon: CalendarCheck },
    security: { bg: 'bg-purple-100', text: 'text-purple-800', label: 'XAVFSIZLIK', icon: ShieldCheck },
    settings: { bg: 'bg-slate-100', text: 'text-slate-700', label: 'TIZIM', icon: Layers },
    system: { bg: 'bg-slate-100', text: 'text-slate-700', label: 'TIZIM', icon: Layers },
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight flex items-center gap-2.5">
            <Activity className="w-6 h-6 text-brand-blue" />
            Faoliyat va Audit Jurnali (Activity Log)
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Qaysi admin qachon nimani o‘zgartirganini to‘liq nazorat qiling. Barcha xatoliklar va o‘zgarishlar tarixi saqlanadi.
          </p>
        </div>

        <button
          onClick={fetchLogs}
          className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs shadow-sm transition"
        >
          <RotateCcw className="w-3.5 h-3.5 text-brand-blue" />
          <span>Yangilash</span>
        </button>
      </div>

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm">
          <div className="text-[11px] font-bold uppercase text-slate-400">Jami amallar</div>
          <div className="text-2xl font-extrabold text-slate-800 mt-1">{stats.totalLogs}</div>
          <div className="text-[10px] text-slate-400 mt-0.5">Barcha yozuvlar</div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-emerald-100 shadow-sm">
          <div className="text-[11px] font-bold uppercase text-emerald-600 flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3" />
            <span>Publish amallari</span>
          </div>
          <div className="text-2xl font-extrabold text-emerald-700 mt-1">{stats.publishCount}</div>
          <div className="text-[10px] text-emerald-600/70 mt-0.5">Ommaga chiqarilgan</div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-blue-100 shadow-sm">
          <div className="text-[11px] font-bold uppercase text-brand-blue flex items-center gap-1">
            <Sparkles className="w-3 h-3" />
            <span>Hero tahrirlari</span>
          </div>
          <div className="text-2xl font-extrabold text-brand-blue mt-1">{stats.heroCount}</div>
          <div className="text-[10px] text-blue-500/70 mt-0.5">Banner yangilanishlari</div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-indigo-100 shadow-sm">
          <div className="text-[11px] font-bold uppercase text-indigo-600 flex items-center gap-1">
            <Compass className="w-3 h-3" />
            <span>Turpaketlar</span>
          </div>
          <div className="text-2xl font-extrabold text-indigo-700 mt-1">{stats.toursCount}</div>
          <div className="text-[10px] text-indigo-500/70 mt-0.5">Tur operatsiyalari</div>
        </div>
      </div>

      {/* Filters & Search Bar */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Category Filters */}
        <div className="flex flex-wrap gap-1.5 w-full md:w-auto">
          {[
            { id: 'all', label: 'Barchasi' },
            { id: 'publish', label: '🚀 Publish (E‘lon)', dot: 'bg-emerald-500' },
            { id: 'hero', label: 'Hero banner', dot: 'bg-blue-500' },
            { id: 'tours', label: 'Turpaketlar', dot: 'bg-indigo-500' },
            { id: 'bookings', label: 'Bronlar', dot: 'bg-amber-500' },
            { id: 'security', label: 'Xavfsizlik & Login', dot: 'bg-purple-500' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setCategoryFilter(tab.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                categoryFilter === tab.id
                  ? 'bg-[#102B50] text-white shadow'
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {tab.dot && <span className={`w-1.5 h-1.5 rounded-full ${tab.dot}`}></span>}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Admin, harakat yoki detal bo‘yicha..."
            className="w-full pl-9 pr-4 py-1.5 rounded-xl border border-slate-200 text-xs focus:border-brand-blue focus:outline-none"
          />
        </div>
      </div>

      {/* Activity Timeline List */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
        {isLoading ? (
          <div className="p-12 text-center text-slate-400">
            <div className="w-8 h-8 border-2 border-brand-blue border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
            <span>Jurnal yuklanmoqda...</span>
          </div>
        ) : logs.length === 0 ? (
          <div className="p-12 text-center text-slate-400 text-xs">
            Hech qanday faoliyat yozuvlari topilmadi.
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {logs.map(log => {
              const badge = categoryBadges[log.category] || categoryBadges.system;
              const Icon = badge.icon;

              return (
                <div key={log.id} className="p-4 sm:p-5 hover:bg-slate-50/70 transition flex items-start gap-4">
                  {/* Category Icon */}
                  <div className={`p-2.5 rounded-xl ${badge.bg} ${badge.text} shrink-0 mt-0.5 shadow-sm`}>
                    <Icon className="w-4 h-4" />
                  </div>

                  {/* Main Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider ${badge.bg} ${badge.text}`}>
                          {badge.label}
                        </span>
                        <h3 className="font-extrabold text-slate-800 text-sm">
                          {log.action}
                        </h3>
                      </div>
                      <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-400">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{log.created_at}</span>
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      {log.details || 'Tafsilotlar kiritilmagan'}
                    </p>

                    <div className="flex flex-wrap items-center gap-4 mt-2 text-[11px] text-slate-400">
                      <div className="flex items-center gap-1 font-semibold text-slate-600">
                        <User className="w-3.5 h-3.5 text-slate-400" />
                        <span>Admin: @{log.username}</span>
                      </div>
                      <div className="flex items-center gap-1 font-mono">
                        <span>IP: {log.ip_address || '127.0.0.1'}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
