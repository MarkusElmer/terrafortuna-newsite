'use client'

import { LoadingImage } from "@/components/loading-image"
import Link from "next/link"
import { ArrowLeft } from 'lucide-react'
import { useLanguage } from "@/contexts/LanguageContext"

const translations = {
  de: {
    backLink: "Zurück zu den Träumen",
    title: "Janis Restaurieren",
    subtitle: "Restaurierung unseres VW Busses Janis für neue Abenteuer",
    companionTitle: "Unser treuer Begleiter",
    companionText: "Janis, unser geliebter VW Bus, hat uns schon auf viele Abenteuer begleitet. Jetzt ist es Zeit, ihm die Liebe und Pflege zu geben, die er verdient.",
    planTitle: "Restaurierungsplan",
    planText: "Der Rost hat Janis sehr zugesetzt und es müssen Blechteile ersetzt, und neu lackiert werden",
    closingText: "Alte Liebe rostet nicht - sie wird nur schöner mit der Zeit.",
    imageAlt: "VW Bus Janis in der Berglandschaft"
  },
  it: {
    backLink: "Torna ai sogni",
    title: "Restaurare Janis",
    subtitle: "Restauro del nostro VW Bus Janis per nuove avventure",
    companionTitle: "Il nostro fedele compagno",
    companionText: "Janis, il nostro amato VW Bus, ci ha già accompagnato in molte avventure. Ora è il momento di dargli l'amore e la cura che merita.",
    planTitle: "Piano di restauro",
    planText: "La ruggine ha danneggiato molto Janis e devono essere sostituite le parti in lamiera e riverniciato",
    closingText: "Il vecchio amore non arrugginisce - diventa solo più bello con il tempo.",
    imageAlt: "VW Bus Janis nel paesaggio montano"
  }
}

export default function JanisRestaurierenPage() {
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
              <LoadingImage src="/janis.jpg" alt={t.imageAlt} fill className="object-cover" />
            </div>
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-3">{t.companionTitle}</h2>
                <p className="text-muted-foreground">{t.companionText}</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">{t.planTitle}</h3>
                <p className="text-muted-foreground">{t.planText}</p>
              </div>
            </div>
          </div>

          <div className="text-center">
            <p className="text-lg text-muted-foreground mb-6">{t.closingText}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
