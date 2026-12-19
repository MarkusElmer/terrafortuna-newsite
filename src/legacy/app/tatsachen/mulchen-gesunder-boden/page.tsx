'use client'

import Image from "next/image"
import Link from "next/link"
import { ArrowLeft } from 'lucide-react'
import { ZoomableImage } from "@/components/zoomable-image"
import { useLanguage } from "@/contexts/LanguageContext"

const translations = {
  de: {
    backLink: "Zurück zum Blog",
    title: "Bodenaufbau zum Gemüseanbau",
    subtitle: "Wie wir mit Mulch, Kompost, Schafwolle, Kalk und Mist den Boden aufbauen",
    mainText: "Der Boden im Garten Vignascia ist sehr mager, sandig fast staubig trocken. Die Böden im Tessin sind meistens sauer da es hier kein Kalkgesten in den Bergen gibt, sondern Gneis und Granit die kein Kalk Enthalten. Auch im Wasser haben wir daher kein Kalk. Das mag für die Kaffeemaschine gut sein aber im Garten fehlt Kalk. Die meisten Gemüsearten bevorzugen neutralen Boden. Am einfachsten würde man guten Humus draufpacken und loslegen. Wir haben es aber nicht so eilig und versuchen daher den Boden langsam aufzubauen. Wir machen Kompost, bringen Schafwolle in den Boden, Mulchen mit Heu und Laub und mischen Kalk, Asche und Gesteinsmehl unter. Asche ist alkalisch, also das Gegenteil von Sauer, so hilft das Heizen mit Holz unserem Garten bessere Erde zu schaffen. Unser Nachbar hat Hochlandrider deren Mist wir auch auf die Beete ausbringen. So wird der Boden langsam aber sicher immer besser.",
    whyTitle: "Warum Mulchen?",
    whyText: "Mulchen bezeichnet das Bedecken des Bodens mit organischem Material. Stroh, Laub, Mist die mit der Zeit verrotten und so den Boden mit Nährstoffen anreichern. Durch die Bedeckung wächst viel weniger Unkraut und der Boden bleibt darunter länger feucht. Während kalten Perioden schützt das Mulch Material die Pflanzen vor Frost.",
    allLink: "Alle TatSachen",
    imageAlts: {
      main: "Gemüsebeet mit Strohmulch und wachsenden Pflanzen",
      garden: "Gemulchtes Beet mit Salat und Blick auf die Berge"
    }
  },
  it: {
    backLink: "Torna al blog",
    title: "Costruzione del suolo per la coltivazione di ortaggi",
    subtitle: "Come costruiamo il suolo con pacciame, compost, lana di pecora, calce e letame",
    mainText: "Il terreno nel giardino Vignascia è molto povero, sabbioso, quasi polveroso e secco. I terreni in Ticino sono per lo più acidi perché qui non ci sono rocce calcaree nelle montagne, ma gneiss e granito che non contengono calce. Anche nell'acqua non abbiamo quindi calce. Questo può essere buono per la macchina del caffè ma nel giardino manca la calce. La maggior parte degli ortaggi preferisce terreno neutro. Il modo più semplice sarebbe mettere buon humus e iniziare. Ma non abbiamo tanta fretta e quindi cerchiamo di costruire il terreno lentamente. Facciamo compost, mettiamo lana di pecora nel terreno, pacciamo con fieno e foglie e mescoliamo calce, cenere e farina di roccia. La cenere è alcalina, quindi l'opposto di acido, così il riscaldamento con legna aiuta il nostro giardino a creare terra migliore. Il nostro vicino ha bovini Highland il cui letame spargiamo anche sulle aiuole. Così il terreno diventa lentamente ma sicuramente sempre migliore.",
    whyTitle: "Perché pacciamare?",
    whyText: "Pacciamare significa coprire il terreno con materiale organico. Paglia, foglie, letame che marciscono nel tempo e arricchiscono così il terreno di nutrienti. Attraverso la copertura cresce molto meno erbaccia e il terreno rimane umido più a lungo. Durante i periodi freddi il materiale di pacciamatura protegge le piante dal gelo.",
    allLink: "Tutti i Fatti",
    imageAlts: {
      main: "Aiuola di ortaggi con pacciame di paglia e piante in crescita",
      garden: "Aiuola pacciamata con lattuga e vista sulle montagne"
    }
  }
}

export default function BlogPostPage() {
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
            <Image src="/straw-mulch-garden.jpeg" alt={t.imageAlts.main} fill className="object-cover" />
          </div>

          <div className="prose prose-lg max-w-none">
            <div className="grid md:grid-cols-2 gap-8 mb-12 items-stretch">
              <div className="relative min-h-[300px] h-full rounded-lg overflow-hidden">
                <ZoomableImage src="/bodenaufbau-vignascia.jpg" alt={t.imageAlts.garden} fill className="object-cover" containerClassName="w-full h-full" />
              </div>
              <div className="flex flex-col justify-center">
                <p>{t.mainText}</p>
              </div>
            </div>

            <h2>{t.whyTitle}</h2>
            <p>{t.whyText}</p>
          </div>

          <div className="mt-12 pt-8 border-t border-border">
            <Link href="/tatsachen#top" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors text-lg font-medium">
              <ArrowLeft className="w-5 h-5" />
              {t.allLink}
            </Link>
          </div>
        </article>
      </div>
    </div>
  )
}
