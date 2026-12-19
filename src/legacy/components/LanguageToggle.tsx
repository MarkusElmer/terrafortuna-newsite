import { useLanguage } from '@/contexts/LanguageContext'

/** Sprachwahl als Links: /pfad (DE) und /it/pfad (IT) */
export function LanguageToggle() {
  const { language, pathname } = useLanguage()
  const cls = (active: boolean) =>
    `px-3 py-1.5 text-sm font-medium transition-colors ${active ? 'bg-primary text-primary-foreground' : 'bg-background text-muted-foreground hover:text-foreground'}`

  return (
    <div className="flex items-center gap-1 border border-border rounded-md overflow-hidden">
      <a href={pathname} data-lang-link="de" hrefLang="de" className={cls(language === 'de')} aria-label="Deutsch">DE</a>
      <a href={`/it${pathname === '/' ? '/' : pathname}`} data-lang-link="it" hrefLang="it" className={cls(language === 'it')} aria-label="Italiano">IT</a>
    </div>
  )
}
