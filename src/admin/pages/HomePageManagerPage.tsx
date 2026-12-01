import React, { useEffect, useState } from 'react';
import { CheckCircle2, Home, Save } from 'lucide-react';
import { translations } from '../../i18n/translations';
import { Language } from '../../types';
import { defaultTeamMembers, TeamMember } from '../../data/teamMembersData';

type HomeContent = Record<string, any>;

const sections = [
  { key: 'bestTours', title: 'Turpaketlar sarlavhasi', fields: ['subBadge', 'title', 'viewAll'] },
  { key: 'whyUs', title: 'Nega bizni tanlashadi', fields: ['titleLine1', 'titleLine2', 'subtitle', 'surdoTitle', 'surdoDesc', 'transportTitle', 'transportDesc', 'hotelTitle', 'hotelDesc', 'toursTitle', 'toursDesc'] },
  { key: 'popularDestinations', title: 'Mashhur maskanlar', fields: ['subBadge', 'title', 'viewAll'] },
  { key: 'howItWorks', title: 'Sayohat jarayoni', fields: ['subBadge', 'title', 'step1Title', 'step2Title', 'step3Title', 'ctaBtn'] },
  { key: 'aboutHighlight', title: 'Biz haqimizda', fields: ['subBadge', 'title', 'description', 'readMore'] },
  { key: 'about', title: 'Mutaxassislar bo‘limi', fields: ['teamTag', 'teamTitle', 'teamDescription'] },
  { key: 'contact', title: 'Manzil', fields: ['addressDesc'] },
  { key: 'footer', title: 'Pastki qismdagi manzil', fields: ['city'] },
  { key: 'testimonials', title: 'Mijozlar fikri sarlavhasi', fields: ['subBadge', 'title'] },
  { key: 'ctaBanner', title: 'Pastki taklif banneri', fields: ['title', 'button'] },
] as const;

const fieldLabels: Record<string, string> = {
  subBadge: 'Kichik sarlavha', title: 'Sarlavha', viewAll: 'Ko‘rish tugmasi',
  titleLine1: 'Sarlavha, 1-qator', titleLine2: 'Sarlavha, 2-qator', subtitle: 'Izoh',
  surdoTitle: 'Surdo-gid sarlavhasi', surdoDesc: 'Surdo-gid izohi',
  transportTitle: 'Transport sarlavhasi', transportDesc: 'Transport izohi',
  hotelTitle: 'Mehmonxona sarlavhasi', hotelDesc: 'Mehmonxona izohi',
  toursTitle: 'Turpaket sarlavhasi', toursDesc: 'Turpaket izohi',
  step1Title: '1-qadam', step2Title: '2-qadam', step3Title: '3-qadam', ctaBtn: 'Bron tugmasi',
  description: 'Tavsif', readMore: 'Batafsil tugmasi', button: 'Tugma matni',
  teamTag: 'Bo‘lim belgisi', teamTitle: 'Bo‘lim sarlavhasi', teamDescription: 'Bo‘lim izohi',
  addressDesc: 'Manzil', city: 'Footer manzili',
};

const languages: { id: Language; label: string }[] = [
  { id: 'uz', label: 'O‘zbekcha' }, { id: 'ru', label: 'Русский' }, { id: 'en', label: 'English' },
];

export const HomePageManagerPage: React.FC = () => {
  const [language, setLanguage] = useState<Language>('uz');
  const [content, setContent] = useState<HomeContent>({ teamMembers: defaultTeamMembers });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState('');

  useEffect(() => {
    fetch('/api/homepage')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.content) {
          setContent({ ...data.content, teamMembers: Array.isArray(data.content.teamMembers) ? data.content.teamMembers : defaultTeamMembers });
        }
      })
      .catch((error) => console.error('Bosh sahifa sozlamalarini yuklashda xatolik:', error))
      .finally(() => setLoading(false));
  }, []);

  const changeText = (section: string, key: string, value: string) => {
    setContent((current) => ({
      ...current,
      [language]: {
        ...current[language],
        [section]: { ...current[language]?.[section], [key]: value },
      },
    }));
  };

  const updateTeamMember = (index: number, update: Partial<TeamMember>) => {
    setContent((current) => ({
      ...current,
      teamMembers: current.teamMembers.map((member: TeamMember, memberIndex: number) => memberIndex === index ? { ...member, ...update } : member),
    }));
  };

  const updateTeamTranslation = (index: number, field: 'role' | 'experience', value: string) => {
    setContent((current) => ({
      ...current,
      teamMembers: current.teamMembers.map((member: TeamMember, memberIndex: number) => memberIndex === index
        ? { ...member, [field]: { ...member[field], [language]: value } }
        : member),
    }));
  };

  const addTeamMember = () => {
    const id = `guide-${Date.now()}`;
    const blankMember: TeamMember = {
      id,
      name: '',
      role: { uz: '', ru: '', en: '' },
      experience: { uz: '', ru: '', en: '' },
      image: '',
    };
    setContent((current) => ({ ...current, teamMembers: [...current.teamMembers, blankMember] }));
  };

  const handleSave = async (event: React.FormEvent) => {
    event.preventDefault();
    setSaving(true);
    try {
      const response = await fetch('/api/homepage', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content }),
      });
      const data = await response.json();
      if (!data.success) throw new Error(data.error || 'Saqlashda xatolik');
      setContent(data.content);
      setToast('Bosh sahifa saqlandi');
      setTimeout(() => setToast(''), 3000);
    } catch (error: any) {
      alert(error.message || 'Saqlashda xatolik');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="p-12 text-center text-slate-400">Bosh sahifa sozlamalari yuklanmoqda...</div>;

  return (
    <form onSubmit={handleSave} className="space-y-6 animate-fadeIn pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight flex items-center gap-2.5">
            <Home className="w-6 h-6 text-brand-blue" /> Bosh sahifa matnlari
          </h1>
          <p className="text-xs text-slate-500 mt-1">Matnlarni uch tilda tahrirlang. Turpaket, maskan, mijozlar fikri va Hero rasmlari o‘z boshqaruv bo‘limlarida tahrirlanadi.</p>
        </div>
        <div className="flex items-center gap-3">
          {toast && <span className="text-xs font-bold text-emerald-700 flex items-center gap-1"><CheckCircle2 className="w-4 h-4" />{toast}</span>}
          <button disabled={saving} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0875D1] text-white font-bold text-xs shadow disabled:opacity-70">
            <Save className="w-4 h-4" />{saving ? 'Saqlanmoqda...' : 'O‘zgarishlarni saqlash'}
          </button>
        </div>
      </div>

      <div className="flex gap-2 border-b border-slate-200 pb-2">
        {languages.map((item) => (
          <button type="button" key={item.id} onClick={() => setLanguage(item.id)} className={`px-4 py-2 rounded-xl text-xs font-bold ${language === item.id ? 'bg-[#102B50] text-white' : 'bg-white text-slate-600 border border-slate-200'}`}>
            {item.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        {sections.map((section) => {
          const defaults = (translations[language] as any)[section.key];
          return (
            <section key={section.key} className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm space-y-4">
              <h2 className="font-extrabold text-sm text-slate-800">{section.title}</h2>
              {section.fields.map((key) => {
                const value = content[language]?.[section.key]?.[key] ?? defaults[key] ?? '';
                const multiline = key === 'description' || key === 'subtitle';
                return (
                  <label key={key} className="block">
                    <span className="block text-[11px] font-bold text-slate-600 mb-1">{fieldLabels[key] || key}</span>
                    {multiline ? (
                      <textarea rows={3} value={value} onChange={(event) => changeText(section.key, key, event.target.value)} className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs focus:border-brand-blue focus:outline-none" />
                    ) : (
                      <input value={value} onChange={(event) => changeText(section.key, key, event.target.value)} className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs focus:border-brand-blue focus:outline-none" />
                    )}
                  </label>
                );
              })}
            </section>
          );
        })}
        <section className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm space-y-3">
          <h2 className="font-extrabold text-sm text-slate-800">“Biz haqimizda” rasmi</h2>
          <p className="text-[11px] text-slate-500">Media kutubxonasidan yuklangan rasm URL manzilini kiriting.</p>
          <input
            value={content.assets?.aboutImageUrl ?? ''}
            onChange={(event) => setContent((current) => ({ ...current, assets: { ...current.assets, aboutImageUrl: event.target.value } }))}
            placeholder="/uploads/rasm.jpg"
            className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs font-mono focus:border-brand-blue focus:outline-none"
          />
          {content.assets?.aboutImageUrl && <img src={content.assets.aboutImageUrl} alt="Bosh sahifadagi Biz haqimizda rasmi" className="w-full max-h-56 object-cover rounded-xl" />}
        </section>
        <section className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm space-y-4 xl:col-span-2">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="font-extrabold text-sm text-slate-800">Mutaxassislarimiz va gidlar</h2>
              <p className="text-[11px] text-slate-500 mt-1">Ism, lavozim, tajriba va rasmni tahrirlang yoki yangi gid qo‘shing.</p>
            </div>
            <button type="button" onClick={addTeamMember} className="px-3 py-2 rounded-xl bg-brand-blue text-white text-xs font-bold">+ Gid qo‘shish</button>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {content.teamMembers.map((member: TeamMember, index: number) => (
              <div key={member.id} className="rounded-2xl border border-slate-200 p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-slate-700">Gid {index + 1}</span>
                  <button type="button" onClick={() => setContent((current) => ({ ...current, teamMembers: current.teamMembers.filter((_: TeamMember, i: number) => i !== index) }))} className="text-[11px] font-bold text-red-600 hover:underline">O‘chirish</button>
                </div>
                <input value={member.name} onChange={(event) => updateTeamMember(index, { name: event.target.value })} placeholder="Ism familiya" className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs" />
                <input value={member.image} onChange={(event) => updateTeamMember(index, { image: event.target.value })} placeholder="Rasm URL (Media kutubxonasidan)" className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-mono" />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input value={member.role?.[language] || ''} onChange={(event) => updateTeamTranslation(index, 'role', event.target.value)} placeholder="Lavozimi" className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs" />
                  <input value={member.experience?.[language] || ''} onChange={(event) => updateTeamTranslation(index, 'experience', event.target.value)} placeholder="Tajriba" className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs" />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </form>
  );
};
