'use client'

import type { Metadata } from "next"
import { ZoomableImage } from "@/components/zoomable-image"
import { useLanguage } from "@/contexts/LanguageContext"

const translations = {
  de: {
    title: "Ausbau Rustico",
    subtitle: "Aus dem ehemaligen Stall könnte ein autarkes Tinyhouse werden",
    whyTitle: "Warum kompliziert, wenn es auch einfach geht?",
    whyText: "In meiner früheren Tätigkeit als Hochbauzeichnerin hat mich die heutige Bauweise oft gestört. Häuser mit Sondermüll zu dämmen (Styropor), sie dann mit giftigen Mitteln verputzen, damit sie nicht sofort verschimmeln, sondern erst nach 5 Jahren, komplexe Heizungssysteme, die niemand richtig einstellen kann und immer noch viel Strom brauchen, möglichst schnell und billig bauen… Häuser sind nicht so kompliziert wie es heute scheint. Gerade deswegen genießen wir es, in einem einfachen Steinhaus zu leben. Die Wände bestehen aus Steinen, die Decken aus Holz, alles Materialien aus der Umgebung. Zum Heizen gibt es einen Schwedenofen, der mit eigenem Holz betrieben wird.",
    visionTitle: "Vision",
    visionText: "Aus dem ehemaligen Stall könnte ein autarkes Tinyhouse werden. Das Haus soll mit so wenig komplizierter Technologie wie möglich auskommen und mit möglichst natürlichen Materialien ausgebaut werden.",
    heatingTitle: "Heizen/Kochen",
    heatingText: "Mit einer wasserführenden Küchenhexe wird im OG geheizt. Das erwärmte Wasser wird in einen Pufferspeicher geleitet, der es speichert und anschließend als Heizwasser für die Bodenheizung im EG oder als Warmwasser für den Haushalt bereitstellt.",
    waterTitle: "Wasser",
    waterText: "In dem großen Regenwassertank wird das Dachwasser gesammelt. Mit einem Filter kann es sogar Trinkwasserqualität erreichen.",
    toiletTitle: "Komposttoilette",
    toiletText: "Unsere Hinterlassenschaften nachhaltig kompostieren und in einen geschlossenen Kreislauf zurückführen.",
    greywaterTitle: "Grauwasser",
    greywaterText: "Filtern und für Garten nutzen",
    powerTitle: "Strom",
    powerText: "Solarstrom mit Salzwasserspeicher",
    moreInfo: "Mehr Info →",
    floorPlansTitle: "Grundrisse und Planung",
    upperFloorTitle: "Obergeschoss",
    upperFloorText: "24,4 m² Wohnfläche mit optimaler Raumaufteilung",
    groundFloorTitle: "Erdgeschoss",
    groundFloorText: "Mit Kompost-Toilette, Bodenheizung und Regenwassersystem",
    sectionsTitle: "Schnitte",
    longitudinalTitle: "Längsschnitt",
    longitudinalText: "Seitenansicht mit Regenwassersystem und Sickerleitung",
    crossTitle: "Querschnitt",
    crossText: "Frontansicht mit Dachkonstruktion und Stockwerken",
    imageAlts: {
      rustico: "Traditionelles Steinhaus - Rustico",
      upperFloor: "Grundriss Obergeschoss - Handgezeichnete Planung",
      groundFloor: "Grundriss Erdgeschoss - Detailplanung mit nachhaltigen Systemen",
      longitudinal: "Längsschnitt - Seitenansicht mit Regenwassersystem und Sickerleitung",
      cross: "Querschnitt - Frontansicht mit Dachkonstruktion und Stockwerken"
    }
  },
  it: {
    title: "Ampliamento Rustico",
    subtitle: "Dall'ex stalla potrebbe diventare una tiny house autosufficiente",
    whyTitle: "Perché complicato, quando può essere semplice?",
    whyText: "Nella mia precedente attività come disegnatrice edile, il modo di costruire odierno mi ha spesso disturbato. Isolare le case con rifiuti speciali (polistirolo), poi intonacarle con mezzi tossici affinché non ammuffiscano subito, ma solo dopo 5 anni, sistemi di riscaldamento complessi che nessuno sa regolare correttamente e che consumano ancora molta elettricità, costruire il più velocemente e economicamente possibile... Le case non sono così complicate come sembrano oggi. Proprio per questo ci piace vivere in una semplice casa di pietra. Le pareti sono di pietra, i soffitti di legno, tutti materiali della zona. Per il riscaldamento c'è una stufa svedese alimentata con legna propria.",
    visionTitle: "Visione",
    visionText: "Dall'ex stalla potrebbe diventare una tiny house autosufficiente. La casa dovrebbe funzionare con la minor tecnologia complicata possibile ed essere ampliata con materiali il più naturali possibile.",
    heatingTitle: "Riscaldamento/Cucina",
    heatingText: "Con una cucina economica idraulica viene riscaldato il piano superiore. L'acqua riscaldata viene convogliata in un accumulatore tampone che la immagazzina e poi la fornisce come acqua di riscaldamento per il riscaldamento a pavimento al piano terra o come acqua calda per la casa.",
    waterTitle: "Acqua",
    waterText: "Nel grande serbatoio dell'acqua piovana viene raccolta l'acqua del tetto. Con un filtro può anche raggiungere la qualità dell'acqua potabile.",
    toiletTitle: "Toilette a compost",
    toiletText: "Compostare in modo sostenibile i nostri rifiuti e reintegrarli in un ciclo chiuso.",
    greywaterTitle: "Acque grigie",
    greywaterText: "Filtrare e utilizzare per il giardino",
    powerTitle: "Elettricità",
    powerText: "Energia solare con accumulo ad acqua salata",
    moreInfo: "Maggiori informazioni →",
    floorPlansTitle: "Planimetrie e progettazione",
    upperFloorTitle: "Piano superiore",
    upperFloorText: "24,4 m² di superficie abitabile con distribuzione ottimale degli spazi",
    groundFloorTitle: "Piano terra",
    groundFloorText: "Con toilette a compost, riscaldamento a pavimento e sistema di raccolta acqua piovana",
    sectionsTitle: "Sezioni",
    longitudinalTitle: "Sezione longitudinale",
    longitudinalText: "Vista laterale con sistema di raccolta acqua piovana e conduttura di infiltrazione",
    crossTitle: "Sezione trasversale",
    crossText: "Vista frontale con costruzione del tetto e piani",
    imageAlts: {
      rustico: "Casa tradizionale in pietra - Rustico",
      upperFloor: "Planimetria piano superiore - Progettazione disegnata a mano",
      groundFloor: "Planimetria piano terra - Progettazione dettagliata con sistemi sostenibili",
      longitudinal: "Sezione longitudinale - Vista laterale con sistema acqua piovana e conduttura",
      cross: "Sezione trasversale - Vista frontale con costruzione tetto e piani"
    }
  }
}

export default function AusbauRusticoPage() {
  const { language } = useLanguage()
  const t = translations[language]

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-24 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-6">{t.title}</h1>
            <p className="text-xl text-muted-foreground">{t.subtitle}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="space-y-6 mt-0 md:mt-12">
              <div className="relative h-96">
                <ZoomableImage
                  src="/gaestehaus-real.jpg"
                  alt={t.imageAlts.rustico}
                  fill
                  className="object-cover rounded-lg"
                />
              </div>
            </div>
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-semibold mb-4">{t.whyTitle}</h2>
                <p className="text-muted-foreground leading-relaxed">{t.whyText}</p>
              </div>
            </div>
          </div>

          <div className="mb-12">
            <h2 className="text-3xl font-semibold mb-6">{t.visionTitle}</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">{t.visionText}</p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-muted p-6 rounded-lg">
                <h3 className="font-semibold mb-2">{t.heatingTitle}</h3>
                <p className="text-sm text-muted-foreground mb-2">{t.heatingText}</p>
                <a href="https://www.kamdi24.de/la-nordica-wasserfuehrender-kaminofen" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline text-sm">
                  {t.moreInfo}
                </a>
              </div>
              <div className="bg-muted p-6 rounded-lg">
                <h3 className="font-semibold mb-2">{t.waterTitle}</h3>
                <p className="text-sm text-muted-foreground mb-2">{t.waterText}</p>
                <a href="https://www.regenfaenger.ch/trinkwasser-aus-regenwasser" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline text-sm">
                  {t.moreInfo}
                </a>
              </div>
              <div className="bg-muted p-6 rounded-lg">
                <h3 className="font-semibold mb-2">{t.toiletTitle}</h3>
                <p className="text-sm text-muted-foreground">{t.toiletText}</p>
              </div>
              <div className="bg-muted p-6 rounded-lg">
                <h3 className="font-semibold mb-2">{t.greywaterTitle}</h3>
                <p className="text-sm text-muted-foreground">{t.greywaterText}</p>
              </div>
              <div className="bg-muted p-6 rounded-lg">
                <h3 className="font-semibold mb-2">{t.powerTitle}</h3>
                <p className="text-sm text-muted-foreground">{t.powerText}</p>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-semibold mb-6">{t.floorPlansTitle}</h2>
              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div className="space-y-4">
                  <div className="relative h-96">
                    <ZoomableImage
                      src="/rustico-grundriss-og.jpg"
                      alt={t.imageAlts.upperFloor}
                      fill
                      className="object-contain"
                    />
                  </div>
                  <div className="text-center">
                    <h3 className="text-lg font-semibold">{t.upperFloorTitle}</h3>
                    <p className="text-muted-foreground">{t.upperFloorText}</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="relative h-96">
                    <ZoomableImage
                      src="/rustico-grundriss-eg.jpg"
                      alt={t.imageAlts.groundFloor}
                      fill
                      className="object-contain"
                    />
                  </div>
                  <div className="text-center">
                    <h3 className="text-lg font-semibold">{t.groundFloorTitle}</h3>
                    <p className="text-muted-foreground">{t.groundFloorText}</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-semibold mb-6">{t.sectionsTitle}</h2>
              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div className="space-y-4">
                  <div className="relative h-96">
                    <ZoomableImage
                      src="/rustico-laengsschnitt.jpg"
                      alt={t.imageAlts.longitudinal}
                      fill
                      className="object-contain"
                    />
                  </div>
                  <div className="text-center">
                    <h3 className="text-lg font-semibold">{t.longitudinalTitle}</h3>
                    <p className="text-muted-foreground">{t.longitudinalText}</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="relative h-96">
                    <ZoomableImage
                      src="/rustico-querschnitt.jpg"
                      alt={t.imageAlts.cross}
                      fill
                      className="object-contain"
                    />
                  </div>
                  <div className="text-center">
                    <h3 className="text-lg font-semibold">{t.crossTitle}</h3>
                    <p className="text-muted-foreground">{t.crossText}</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}
