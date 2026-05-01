'use client';

import { languages, Language } from '@/lib/i18n/types';
import { useLocaleStore } from '@/store/useLocaleStore';

const names: Record<Language, string> = {
  de: 'Deutsch',
  en: 'English',
  tr: 'Türkçe',
  fr: 'Français',
  it: 'Italiano',
  es: 'Español'
};

export function LanguageSelector() {
  const { language, setLanguage } = useLocaleStore();
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {languages.map((lng) => (
        <button
          key={lng}
          onClick={() => setLanguage(lng)}
          className={`rounded-xl border p-3 text-sm font-semibold ${language === lng ? 'border-primary bg-primary text-white' : 'bg-white'}`}
        >
          {names[lng]}
        </button>
      ))}
    </div>
  );
}
