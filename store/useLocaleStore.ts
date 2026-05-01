'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Language } from '@/lib/i18n/types';

type LocaleState = {
  language: Language;
  setLanguage: (language: Language) => void;
};

export const useLocaleStore = create<LocaleState>()(
  persist(
    (set) => ({
      language: 'de',
      setLanguage: (language) => set({ language })
    }),
    { name: 'tischly-locale' }
  )
);
