'use client'

import { ContactContent } from "@/components/contact-content"
import { useLanguage } from "@/contexts/LanguageContext"

const translations = {
  de: {
    title: "Kontakt"
  },
  it: {
    title: "Contatto"
  }
}

export default function ContactPage() {
  const { language } = useLanguage()
  const t = translations[language]

  return (
    <main className="min-h-screen">
      <div className="pt-20"></div>
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4">{t.title}</h1>
            <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
          </div>

          <ContactContent />
        </div>
      </section>
    </main>
  )
}
