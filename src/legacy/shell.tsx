import type { ReactNode } from 'react'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { LanguageProvider, type Language } from '@/contexts/LanguageContext'

/** Ersetzt app/layout.tsx: Header, Inhalt, Footer mit fester Sprache */
export function Shell({ language, pathname, children }: { language: Language; pathname: string; children: ReactNode }) {
  return (
    <LanguageProvider language={language} pathname={pathname}>
      <Header />
      {children}
      <Footer />
    </LanguageProvider>
  )
}
