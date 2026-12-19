'use client'

import { LoadingImage } from "@/components/loading-image"
import Link from "next/link"
import { ArrowLeft } from 'lucide-react'
import { Footer } from "@/components/footer"
import { useLanguage } from "@/contexts/LanguageContext"

const translations = {
  de: {
    backLink: "Zurück zu den Träumen",
    title: "Kräuterspirale",
    subtitle: "Eine große Kräuterspirale mit mediterranen und alpinen Zonen",
    designTitle: "Permakultur-Design",
    designText: "Eine spiralförmige Struktur, die verschiedene Mikroklimazonen schafft und auf kleinstem Raum eine große Vielfalt an Kräutern ermöglicht.",
    zonesTitle: "Klimazonen",
    zones: [
      "Mediterrane Zone: Rosmarin, Thymian, Oregano",
      "Gemäßigte Zone: Salbei, Lavendel, Majoran",
      "Feuchte Zone: Petersilie, Schnittlauch, Minze",
      "Wasserstelle: Brunnenkresse, Wasserminze"
    ],
    diversityTitle: "Funktionale Vielfalt",
    kitchenTitle: "Küchenkräuter",
    kitchenText: "Frische Kräuter für die tägliche Küche, direkt vor der Haustür und immer griffbereit.",
    healingTitle: "Heilpflanzen",
    healingText: "Traditionelle Heilkräuter für Tees, Tinkturen und natürliche Hausapotheke.",
    insectsTitle: "Insektenparadies",
    insectsText: "Blühende Kräuter locken Bienen, Schmetterlinge und andere nützliche Insekten an.",
    closingText: "Eine Spirale des Lebens, wo jede Windung neue Düfte und Geschmäcker offenbart.",
    imageAlt: "Kräuterspirale Vision"
  },
  it: {
    backLink: "Torna ai sogni",
    title: "Spirale di erbe aromatiche",
    subtitle: "Una grande spirale di erbe con zone mediterranee e alpine",
    designTitle: "Design di permacultura",
    designText: "Una struttura a spirale che crea diverse microzone climatiche e permette una grande varietà di erbe in uno spazio minimo.",
    zonesTitle: "Zone climatiche",
    zones: [
      "Zona mediterranea: Rosmarino, Timo, Origano",
      "Zona temperata: Salvia, Lavanda, Maggiorana",
      "Zona umida: Prezzemolo, Erba cipollina, Menta",
      "Punto d'acqua: Crescione, Menta acquatica"
    ],
    diversityTitle: "Diversità funzionale",
    kitchenTitle: "Erbe da cucina",
    kitchenText: "Erbe fresche per la cucina quotidiana, direttamente davanti alla porta e sempre a portata di mano.",
    healingTitle: "Piante medicinali",
    healingText: "Erbe medicinali tradizionali per tisane, tinture e farmacia naturale domestica.",
    insectsTitle: "Paradiso degli insetti",
    insectsText: "Le erbe in fiore attirano api, farfalle e altri insetti utili.",
    closingText: "Una spirale della vita, dove ogni giro rivela nuovi profumi e sapori.",
    imageAlt: "Visione spirale di erbe aromatiche"
  }
}

export default function KraeuterspirallePage() {
  const { language } = useLanguage()
  const t = translations[language]

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-24 sm:px-6 lg:px-8">
        <Link
          href="/dreams"
          className="inline-flex items-center gap-2 text-primary hover:text-primary/80 mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          {t.backLink}
        </Link>

        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">{t.title}</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">{t.subtitle}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="relative h-64 md:h-80 rounded-lg overflow-hidden">
              <LoadingImage src="/herb-spiral.png" alt={t.imageAlt} fill className="object-cover" />
            </div>
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-3">{t.designTitle}</h2>
                <p className="text-muted-foreground">{t.designText}</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">{t.zonesTitle}</h3>
                <ul className="space-y-2 text-muted-foreground">
                  {t.zones.map((zone, i) => <li key={i}>• {zone}</li>)}
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-card rounded-lg p-8 mb-8 border">
            <h2 className="text-2xl font-bold mb-4">{t.diversityTitle}</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <h3 className="text-lg font-semibold mb-2">{t.kitchenTitle}</h3>
                <p className="text-muted-foreground">{t.kitchenText}</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">{t.healingTitle}</h3>
                <p className="text-muted-foreground">{t.healingText}</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">{t.insectsTitle}</h3>
                <p className="text-muted-foreground">{t.insectsText}</p>
              </div>
            </div>
          </div>

          <div className="text-center">
            <p className="text-lg text-muted-foreground mb-6">{t.closingText}</p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
