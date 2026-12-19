'use client'

import { DreamBubbles } from "@/components/dream-bubbles"
import { useLanguage } from "@/contexts/LanguageContext"

const translations = {
  de: {
    title: "Träume",
    description: "Hier sind unsere Ideen, Visionen und laufenden Projekte. Klicke auf einen Traum, um mehr zu erfahren."
  },
  it: {
    title: "Sogni",
    description: "Qui ci sono le nostre idee, visioni e progetti in corso. Clicca su un sogno per saperne di più."
  }
}

export default function DreamsPage() {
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
        </div>
      </section>
      <DreamBubbles />
    </main>
  )
}
