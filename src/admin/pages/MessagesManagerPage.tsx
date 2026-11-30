import React, { useState, useEffect } from 'react';
import { Mail, Search, Trash2, CheckCircle2, MessageSquare, Clock, User, Phone, X } from 'lucide-react';

export const MessagesManagerPage: React.FC = () => {
  const [messages, setMessages] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedMessage, setSelectedMessage] = useState<any | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const fetchMessages = () => {
    setIsLoading(true);
    fetch('/api/messages')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.messages) {
          setMessages(data.messages);
        }
      })
      .catch(err => console.error(err))
      .finally(() => setIsLoading(false));
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const handleUpdateStatus = async (id: number, status: string) => {
    try {
      const res = await fetch(`/api/messages/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      const data = await res.json();
      if (data.success) {
        if (selectedMessage && selectedMessage.id === id) {
          setSelectedMessage((prev: any) => ({ ...prev, status }));
        }
        fetchMessages();
      }
    } catch (err) {
      alert('Xatolik');
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Ushbu murojaatni o‘chirmoqchimisiz?')) return;
    try {
      const res = await fetch(`/api/messages/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setSelectedMessage(null);
        setToastMessage('Murojaat o‘chirildi!');
        setTimeout(() => setToastMessage(null), 3000);
        fetchMessages();
      }
    } catch (err) {
      alert('Xatolik');
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight flex items-center gap-2.5">
            <Mail className="w-6 h-6 text-brand-blue" />
            Kelib tushgan murojaatlar
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            "Aloqa" sahifasidagi forma orqali yuborilgan xabarlar va savollar.
          </p>
        </div>

        {toastMessage && (
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>{toastMessage}</span>
          </div>
        )}
      </div>

      {isLoading ? (
        <div className="p-12 text-center text-slate-400">
          <div className="w-8 h-8 border-2 border-brand-blue border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
          <span>Xabarlar yuklanmoqda...</span>
        </div>
      ) : messages.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 text-slate-400">
          Hozircha yangi murojaatlar yo‘q.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {messages.map(m => {
            const isUnread = m.status === 'unread';
            return (
              <div
                key={m.id}
                onClick={() => {
                  setSelectedMessage(m);
                  if (isUnread) handleUpdateStatus(m.id, 'read');
                }}
                className={`bg-white rounded-2xl p-5 border cursor-pointer transition shadow-sm hover:shadow-md flex flex-col justify-between ${
                  isUnread ? 'border-amber-300 bg-amber-50/20' : 'border-slate-200'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-extrabold text-slate-900 text-sm">{m.customer_name}</span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      isUnread ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-600'
                    }`}>
                      {isUnread ? 'Yangi' : m.status}
                    </span>
                  </div>

                  <div className="text-[11px] font-mono text-brand-blue mb-2 font-semibold">
                    {m.contact_info} ({m.preferred_channel})
                  </div>

                  <p className="text-xs text-slate-600 line-clamp-3">
                    {m.message}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 mt-4 flex items-center justify-between text-[10px] text-slate-400">
                  <span>{m.created_at?.slice(0, 16)}</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(m.id);
                    }}
                    className="p-1 rounded text-slate-400 hover:text-red-600"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Details Modal */}
      {selectedMessage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setSelectedMessage(null)}></div>
          <div className="relative bg-white rounded-3xl shadow-2xl max-w-lg w-full z-10 overflow-hidden font-sans p-6 space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <div>
                <h3 className="font-extrabold text-slate-900 text-base">{selectedMessage.customer_name}</h3>
                <div className="text-xs text-brand-blue font-mono font-semibold">
                  {selectedMessage.contact_info} • {selectedMessage.preferred_channel}
                </div>
              </div>
              <button onClick={() => setSelectedMessage(null)} className="p-1 text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              <label className="text-[11px] font-bold uppercase text-slate-400 tracking-wider">Xabar matni:</label>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 leading-relaxed mt-1">
                {selectedMessage.message}
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                onClick={() => handleUpdateStatus(selectedMessage.id, 'replied')}
                className="flex-1 py-2 rounded-xl bg-emerald-600 text-white font-bold text-xs"
              >
                Javob berildi deb belgilash
              </button>
              <button
                onClick={() => handleDelete(selectedMessage.id)}
                className="px-4 py-2 rounded-xl bg-red-50 text-red-600 font-bold text-xs"
              >
                O‘chirish
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
