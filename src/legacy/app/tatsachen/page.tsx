'use client'

import { TatsachenList } from "@/components/tatsachen-list"
import { useLanguage } from "@/contexts/LanguageContext"

const translations = {
  de: {
    title: "TatSachen",
    description: "Sachen die wir getan haben. Hier teilen wir unsere umgesetzten Projekte und Erfahrungen rund um Permakultur, nachhaltiger Landwirtschaft und ein Leben im Einklang mit der Natur. Lass dich inspirieren."
  },
  it: {
    title: "Fatti",
    description: "Cose che abbiamo fatto. Qui condividiamo i nostri progetti realizzati e le esperienze riguardo alla permacultura, all'agricoltura sostenibile e a una vita in armonia con la natura. Lasciati ispirare."
  }
}

export default function TatsachenPage() {
  const { language } = useLanguage()
  const t = translations[language]

  return (
    <main className="min-h-screen">
      <div className="pt-20"></div> {/* Abstand für den fixen Header */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4">{t.title}</h1>
            <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
            <p className="max-w-3xl mx-auto text-muted-foreground">
              {t.description}
            </p>
          </div>

          <TatsachenList />
        </div>
      </section>
    </main>
  )
}
