'use client'

import type { Metadata } from "next"
import { LoadingImage } from "@/components/loading-image"
import Link from "next/link"
import { ArrowLeft } from 'lucide-react'
import { Badge } from "@/components/ui/badge"
import { useLanguage } from "@/contexts/LanguageContext"

const translations = {
  de: {
    backLink: "Zurück zu den Träumen",
    status: "Laufend",
    title: "Gemüse im Überfluss",
    subtitle: "Aufbau fruchtbarer Böden für regionalen Gemüseanbau und Selbstversorgung durch nachhaltige Anbaumethoden.",
    visionTitle: "Unsere Vision",
    visionP1: "Wir träumen von einem Garten, der uns das ganze Jahr über mit frischem, gesundem Gemüse versorgt. Durch den Aufbau fruchtbarer Böden und die Anwendung nachhaltiger Anbaumethoden wollen wir eine Fülle an Nahrungsmitteln produzieren.",
    visionP2: "Unser Ziel ist es, nicht nur unseren eigenen Bedarf zu decken, sondern auch überschüssiges Gemüse mit der Gemeinschaft zu teilen und lokale Kreisläufe zu stärken.",
    methodsTitle: "Unsere Methoden",
    method1Title: "Biologisch Gärtnern",
    method1Text: "Nachhaltige Anbaumethoden, die natürliche Kreisläufe nutzen und den Boden langfristig verbessern.",
    method2Title: "Kompostierung",
    method2Text: "Organische Abfälle werden zu wertvollem Humus verarbeitet, der unsere Böden nährt und belebt.",
    method3Title: "Bodenaufbau zum Gemüseanbau",
    method3Text: "Bodenbedeckung schützt vor Austrocknung, unterdrückt Unkraut und fördert das Bodenleben.",
    imageAlts: {
      main: "Reiche Gemüseernte mit Zucchini, Gurken und Beeren",
      harvest2: "Vielfältige Tomatenernte in verschiedenen Sorten und Farben",
      harvest3: "Grüne Tomaten mit roten Chili-Schoten"
    }
  },
  it: {
    backLink: "Torna ai sogni",
    status: "In corso",
    title: "Verdure in abbondanza",
    subtitle: "Costruzione di terreni fertili per la coltivazione di ortaggi regionali e l'autosufficienza attraverso metodi di coltivazione sostenibili.",
    visionTitle: "La nostra visione",
    visionP1: "Sogniamo un giardino che ci fornisca verdure fresche e sane tutto l'anno. Attraverso la costruzione di terreni fertili e l'applicazione di metodi di coltivazione sostenibili, vogliamo produrre un'abbondanza di cibo.",
    visionP2: "Il nostro obiettivo non è solo coprire il nostro fabbisogno, ma anche condividere le verdure in eccesso con la comunità e rafforzare i cicli locali.",
    methodsTitle: "I nostri metodi",
    method1Title: "Giardinaggio biologico",
    method1Text: "Metodi di coltivazione sostenibili che utilizzano i cicli naturali e migliorano il terreno a lungo termine.",
    method2Title: "Compostaggio",
    method2Text: "I rifiuti organici vengono trasformati in humus prezioso che nutre e vivifica i nostri terreni.",
    method3Title: "Costruzione del suolo per la coltivazione di ortaggi",
    method3Text: "La copertura del suolo protegge dall'essiccazione, sopprime le erbacce e favorisce la vita del suolo.",
    imageAlts: {
      main: "Ricco raccolto di verdure con zucchine, cetrioli e bacche",
      harvest2: "Raccolto diversificato di pomodori in diverse varietà e colori",
      harvest3: "Pomodori verdi con peperoncini rossi"
    }
  }
}

export default function GemuseImUeberflussPage() {
  const { language } = useLanguage()
  const t = translations[language]

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-24 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link
            href="/dreams"
            className="inline-flex items-center text-primary hover:text-primary/80 transition-colors"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            {t.backLink}
          </Link>
        </div>

        <div className="text-center mb-12">
          <Badge className="mb-4 bg-orange-100 text-orange-800">{t.status}</Badge>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">{t.title}</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            {t.subtitle}
          </p>
        </div>

        <div className="mb-12">
          <LoadingImage
            src="/ernte.jpg"
            alt={t.imageAlts.main}
            width={1200}
            height={600}
            className="w-full h-[400px] md:h-[500px] object-cover rounded-lg"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div>
            <LoadingImage
              src="/ernte2.jpg"
              alt={t.imageAlts.harvest2}
              width={600}
              height={400}
              className="w-full h-[300px] object-cover rounded-lg"
            />
          </div>
          <div>
            <LoadingImage
              src="/ernte3.jpg"
              alt={t.imageAlts.harvest3}
              width={600}
              height={400}
              className="w-full h-[300px] object-cover rounded-lg"
            />
          </div>
        </div>

        <div className="mb-16 max-w-3xl mx-auto">
          <div className="bg-card border rounded-lg p-8">
            <h2 className="text-3xl font-bold mb-6">{t.visionTitle}</h2>
            <p className="text-muted-foreground mb-4">{t.visionP1}</p>
            <p className="text-muted-foreground">{t.visionP2}</p>
          </div>
        </div>

        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">{t.methodsTitle}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="border rounded-lg p-6 bg-card">
              <h3 className="text-xl font-bold mb-3">{t.method1Title}</h3>
              <p className="text-muted-foreground">{t.method1Text}</p>
            </div>
            <div className="border rounded-lg p-6 bg-card">
              <h3 className="text-xl font-bold mb-3">{t.method2Title}</h3>
              <p className="text-muted-foreground">{t.method2Text}</p>
            </div>
            <div className="border rounded-lg p-6 bg-card">
              <h3 className="text-xl font-bold mb-3">{t.method3Title}</h3>
              <p className="text-muted-foreground">{t.method3Text}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
