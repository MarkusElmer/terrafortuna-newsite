'use client'

import Link from "next/link"
import { ArrowLeft } from 'lucide-react'
import { ZoomableImage } from "@/components/zoomable-image"
import { useLanguage } from "@/contexts/LanguageContext"

const translations = {
  de: {
    backLink: "Zurück zu TatSachen",
    title: "Gewächs- und Tomatenhaus aus alten Fenstern",
    subtitle: "Aus alten Fenstern bauen wir ein einfaches Gewächshaus.",
    whyTitle: "Warum alte Fenster für den Gewächshausbau verwenden?",
    whyText: "Der Bau eines Gewächshauses aus alten Fenstern ist nicht nur eine umweltfreundliche Alternative zu kommerziellen Lösungen, sondern verleiht Ihrem Garten auch einen einzigartigen, rustikalen Charme. Alte Fenster sind oft kostengünstig oder sogar kostenlos erhältlich und bieten bereits die perfekte Struktur für Wände und Dach eines Gewächshauses.",
    allLink: "Alle TatSachen",
    imageAlts: {
      main: "Gewächshaus aus alten Fenstern",
      tomatoes: "Tomaten im Gewächshaus",
      seedlings: "Setzlinge im Gewächshaus"
    }
  },
  it: {
    backLink: "Torna a Fatti",
    title: "Serra e casa dei pomodori da vecchie finestre",
    subtitle: "Da vecchie finestre costruiamo una semplice serra.",
    whyTitle: "Perché utilizzare vecchie finestre per la costruzione di serre?",
    whyText: "La costruzione di una serra da vecchie finestre non è solo un'alternativa ecologica alle soluzioni commerciali, ma conferisce anche al vostro giardino un fascino unico e rustico. Le vecchie finestre sono spesso economiche o addirittura gratuite e offrono già la struttura perfetta per le pareti e il tetto di una serra.",
    allLink: "Tutti i Fatti",
    imageAlts: {
      main: "Serra da vecchie finestre",
      tomatoes: "Pomodori nella serra",
      seedlings: "Piantine nella serra"
    }
  }
}

export default function GewaechsUndTomatenhausPage() {
  const { language } = useLanguage()
  const t = translations[language]

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <Link href="/tatsachen" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          {t.backLink}
        </Link>

        <article className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-6xl font-bold text-foreground mb-4">{t.title}</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">{t.subtitle}</p>
          </div>

          <div className="relative h-64 md:h-96 rounded-lg overflow-hidden mb-12">
            <ZoomableImage src="/gewaechshaus-hang.jpg" alt={t.imageAlts.main} fill className="object-cover" containerClassName="w-full h-full" />
          </div>

          <div className="prose prose-lg max-w-none">
            <h2>{t.whyTitle}</h2>
            <p>{t.whyText}</p>

            <div className="grid md:grid-cols-2 gap-8 my-8">
              <div className="relative h-64 rounded-lg overflow-hidden">
                <ZoomableImage src="/gewaechshaus-tomaten.jpg" alt={t.imageAlts.tomatoes} fill className="object-cover" containerClassName="w-full h-full" />
              </div>
              <div className="relative h-64 rounded-lg overflow-hidden">
                <ZoomableImage src="/gewaechshaus-setzlinge.jpg" alt={t.imageAlts.seedlings} fill className="object-cover" containerClassName="w-full h-full" />
              </div>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t">
            <Link href="/tatsachen#top" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors">
              <ArrowLeft className="w-4 h-4" />
              {t.allLink}
            </Link>
          </div>
        </article>
      </div>
    </div>
  )
}
