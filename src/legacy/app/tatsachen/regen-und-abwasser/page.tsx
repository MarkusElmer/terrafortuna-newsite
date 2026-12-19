'use client'

import Link from "next/link"
import { LoadingImage } from "@/components/loading-image"
import { ArrowLeft } from 'lucide-react'
import { ZoomableImage } from "@/components/zoomable-image"
import { useLanguage } from "@/contexts/LanguageContext"

const translations = {
  de: {
    title: "Regen- und Abwasser",
    subtitle: "Wie wir Regenwasser sammeln und Grauwasser filtern, um unseren Garten und unsere Pflanzen nachhaltig zu bewässern.",
    rainTitle: "Regenwassersammlung: Einfach und effektiv",
    rainText: "Das Regenwasser von den Dächern sammeln wir in IBC Tanks und weiteren, kleineren Behältern. Wir Pumpen es von da in den Garten. Während des Hochsommers wird das Wasser trotzdem immer knapp das es oft wochenlang keinen Tropfen regnet.",
    greyTitle: "Grauwassernutzung: Kreislaufwirtschaft im Kleinen",
    greyText1: "Grauwasser ist leicht verschmutztes Abwasser aus Dusche, Waschbecken und Waschmaschine (nicht aus der Toilette). Anstatt dieses Wasser ungenutzt abfliessen zu lassen, filtern wir es und führen es wieder dem Kreislauf zu, indem wir damit Bäume und Sträucher giessen.",
    greyText2: "Wichtig: Man darf nur biologisch Abbaubares die Abflüsse runterlassen. Wir verwenden selbstgemachte, Lebensmittelechte Seife zum Duschen und Waschen. So wird das Abwasser sogar zum Dünger.",
    backLink: "Alle TatSachen",
    imageAlts: {
      water: "Kristallklares Wasser in einem natürlichen Bachlauf",
      rain: "IBC-Container zur Regenwassersammlung im Garten"
    }
  },
  it: {
    title: "Acqua piovana e acque reflue",
    subtitle: "Come raccogliamo l'acqua piovana e filtriamo le acque grigie per irrigare in modo sostenibile il nostro giardino e le nostre piante.",
    rainTitle: "Raccolta acqua piovana: Semplice ed efficace",
    rainText: "Raccogliamo l'acqua piovana dai tetti in serbatoi IBC e altri contenitori più piccoli. Da lì la pompiamo nel giardino. Durante la piena estate l'acqua diventa comunque sempre scarsa perché spesso non piove per settimane.",
    greyTitle: "Utilizzo acque grigie: Economia circolare in piccolo",
    greyText1: "Le acque grigie sono acque reflue leggermente sporche provenienti da doccia, lavandino e lavatrice (non dal WC). Invece di far defluire quest'acqua inutilizzata, la filtriamo e la reintroduciamo nel ciclo irrigando alberi e arbusti.",
    greyText2: "Importante: Si possono far scorrere negli scarichi solo sostanze biodegradabili. Usiamo sapone fatto in casa e commestibile per doccia e lavaggio. Così le acque reflue diventano anche fertilizzante.",
    backLink: "Tutti i Fatti",
    imageAlts: {
      water: "Acqua cristallina in un corso d'acqua naturale",
      rain: "Container IBC per la raccolta dell'acqua piovana in giardino"
    }
  }
}

export default function RegenUndAbwasserPage() {
  const { language } = useLanguage()
  const t = translations[language]

  return (
    <div className="min-h-screen bg-background">
      <div className="pt-20"></div>
      <div className="container mx-auto px-4 py-8">
        <article className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-6xl font-bold text-foreground mb-4">{t.title}</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">{t.subtitle}</p>
          </div>

          <div className="relative h-64 md:h-96 rounded-lg overflow-hidden mb-12">
            <LoadingImage src="/wasser.jpg" alt={t.imageAlts.water} fill className="object-cover" />
          </div>

          <div className="prose prose-lg max-w-none">
            <h2>{t.rainTitle}</h2>
            <p>{t.rainText}</p>

            <div className="relative h-64 md:h-96 rounded-lg overflow-hidden mb-12">
              <ZoomableImage src="/regenwasser.jpg" alt={t.imageAlts.rain} fill className="object-cover" containerClassName="w-full h-full" />
            </div>

            <h2>{t.greyTitle}</h2>
            <p>{t.greyText1}</p>
            <p>{t.greyText2}</p>
          </div>

          <div className="mt-12 pt-8 border-t">
            <Link href="/tatsachen#top" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors">
              <ArrowLeft className="w-4 h-4" />
              {t.backLink}
            </Link>
          </div>
        </article>
      </div>
    </div>
  )
}
