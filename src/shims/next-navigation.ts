import { useLanguage } from '@/contexts/LanguageContext';

/** Pfad der aktuellen Seite ohne Sprachpräfix, z.B. "/tatsachen/holzen" */
export function usePathname(): string {
  return useLanguage().pathname;
}
