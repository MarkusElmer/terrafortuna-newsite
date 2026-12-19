'use client'

import Link from "next/link"
import { ArrowLeft } from 'lucide-react'
import { ZoomableImage } from "@/components/zoomable-image"
import { useLanguage } from "@/contexts/LanguageContext"

const translations = {
  de: {
    backLink: "Zurück zu TatSachen",
    title: "Hangbeete",
    subtitle: "Mit Terrassen und Krainderwänden machen wir steile Bereiche nutzbar",
    slopeTitle: "Steile Hänge nutzbar machen",
    slopeText: "Hänge stellen Gärtner oft vor Herausforderungen: Erosion, schwierige Bewässerung und rutschende Erde. Doch mit der richtigen Terrassierung verwandeln wir diese scheinbaren Nachteile in Vorteile. Hangbeete bieten verschiedene Mikroklimazonen, verbesserte Drainage und eine effiziente Raumnutzung. Die Eidechsen nutzen die Terrassen gerne zum Sonnen und Wildbienen nisten in den Gängen im Holz. Das Holz haben wir zum Teil aus unserem Wald, zum Teil sind es Resthölzer von unserem Nachbarn.",
    allLink: "Alle TatSachen",
    imageAlts: {
      main: "Terrassierte Hangbeete mit verschiedenen Gemüsepflanzen",
      krainer: "Krainer Hangbeet mit Kräutern",
      terraces: "Hangbeete Terrassen",
      detail: "Hangbeet Detail"
    }
  },
  it: {
    backLink: "Torna a Fatti",
    title: "Aiuole su pendio",
    subtitle: "Con terrazze e muri Krainer rendiamo utilizzabili le aree ripide",
    slopeTitle: "Rendere utilizzabili i pendii ripidi",
    slopeText: "I pendii spesso pongono sfide ai giardinieri: erosione, irrigazione difficile e terra che scivola. Ma con la giusta terrazzatura trasformiamo questi apparenti svantaggi in vantaggi. Le aiuole su pendio offrono diverse microzone climatiche, drenaggio migliorato e un uso efficiente dello spazio. Le lucertole usano volentieri le terrazze per prendere il sole e le api selvatiche nidificano nei passaggi nel legno. Il legno lo abbiamo in parte dal nostro bosco, in parte sono legni di scarto del nostro vicino.",
    allLink: "Tutti i Fatti",
    imageAlts: {
      main: "Aiuole su pendio terrazzate con diverse piante di ortaggi",
      krainer: "Aiuola su pendio Krainer con erbe aromatiche",
      terraces: "Terrazze aiuole su pendio",
      detail: "Dettaglio aiuola su pendio"
    }
  }
}

export default function HangbeeteAnlegenPage() {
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
            <ZoomableImage src="/terraced-garden-beds.jpeg" alt={t.imageAlts.main} fill className="object-cover" containerClassName="w-full h-full" />
          </div>

          <div className="prose prose-lg max-w-none">
            <h2>{t.slopeTitle}</h2>
            <p>{t.slopeText}</p>

            <div className="relative h-64 md:h-96 rounded-lg overflow-hidden my-8">
              <ZoomableImage src="/hangbeet-krainer.jpg" alt={t.imageAlts.krainer} fill className="object-cover" containerClassName="w-full h-full" />
            </div>

            <div className="grid md:grid-cols-2 gap-8 my-8">
              <div className="relative h-64 rounded-lg overflow-hidden">
                <ZoomableImage src="/hangbeet-terrassen.jpg" alt={t.imageAlts.terraces} fill className="object-cover" containerClassName="w-full h-full" />
              </div>
              <div className="relative h-64 rounded-lg overflow-hidden">
                <ZoomableImage src="/hangbeet-detail.jpg" alt={t.imageAlts.detail} fill className="object-cover" containerClassName="w-full h-full" />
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
