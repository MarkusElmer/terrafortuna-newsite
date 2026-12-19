'use client'

import { LoadingImage } from "@/components/loading-image"
import Link from "next/link"
import { ArrowLeft } from 'lucide-react'
import { ZoomableImage } from "@/components/zoomable-image"
import { useLanguage } from "@/contexts/LanguageContext"

const translations = {
  de: {
    backLink: "Zurück zu TatSachen",
    title: "Pilzzucht auf Baumstämmen und im Garten",
    subtitle: "Vom Shiitake auf Baumstämmen bis zum Riesen-Träuschling im Gartenbeet",
    neitherTitle: "Weder Pflanze noch Tier",
    neitherText: "Pilze sind wahnsinnig faszinierend und sind weder Pflanze noch Tier. Sie bilden eine eigene Gattung. Was wir Pilz nennen, ist nur die Frucht, der Rest befindet sich im Boden und bildet grosse netzte aus Myzel. Dieses zersetzt Pflanzenreste wir Holz oder Laub.",
    growTitle: "Pilze selber züchten",
    growText1: "Wir haben mit Pilzmyzel bewachsene Holzdübel bei: ",
    growText2: " bestellt und unsere Baumstämme damit beimpft. Die Stämme platzieren wir am Waldrand im Schatten, wo es schön feucht ist. Danach heisst es abwarten und wenn die Bedingungen passen, gibt es Pilze.",
    growText3: "Eine Überraschung gab es im Gartenbeet. Da spriessen plötzlich grosse braune Pilze. Es kommen so viele, dass wir erst gar nicht auf die Idee kommen, dass sie essbar sein könnten. Doch dann bestimmen wir sie und es ist der Riesen-Träuschling, auch Garden Giant genannt. Es ist ein beliebter, essbarer Pilz, der auf organischem Material wie Stroh und Holzschnitzeln wächst.",
    allLink: "Alle TatSachen",
    imageAlts: {
      main: "Pilze wachsen im Garten auf Stroh-Mulch",
      shiitake: "Frische Shiitake-Pilze auf einem Baumstamm",
      oyster: "Austernpilze wachsen aus einem Baumstamm"
    }
  },
  it: {
    backLink: "Torna a Fatti",
    title: "Coltivazione di funghi su tronchi e in giardino",
    subtitle: "Dallo Shiitake sui tronchi al fungo gigante nell'aiuola del giardino",
    neitherTitle: "Né pianta né animale",
    neitherText: "I funghi sono incredibilmente affascinanti e non sono né piante né animali. Formano un proprio genere. Quello che chiamiamo fungo è solo il frutto, il resto si trova nel terreno e forma grandi reti di micelio. Questo decompone i residui vegetali come legno o foglie.",
    growTitle: "Coltivare funghi da soli",
    growText1: "Abbiamo ordinato tasselli di legno ricoperti di micelio di funghi da: ",
    growText2: " e abbiamo inoculato i nostri tronchi con essi. Posizioniamo i tronchi al margine del bosco all'ombra, dove è bello umido. Poi bisogna aspettare e se le condizioni sono giuste, ci sono funghi.",
    growText3: "C'è stata una sorpresa nell'aiuola del giardino. Improvvisamente spuntano grandi funghi marroni. Ne vengono così tanti che all'inizio non ci viene nemmeno in mente che potrebbero essere commestibili. Ma poi li identifichiamo ed è il fungo gigante, chiamato anche Garden Giant. È un fungo commestibile popolare che cresce su materiale organico come paglia e trucioli di legno.",
    allLink: "Tutti i Fatti",
    imageAlts: {
      main: "Funghi che crescono in giardino su pacciame di paglia",
      shiitake: "Funghi Shiitake freschi su un tronco",
      oyster: "Funghi ostrica che crescono da un tronco"
    }
  }
}

export default function BaumstaemmeMitPilzenBeimpfenPage() {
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
            <LoadingImage src="/pilze-im-garten.jpg" alt={t.imageAlts.main} fill className="object-cover" />
          </div>

          <div className="prose prose-lg max-w-none">
            <h2>{t.neitherTitle}</h2>
            <p>{t.neitherText}</p>

            <h2>{t.growTitle}</h2>
            <p>
              {t.growText1}
              <a href="http://www.pilzgarten.info" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">www.pilzgarten.info</a>
              {t.growText2}
            </p>
            <p>{t.growText3}</p>

            <div className="grid md:grid-cols-2 gap-8 my-8">
              <div className="relative h-64 rounded-lg overflow-hidden">
                <ZoomableImage src="/shiitake-mushrooms.jpeg" alt={t.imageAlts.shiitake} fill className="object-cover" containerClassName="w-full h-full" />
              </div>
              <div className="relative h-64 rounded-lg overflow-hidden">
                <ZoomableImage src="/oyster-mushrooms.jpeg" alt={t.imageAlts.oyster} fill className="object-cover" containerClassName="w-full h-full" />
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
