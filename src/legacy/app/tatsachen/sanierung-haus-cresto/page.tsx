'use client'

import { LoadingImage } from "@/components/loading-image"
import Link from "next/link"
import { ArrowLeft } from 'lucide-react'
import { ZoomableImage } from "@/components/zoomable-image"
import { useLanguage } from "@/contexts/LanguageContext"

const translations = {
  de: {
    backLink: "Zurück zum Blog",
    title: "Sanierung Haus Cresto",
    subtitle: "Sanierung mit nachhaltigen Materialien - Wie wir das Steinhaus im Centovalli mit Kalkputz, Holz und viel Eigenleistung verschönern.",
    visionTitle: "Unsere Vision",
    visionText: "Wir sanieren das Steinhaus möglichst nachhaltig und günstig. Ohne grosse Eingriffe und Abbrüche wollen wir das Haus verschönern und wohnlicher machen. Dabei setzen wir auf natürliche Materialien, Eigenleistung und die Wiederverwendung bestehender Elemente.",
    sustainableTitle: "Nachhaltige Aspekte",
    sustainableText: "Bei der Sanierung legen wir Wert auf ökologische und nachhaltige Lösungen:",
    aspects: [
      "Verwendung von Kalkputz und Kalkfarbe statt synthetischer Materialien",
      "Bestehendes so weit wie möglich erhalten oder wiederverwerten",
      "So viel wie möglich selbst machen",
      "Bereits vorhandene Werkzeuge und Maschinen nutzen"
    ],
    progressTitle: "Sanierungsfortschritt",
    livingTitle: "Wohnzimmer",
    livingText: "Die Arbeiten am Haus Cresto laufen seit 2023. Als erstes musste der Strom neu gemacht werden. Danach wirken wir im Wohnzimmer und spitzen den bröckelnden Verputz, schleifen die die Decke, bauen eine selbstgemachte Türe mit Rahmen, ziehen ein Ofenrohr ein und montieren den neuen Ofen. Danke Charles dafür.",
    nextTitle: "Weiter geht's mit Küche und Bad",
    nextText: "Als nächstes stehen die Sanierung der Küche und des Bades an. Auch hier werden wir wieder mit nachhaltigen Materialien und viel Eigenleistung arbeiten.",
    allLink: "Alle TatSachen",
    captions: {
      removing: "Abspitzen vom bröckligen Verputz im ganzen Raum",
      plastering: "Verputzen der Wände mit Kalkputz",
      doorFrame: "Neuer Türrahmen entsteht auf alter Kreissäge von Sandras Grossvater",
      doorLeaf: "Neues Türblatt aus Holzbrettern",
      finished: "Wohnzimmer mit neuer Küchenhexe fertiggestellt",
      stove: "Heizen, kochen, backen, Warmwasser alles mit dem Küchenofen"
    },
    imageAlts: {
      main: "Haus Cresto vor der Sanierung",
      kitchen: "Küche vor der Sanierung",
      bathroom: "Bad vor der Sanierung"
    }
  },
  it: {
    backLink: "Torna al blog",
    title: "Ristrutturazione Casa Cresto",
    subtitle: "Ristrutturazione con materiali sostenibili - Come abbellire la casa in pietra nella Centovalli con intonaco di calce, legno e molto lavoro proprio.",
    visionTitle: "La nostra visione",
    visionText: "Ristrutturiamo la casa in pietra nel modo più sostenibile ed economico possibile. Senza grandi interventi e demolizioni vogliamo abbellire la casa e renderla più abitabile. Ci affidiamo a materiali naturali, lavoro proprio e riutilizzo di elementi esistenti.",
    sustainableTitle: "Aspetti sostenibili",
    sustainableText: "Nella ristrutturazione diamo importanza a soluzioni ecologiche e sostenibili:",
    aspects: [
      "Uso di intonaco di calce e pittura a calce invece di materiali sintetici",
      "Conservare o riutilizzare il più possibile l'esistente",
      "Fare il più possibile da soli",
      "Utilizzare attrezzi e macchine già esistenti"
    ],
    progressTitle: "Progresso della ristrutturazione",
    livingTitle: "Soggiorno",
    livingText: "I lavori sulla Casa Cresto sono in corso dal 2023. Per prima cosa è stato necessario rifare l'elettricità. Poi lavoriamo nel soggiorno e scalpelliamo l'intonaco friabile, levighiamo il soffitto, costruiamo una porta fatta in casa con telaio, installiamo un tubo della stufa e montiamo la nuova stufa. Grazie Charles per questo.",
    nextTitle: "Si continua con cucina e bagno",
    nextText: "Prossimamente sono previste la ristrutturazione della cucina e del bagno. Anche qui lavoreremo di nuovo con materiali sostenibili e molto lavoro proprio.",
    allLink: "Tutti i Fatti",
    captions: {
      removing: "Scalpellatura dell'intonaco friabile in tutta la stanza",
      plastering: "Intonacatura delle pareti con intonaco di calce",
      doorFrame: "Nuovo telaio della porta creato su vecchia sega circolare del nonno di Sandra",
      doorLeaf: "Nuova anta della porta in tavole di legno",
      finished: "Soggiorno con nuova cucina economica completato",
      stove: "Riscaldamento, cottura, forno, acqua calda tutto con la cucina economica"
    },
    imageAlts: {
      main: "Casa Cresto prima della ristrutturazione",
      kitchen: "Cucina prima della ristrutturazione",
      bathroom: "Bagno prima della ristrutturazione"
    }
  }
}

export default function SanierungHausCrestoPage() {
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
            <LoadingImage src="/haus-cresto.jpeg" alt={t.imageAlts.main} fill className="object-cover" />
          </div>

          <div className="prose prose-lg max-w-none">
            <h2>{t.visionTitle}</h2>
            <p>{t.visionText}</p>

            <h3>{t.sustainableTitle}</h3>
            <p>{t.sustainableText}</p>
            <ul className="list-disc pl-6">
              {t.aspects.map((aspect, i) => <li key={i}>{aspect}</li>)}
            </ul>

            <h2>{t.progressTitle}</h2>
            <h3>{t.livingTitle}</h3>
            <p>{t.livingText}</p>

            <div className="grid md:grid-cols-2 gap-8 my-8">
              <div>
                <div className="relative h-64 rounded-lg overflow-hidden mb-4">
                  <ZoomableImage src="/cresto-umbau2.jpg" alt={t.captions.removing} fill className="object-cover" containerClassName="w-full h-full" />
                </div>
                <p className="text-sm text-muted-foreground text-center">{t.captions.removing}</p>
              </div>

              <div>
                <div className="relative h-64 rounded-lg overflow-hidden mb-4">
                  <ZoomableImage src="/cresto-umbau1.jpg" alt={t.captions.plastering} fill className="object-cover" containerClassName="w-full h-full" />
                </div>
                <p className="text-sm text-muted-foreground text-center">{t.captions.plastering}</p>
              </div>

              <div>
                <div className="relative h-64 rounded-lg overflow-hidden mb-4">
                  <ZoomableImage src="/cresto-umbau3.jpg" alt={t.captions.doorFrame} fill className="object-cover" containerClassName="w-full h-full" />
                </div>
                <p className="text-sm text-muted-foreground text-center">{t.captions.doorFrame}</p>
              </div>

              <div>
                <div className="relative h-64 rounded-lg overflow-hidden mb-4">
                  <ZoomableImage src="/cresto-umbau4.jpg" alt={t.captions.doorLeaf} fill className="object-cover" containerClassName="w-full h-full" />
                </div>
                <p className="text-sm text-muted-foreground text-center">{t.captions.doorLeaf}</p>
              </div>

              <div>
                <div className="relative h-64 rounded-lg overflow-hidden mb-4">
                  <ZoomableImage src="/crestow1.jpg" alt={t.captions.finished} fill className="object-cover" containerClassName="w-full h-full" />
                </div>
                <p className="text-sm text-muted-foreground text-center">{t.captions.finished}</p>
              </div>

              <div>
                <div className="relative h-64 rounded-lg overflow-hidden mb-4">
                  <ZoomableImage src="/crestow2.jpg" alt={t.captions.stove} fill className="object-cover" containerClassName="w-full h-full" />
                </div>
                <p className="text-sm text-muted-foreground text-center">{t.captions.stove}</p>
              </div>
            </div>

            <h2>{t.nextTitle}</h2>
            <p>{t.nextText}</p>

            <div className="grid md:grid-cols-2 gap-8 my-8">
              <div className="relative h-64 rounded-lg overflow-hidden">
                <ZoomableImage src="/crestok.jpg" alt={t.imageAlts.kitchen} fill className="object-cover" containerClassName="w-full h-full" />
              </div>

              <div className="relative h-64 rounded-lg overflow-hidden">
                <ZoomableImage src="/crestob.jpg" alt={t.imageAlts.bathroom} fill className="object-cover" containerClassName="w-full h-full" />
              </div>
            </div>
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
