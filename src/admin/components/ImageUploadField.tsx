import React, { useRef, useState } from 'react';
import { ImagePlus, LoaderCircle } from 'lucide-react';

interface ImageUploadFieldProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  placeholder?: string;
  preview?: boolean;
}

export const ImageUploadField: React.FC<ImageUploadFieldProps> = ({
  label,
  value,
  onChange,
  placeholder = 'Rasm manzilini kiriting yoki kompyuterdan yuklang',
  preview = true,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const uploadImage = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setError('');

    if (!file.type.startsWith('image/')) {
      setError('Faqat rasm faylini tanlang.');
      event.target.value = '';
      return;
    }

    const formData = new FormData();
    formData.append('file', file);
    formData.append('category', 'image');
    setUploading(true);
    try {
      const response = await fetch('/api/media/upload', { method: 'POST', body: formData });
      const data = await response.json();
      if (!response.ok || !data.success || !data.file?.url) {
        throw new Error(data.error || 'Rasmni yuklab bo‘lmadi.');
      }
      onChange(data.file.url);
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : 'Rasmni yuklab bo‘lmadi.');
    } finally {
      setUploading(false);
      event.target.value = '';
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-bold text-slate-700">{label}</label>
      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          value={value || ''}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          className="min-w-0 flex-1 px-3 py-2.5 rounded-xl border border-slate-200 text-xs font-mono focus:border-brand-blue focus:outline-none"
        />
        <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={uploadImage} />
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="inline-flex shrink-0 items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-blue-50 text-brand-blue border border-blue-100 text-xs font-bold hover:bg-blue-100 disabled:opacity-60"
        >
          {uploading ? <LoaderCircle className="w-4 h-4 animate-spin" /> : <ImagePlus className="w-4 h-4" />}
          {uploading ? 'Yuklanmoqda...' : 'Kompyuterdan tanlash'}
        </button>
      </div>
      {error && <p role="alert" className="text-[11px] text-red-600">{error}</p>}
      {preview && value && (
        <img src={value} alt={`${label} ko‘rinishi`} className="max-h-40 max-w-full rounded-xl border border-slate-200 object-cover" />
      )}
    </div>
  );
};
