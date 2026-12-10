'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { LangProvider } from '../lib/i18n';
import { isLang, type Lang } from '../lib/locale';

export function langFromLocation(): Lang {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
  const segment = window.location.pathname.slice(base.length).split('/')[1];
  return isLang(segment) ? segment : 'en';
}

export default function PathLangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('en');
  useEffect(() => setLang(langFromLocation()), []);
  return <LangProvider lang={lang}>{children}</LangProvider>;
}
