'use client'

import { LoadingImage } from "@/components/loading-image"
import Link from "next/link"
import { ArrowLeft } from 'lucide-react'
import { useLanguage } from "@/contexts/LanguageContext"

const translations = {
  de: {
    backLink: "Zurück zu den Träumen",
    title: "Hobbitsauna",
    subtitle: "Unser Traum von einer gemütlichen Hobbitsauna für Entspannung in der Natur",
    imageCaption: "Erste Entwürfe und technische Skizzen für unsere Hobbitsauna",
    description: "Schon lange träumen wir davon, ein kleines Hobbit-Haus selbst zu bauen. Eine Sauna ist weit oben auf unserer To-do-Liste, jedoch verzögert sich die Ausführung immer wieder aufgrund anderer Projekte. Wir wissen nicht genau wann, aber früher oder später bauen wir aus Holz, Lehm, Sand und Steinen eine Sauna.",
    visionTitle: "Unsere Vision",
    vision: [
      "Teilweise in den Hang eingelassen, ähnlich einem Hobbit-Haus",
      "Ein begrüntes Dach, das sich in die Landschaft einfügt",
      "Aus lokalen, nachhaltigen Materialien",
      "Mit Holz aus unserem eigenen Wald beheizt",
      "Einen Ruhebereich mit Blick auf die Berge",
      "Einen kleinen Tauchpool oder eine Außendusche mit Regenwasser"
    ],
    statusTitle: "Aktueller Stand & Nächste Schritte",
    doneTitle: "Bisher haben wir",
    done: [
      "Den Harvia-Saunaofen erworben und getestet",
      "Einen geeigneten Platz am Hang mit schöner Aussicht gefunden",
      "Erste Entwürfe für die Hobbit-ähnliche Konstruktion gezeichnet",
      "Begonnen, Holz aus unserem Wald für den Bau zu sammeln"
    ],
    planTitle: "In den kommenden Monaten planen wir",
    plan: [
      "Den Hang auszuheben und die Rückwand zu stabilisieren",
      "Die Fundamente aus Steinen legen",
      "Die Holzkonstruktion zu errichten",
      "Cord-Wood Wand aus Rundholz, Lehm und Sand bauen",
      "Das Dach zu begrünen",
      "Den Ofen installieren",
      "Regenwasser sammeln"
    ],
    closingText: "Wir freuen uns darauf, diesen Traum Wirklichkeit werden zu lassen und laden euch ein, den Fortschritt dieses Projekts zu verfolgen. Vielleicht könnt ihr ja eines Tages selbst die wohltuende Wärme unserer Hobbitsauna genießen!",
    imageAlts: {
      sauna1: "Harvia-Saunaofen in rustikaler Umgebung",
      planning: "Handgezeichnete Planungsskizzen für die Hobbitsauna mit verschiedenen Ansichten und Maßen"
    }
  },
  it: {
    backLink: "Torna ai sogni",
    title: "Sauna Hobbit",
    subtitle: "Il nostro sogno di una sauna Hobbit accogliente per il relax nella natura",
    imageCaption: "Primi progetti e schizzi tecnici per la nostra sauna Hobbit",
    description: "Da tempo sogniamo di costruire una piccola casa Hobbit. Una sauna è in cima alla nostra lista delle cose da fare, ma l'esecuzione viene sempre ritardata a causa di altri progetti. Non sappiamo esattamente quando, ma prima o poi costruiremo una sauna con legno, argilla, sabbia e pietre.",
    visionTitle: "La nostra visione",
    vision: [
      "Parzialmente incassata nel pendio, simile a una casa Hobbit",
      "Un tetto verde che si integra nel paesaggio",
      "Realizzata con materiali locali e sostenibili",
      "Riscaldata con legna del nostro bosco",
      "Un'area relax con vista sulle montagne",
      "Una piccola piscina per immersioni o una doccia esterna con acqua piovana"
    ],
    statusTitle: "Stato attuale e prossimi passi",
    doneTitle: "Finora abbiamo",
    done: [
      "Acquistato e testato la stufa per sauna Harvia",
      "Trovato un posto adatto sul pendio con una bella vista",
      "Disegnato i primi progetti per la costruzione simile a Hobbit",
      "Iniziato a raccogliere legna dal nostro bosco per la costruzione"
    ],
    planTitle: "Nei prossimi mesi pianifichiamo di",
    plan: [
      "Scavare il pendio e stabilizzare la parete posteriore",
      "Posare le fondamenta in pietra",
      "Erigere la struttura in legno",
      "Costruire un muro Cord-Wood con tronchi, argilla e sabbia",
      "Rendere verde il tetto",
      "Installare la stufa",
      "Raccogliere acqua piovana"
    ],
    closingText: "Non vediamo l'ora di realizzare questo sogno e vi invitiamo a seguire i progressi di questo progetto. Forse un giorno potrete godervi voi stessi il calore benefico della nostra sauna Hobbit!",
    imageAlts: {
      sauna1: "Stufa per sauna Harvia in ambiente rustico",
      planning: "Schizzi di pianificazione disegnati a mano per la sauna Hobbit con diverse viste e misure"
    }
  }
}

export default function HobbitsaunaPage() {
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
            <div className="space-y-6">
              <div className="relative h-64 md:h-80 rounded-lg overflow-hidden">
                <LoadingImage src="/sauna1.jpg" alt={t.imageAlts.sauna1} fill className="object-cover" />
              </div>
              <div className="relative h-64 md:h-80 rounded-lg overflow-hidden shadow-lg">
                <LoadingImage src="/sauna-planung.jpg" alt={t.imageAlts.planning} fill className="object-cover" />
              </div>
              <p className="text-center text-muted-foreground text-sm">{t.imageCaption}</p>
            </div>
            <div className="space-y-6">
              <div>
                <p className="text-muted-foreground">{t.description}</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">{t.visionTitle}</h3>
                <ul className="space-y-2 text-muted-foreground">
                  {t.vision.map((item, i) => <li key={i}>• {item}</li>)}
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-card rounded-lg p-8 mb-8 border">
            <h2 className="text-2xl font-bold mb-4">{t.statusTitle}</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold mb-2">{t.doneTitle}</h3>
                <ul className="space-y-1 text-muted-foreground">
                  {t.done.map((item, i) => <li key={i}>• {item}</li>)}
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">{t.planTitle}</h3>
                <ul className="space-y-1 text-muted-foreground">
                  {t.plan.map((item, i) => <li key={i}>• {item}</li>)}
                </ul>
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
