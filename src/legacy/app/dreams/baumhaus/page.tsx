'use client'

import { LoadingImage } from "@/components/loading-image"
import Link from "next/link"
import { ArrowLeft } from 'lucide-react'
import { Footer } from "@/components/footer"
import { useLanguage } from "@/contexts/LanguageContext"

const translations = {
  de: {
    backLink: "Zurück zu den Träumen",
    title: "Baumhaus",
    subtitle: "Ein nachhaltiges Baumhaus als Rückzugsort und Aussichtsplattform",
    visionTitle: "Die Vision",
    visionText: "Hoch oben in den Bäumen, umgeben von Blättern und dem Gesang der Vögel, entsteht unser Baumhaus - ein magischer Ort der Ruhe und des Staunens.",
    featuresTitle: "Besonderheiten",
    features: [
      "Nachhaltige Bauweise mit lokalen Materialien",
      "360° Aussicht über das Centovalli",
      "Rückzugsort für Meditation und Entspannung",
      "Aussichtsplattform für Naturbeobachtung"
    ],
    designTitle: "Nachhaltiges Design",
    materialsTitle: "Materialien",
    materialsText: "Verwendung von lokalem Holz aus nachhaltiger Forstwirtschaft, recycelte Materialien und umweltfreundliche Behandlungen.",
    integrationTitle: "Integration",
    integrationText: "Das Baumhaus wird behutsam in die bestehende Baumstruktur integriert, ohne den Baum zu schädigen oder das Ökosystem zu stören.",
    closingText: "Ein Ort, wo Träume Wurzeln schlagen und die Seele fliegen lernt.",
    imageAlt: "Baumhaus Vision"
  },
  it: {
    backLink: "Torna ai sogni",
    title: "Casa sull'albero",
    subtitle: "Una casa sull'albero sostenibile come rifugio e piattaforma panoramica",
    visionTitle: "La visione",
    visionText: "In alto tra gli alberi, circondati da foglie e dal canto degli uccelli, nasce la nostra casa sull'albero - un luogo magico di pace e meraviglia.",
    featuresTitle: "Caratteristiche",
    features: [
      "Costruzione sostenibile con materiali locali",
      "Vista a 360° sulla Centovalli",
      "Rifugio per meditazione e relax",
      "Piattaforma panoramica per l'osservazione della natura"
    ],
    designTitle: "Design sostenibile",
    materialsTitle: "Materiali",
    materialsText: "Utilizzo di legno locale da silvicoltura sostenibile, materiali riciclati e trattamenti ecologici.",
    integrationTitle: "Integrazione",
    integrationText: "La casa sull'albero sarà integrata delicatamente nella struttura arborea esistente, senza danneggiare l'albero o disturbare l'ecosistema.",
    closingText: "Un luogo dove i sogni mettono radici e l'anima impara a volare.",
    imageAlt: "Visione casa sull'albero"
  }
}

export default function BaumhausPage() {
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
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {t.subtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="relative h-64 md:h-80 rounded-lg overflow-hidden">
              <LoadingImage src="/whimsical-treehouse.png" alt={t.imageAlt} fill className="object-cover" />
            </div>
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-3">{t.visionTitle}</h2>
                <p className="text-muted-foreground">
                  {t.visionText}
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">{t.featuresTitle}</h3>
                <ul className="space-y-2 text-muted-foreground">
                  {t.features.map((feature, index) => (
                    <li key={index}>• {feature}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-card rounded-lg p-8 mb-8 border">
            <h2 className="text-2xl font-bold mb-4">{t.designTitle}</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold mb-2">{t.materialsTitle}</h3>
                <p className="text-muted-foreground">
                  {t.materialsText}
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">{t.integrationTitle}</h3>
                <p className="text-muted-foreground">
                  {t.integrationText}
                </p>
              </div>
            </div>
          </div>

          <div className="text-center">
            <p className="text-lg text-muted-foreground mb-6">
              {t.closingText}
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
