import React, { useState, useEffect } from 'react';
import { Settings, Save, ShieldCheck, Activity, CheckCircle2, Globe, Phone, MapPin } from 'lucide-react';

export const SettingsManagerPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'general' | 'logs'>('general');
  const [settings, setSettings] = useState<any>(null);
  const [logs, setLogs] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    setIsLoading(true);
    Promise.all([
      fetch('/api/settings').then(res => res.json()),
      fetch('/api/settings/logs').then(res => res.json()),
    ])
      .then(([settingsData, logsData]) => {
        if (settingsData.success && settingsData.settings) {
          setSettings(settingsData.settings);
        }
        if (logsData.success && logsData.logs) {
          setLogs(logsData.logs);
        }
      })
      .catch(err => console.error(err))
      .finally(() => setIsLoading(false));
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const res = await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      });
      const data = await res.json();
      if (data.success) {
        setToastMessage('Sozlamalar saqlandi!');
        setTimeout(() => setToastMessage(null), 3000);
      } else {
        alert(data.error || 'Xatolik');
      }
    } catch (err) {
      alert('Xatolik');
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading || !settings) {
    return (
      <div className="p-12 text-center text-slate-400">
        <div className="w-8 h-8 border-2 border-brand-blue border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
        <span>Sozlamalar yuklanmoqda...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight flex items-center gap-2.5">
            <Settings className="w-6 h-6 text-brand-blue" />
            Umumiy sozlamalar va Audit
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Sayt nomi, rasmiy aloqa kontaktlari (Telegram, Instagram, Tel) va xavfsizlik jurnali.
          </p>
        </div>

        {toastMessage && (
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>{toastMessage}</span>
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-slate-200 pb-2">
        <button
          onClick={() => setActiveTab('general')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
            activeTab === 'general' ? 'bg-[#102B50] text-white shadow' : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <Settings className="w-4 h-4" />
          <span>Asosiy kontaktlar & SEO</span>
        </button>
        <button
          onClick={() => setActiveTab('logs')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
            activeTab === 'logs' ? 'bg-[#102B50] text-white shadow' : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <Activity className="w-4 h-4 text-emerald-500" />
          <span>Xavfsizlik va Audit jurnali ({logs.length})</span>
        </button>
      </div>

      {activeTab === 'general' ? (
        <form onSubmit={handleSave} className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Sayt nomi</label>
              <input
                type="text"
                value={settings.site_name || ''}
                onChange={(e) => setSettings({ ...settings, site_name: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Logo URL manzili</label>
              <input
                type="text"
                value={settings.site_logo || ''}
                onChange={(e) => setSettings({ ...settings, site_logo: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-mono"
              />
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
              <Phone className="w-4 h-4 text-brand-blue" />
              Rasmiy aloqa vositalari (Real bog‘lanish)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Telefon raqam</label>
                <input
                  type="text"
                  value={settings.contact_phone || ''}
                  onChange={(e) => setSettings({ ...settings, contact_phone: e.target.value })}
                  placeholder="+998 91 615 56 99"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-mono font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Telegram (Admin)</label>
                <input
                  type="text"
                  value={settings.contact_telegram || ''}
                  onChange={(e) => setSettings({ ...settings, contact_telegram: e.target.value })}
                  placeholder="@Xaydarov_099"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-mono font-bold"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Instagram rasmiy sahifa</label>
              <input
                type="text"
                value={settings.contact_instagram_url || ''}
                onChange={(e) => setSettings({ ...settings, contact_instagram_url: e.target.value })}
                placeholder="https://www.instagram.com/ab_travel_uz/"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-mono"
              />
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
              <Globe className="w-4 h-4 text-brand-blue" />
              Global SEO sozlamalari
            </h3>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Global Meta Title</label>
              <input
                type="text"
                value={settings.seo_global_title || ''}
                onChange={(e) => setSettings({ ...settings, seo_global_title: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Global Meta Description</label>
              <textarea
                rows={2}
                value={settings.seo_global_desc || ''}
                onChange={(e) => setSettings({ ...settings, seo_global_desc: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs"
              ></textarea>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 flex justify-end">
            <button
              type="submit"
              disabled={isSaving}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#0875D1] hover:bg-blue-600 text-white font-bold text-xs shadow-md shadow-blue-500/20 transition disabled:opacity-70"
            >
              <Save className="w-4 h-4" />
              <span>{isSaving ? 'Saqlanmoqda...' : 'Sozlamalarni saqlash'}</span>
            </button>
          </div>
        </form>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
            <div className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Tizimdagi xavfsizlik va ma‘muriy amallar jurnali
            </div>
            <span className="text-[11px] font-bold text-slate-500">Oxirgi 100 ta amal</span>
          </div>
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider">
                <th className="py-2.5 px-4">Vaqt</th>
                <th className="py-2.5 px-4">Admin</th>
                <th className="py-2.5 px-4">Harakat</th>
                <th className="py-2.5 px-4">Tafsilot</th>
                <th className="py-2.5 px-4">IP manzil</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
              {logs.map(l => (
                <tr key={l.id} className="hover:bg-slate-50">
                  <td className="py-2.5 px-4 text-slate-400 font-mono text-[11px]">{l.created_at}</td>
                  <td className="py-2.5 px-4 font-bold text-slate-800">@{l.username}</td>
                  <td className="py-2.5 px-4 font-semibold text-brand-blue">{l.action}</td>
                  <td className="py-2.5 px-4 text-slate-600 max-w-xs truncate">{l.details}</td>
                  <td className="py-2.5 px-4 font-mono text-[11px] text-slate-400">{l.ip_address || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
