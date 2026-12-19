import { createContext, useContext, type ReactNode } from 'react'

export type Language = 'de' | 'it'

interface LanguageContextType {
  language: Language
  /** Pfad ohne Sprachpräfix, z.B. "/about" */
  pathname: string
  setLanguage: (lang: Language) => void
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

// Die Sprache steht beim Build fest: jede Seite gibt es als /… (DE) und /it/… (IT)
export function LanguageProvider({ children, language, pathname }: { children: ReactNode; language: Language; pathname: string }) {
  return (
    <LanguageContext.Provider value={{ language, pathname, setLanguage: () => {} }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider')
  }
  return context
}
