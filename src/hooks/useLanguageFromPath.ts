import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import type { Language } from '../i18n';

const VALID_LANGS: Language[] = ['uz', 'ru', 'en'];

export function useLanguageFromPath(): Language {
  const { lang } = useParams<{ lang: string }>();
  const { i18n } = useTranslation();

  const currentLang = (VALID_LANGS.includes((lang ?? '') as Language) ? lang : 'uz') as Language;

  useEffect(() => {
    i18n.changeLanguage(currentLang);
  }, [currentLang, i18n]);

  return currentLang;
}
