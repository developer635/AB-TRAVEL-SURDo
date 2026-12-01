import React, { useState, useEffect } from 'react';
import { useAdminAuth } from './AdminAuthContext';
import { 
  LayoutDashboard, 
  Sparkles, 
  Compass, 
  MapPin, 
  Layers, 
  Image as ImageIcon, 
  Video, 
  MessageSquareQuote, 
  CalendarCheck, 
  Mail, 
  Users, 
  Settings, 
  Activity,
  LogOut, 
  ExternalLink, 
  ChevronRight, 
  Menu, 
  X,
  ShieldCheck,
  Bell,
  Home,
} from 'lucide-react';

export type AdminTab = 
  | 'dashboard' 
  | 'home'
  | 'hero' 
  | 'tours' 
  | 'destinations' 
  | 'services' 
  | 'media' 
  | 'gallery'
  | 'sign-language' 
  | 'testimonials' 
  | 'bookings' 
  | 'messages' 
  | 'activity-log'
  | 'users' 
  | 'settings';

interface AdminLayoutProps {
  currentTab: AdminTab;
  onSelectTab: (tab: AdminTab) => void;
  onExitAdmin: () => void;
  children: React.ReactNode;
}

interface NavItem {
  id: AdminTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
  badgeColor?: string;
}

interface NavGroup {
  group: string;
  items: NavItem[];
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({
  currentTab,
  onSelectTab,
  onExitAdmin,
  children,
}) => {
  const { user, logout } = useAdminAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [badgeStats, setBadgeStats] = useState<{ newBookings: number; unreadMessages: number }>({
    newBookings: 0,
    unreadMessages: 0,
  });

  // Fetch quick stats for notification badges
  useEffect(() => {
    fetch('/api/dashboard')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.stats) {
          setBadgeStats({
            newBookings: data.stats.newBookings || 0,
            unreadMessages: data.stats.unreadMessages || 0,
          });
        }
      })
      .catch(() => {});
  }, [currentTab]);

  const navGroups: NavGroup[] = [
    {
      group: 'ASOSIY',
      items: [
        { id: 'dashboard' as AdminTab, label: 'Boshqaruv paneli', icon: LayoutDashboard },
      ],
    },
    {
      group: 'VEB-SAYT SAHIFALARI',
      items: [
        { id: 'home' as AdminTab, label: 'Bosh sahifa', icon: Home },
        { id: 'hero' as AdminTab, label: 'Hero banner', icon: Sparkles },
        { id: 'tours' as AdminTab, label: 'Turpaketlar', icon: Compass },
        { id: 'destinations' as AdminTab, label: 'Yo‘nalishlar', icon: MapPin },
        { id: 'services' as AdminTab, label: 'Inklyuziv xizmatlar', icon: Layers },
      ],
    },
    {
      group: 'KONTENT VA MEDIA',
      items: [
        { id: 'gallery' as AdminTab, label: 'Galereya', icon: ImageIcon },
        { id: 'media' as AdminTab, label: 'Media kutubxonasi', icon: ImageIcon },
        { id: 'sign-language' as AdminTab, label: 'Imo-ishora videolari', icon: Video },
        { id: 'testimonials' as AdminTab, label: 'Mijozlar fikrlari', icon: MessageSquareQuote },
      ],
    },
    {
      group: 'BIZNES VA MIJOZLAR',
      items: [
        { 
          id: 'bookings' as AdminTab, 
          label: 'Bronlar & Buyurtmalar', 
          icon: CalendarCheck,
          badge: badgeStats.newBookings > 0 ? badgeStats.newBookings : undefined,
          badgeColor: 'bg-emerald-500'
        },
        { 
          id: 'messages' as AdminTab, 
          label: 'Kelgan murojaatlar', 
          icon: Mail,
          badge: badgeStats.unreadMessages > 0 ? badgeStats.unreadMessages : undefined,
          badgeColor: 'bg-amber-500'
        },
      ],
    },
    {
      group: 'TIZIM SOZLAMALARI',
      items: [
        { id: 'activity-log' as AdminTab, label: 'Faoliyat jurnali (Activity Log)', icon: Activity },
        ...(user?.role === 'super_admin' ? [
          { id: 'users' as AdminTab, label: 'Adminlar va rollar', icon: Users },
        ] : []),
        { id: 'settings' as AdminTab, label: 'Umumiy sozlamalar & Audit', icon: Settings },
      ],
    },
  ];

  const getPageTitle = (tab: AdminTab): string => {
    switch (tab) {
      case 'dashboard': return 'Boshqaruv paneli';
      case 'home': return 'Bosh sahifa matnlari';
      case 'hero': return 'Hero banner boshqaruvi';
      case 'tours': return 'Turpaketlar boshqaruvi';
      case 'destinations': return 'Yo‘nalishlar va shaharlar';
      case 'services': return 'Inklyuziv xizmatlar';
      case 'media': return 'Media kutubxonasi';
      case 'gallery': return 'Galereya boshqaruvi';
      case 'sign-language': return 'Imo-ishora tili videolari';
      case 'testimonials': return 'Sayohatchilar fikrlari';
      case 'bookings': return 'Bronlar va buyurtmalar';
      case 'messages': return 'Mijozlar murojaatlari';
      case 'activity-log': return 'Faoliyat va Audit Jurnali (Activity Log)';
      case 'users': return 'Foydalanuvchilar va xavfsizlik';
      case 'settings': return 'Tizim sozlamalari va audit jurnali';
      default: return 'Admin panel';
    }
  };

  const roleLabel = {
    super_admin: 'Super Admin',
    content_manager: 'Kontent Menejer',
    booking_manager: 'Bron Menejeri',
  }[user?.role || 'super_admin'];

  return (
    <div className="min-h-screen bg-[#F5F7FB] flex text-slate-800 font-sans antialiased">
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex flex-col w-72 bg-[#102B50] text-slate-300 border-r border-slate-800 shrink-0">
        {/* Brand header */}
        <div className="p-6 border-b border-slate-800/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/assets/logo.png" alt="AB Travel" className="w-10 h-10 object-contain drop-shadow" />
            <div>
              <div className="font-extrabold text-white text-base tracking-tight leading-tight">AB TRAVEL</div>
              <div className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                SUPER ADMIN
              </div>
            </div>
          </div>
        </div>

        {/* Navigation list */}
        <div className="flex-1 overflow-y-auto px-4 py-5 space-y-6 scrollbar-thin scrollbar-thumb-slate-700">
          {navGroups.map((g, gIdx) => (
            <div key={gIdx} className="space-y-1">
              <div className="px-3 text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
                {g.group}
              </div>
              {g.items.map((item) => {
                const Icon = item.icon;
                const isActive = currentTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      onSelectTab(item.id);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
                      isActive
                        ? 'bg-[#0875D1] text-white shadow-md shadow-blue-900/30 font-semibold'
                        : 'text-slate-300 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                      <span>{item.label}</span>
                    </div>
                    {item.badge !== undefined && (
                      <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full text-white ${item.badgeColor || 'bg-brand-blue'}`}>
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        {/* Sidebar Footer User Info */}
        <div className="p-4 border-t border-slate-800/80 bg-slate-900/40">
          <div className="flex items-center justify-between gap-3 p-2 rounded-xl bg-slate-800/50">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-full bg-brand-blue text-white flex items-center justify-center font-bold text-sm shrink-0">
                {user?.full_name ? user.full_name[0].toUpperCase() : 'A'}
              </div>
              <div className="min-w-0">
                <div className="text-sm font-semibold text-white truncate">{user?.full_name || 'Admin'}</div>
                <div className="text-[11px] text-slate-400 flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-emerald-400" />
                  <span>{roleLabel}</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => logout()}
              title="Tizimdan chiqish"
              className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)}></div>
          <div className="relative w-72 bg-[#102B50] flex flex-col z-10 text-slate-300">
            <div className="p-5 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <img src="/assets/logo.png" alt="AB Travel" className="w-8 h-8 object-contain" />
                <span className="font-bold text-white text-base">AB Travel Admin</span>
              </div>
              <button onClick={() => setIsMobileMenuOpen(false)} className="p-1.5 text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-6">
              {navGroups.map((g, gIdx) => (
                <div key={gIdx} className="space-y-1">
                  <div className="px-3 text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
                    {g.group}
                  </div>
                  {g.items.map((item) => {
                    const Icon = item.icon;
                    const isActive = currentTab === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          onSelectTab(item.id);
                          setIsMobileMenuOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                          isActive ? 'bg-[#0875D1] text-white font-semibold' : 'text-slate-300 hover:bg-white/5'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <Icon className="w-4 h-4" />
                          <span>{item.label}</span>
                        </div>
                        {item.badge !== undefined && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500 text-white">
                            {item.badge}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
            <div className="p-4 border-t border-slate-800">
              <button
                onClick={() => logout()}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 transition"
              >
                <LogOut className="w-4 h-4" />
                <span>Tizimdan chiqish</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        {/* Top bar */}
        <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200/80 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <span className="font-medium text-slate-400">Admin</span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <span className="font-semibold text-slate-800">{getPageTitle(currentTab)}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onExitAdmin}
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl border border-slate-200 hover:border-slate-300 bg-white text-slate-700 text-xs font-semibold shadow-sm hover:shadow transition"
              title="Veb-saytga o'tish"
            >
              <ExternalLink className="w-3.5 h-3.5 text-brand-blue" />
              <span className="hidden sm:inline">Veb-saytni ochish</span>
            </button>

            <div className="h-6 w-px bg-slate-200 hidden sm:block"></div>

            <div className="flex items-center gap-2.5 pl-1">
              <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-xs font-bold text-slate-700">
                {user?.full_name ? user.full_name[0].toUpperCase() : 'A'}
              </div>
              <div className="hidden md:block text-left text-xs">
                <div className="font-bold text-slate-800 leading-tight">{user?.full_name || 'Admin'}</div>
                <div className="text-[10px] text-slate-500 font-medium">{roleLabel}</div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-1 p-6 sm:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
};
