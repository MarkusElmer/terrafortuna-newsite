'use client'

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft } from 'lucide-react'
import { ZoomableImage } from "@/components/zoomable-image"
import { useLanguage } from "@/contexts/LanguageContext"

const translations = {
  de: {
    breadcrumb: { home: "Startseite", products: "Produkte", current: "Kürbislampen" },
    title: "Kürbislampen",
    price: "105 CHF",
    tags: ["Handgefertigt", "Dekorativ", "Nachhaltig"],
    description1: "Während unserer Reise haben wir in der Türkei Lampen aus Kürbissen gesehen und es war mir auf der Stelle klar: irgendwann will ich solche Lampen machen. Es dauerte danach noch einige Jahre, bis wir einen Garten hatten und die Kalebassen anbauen konnten. Aber jetzt ist es so weit und wie erhofft macht es uns grosse Freude aus einem Produkt unseres Garten Lampen zu gestalten.",
    description2: "Die Kürbisse wachsen in unserem biologisch bewirtschafteten Garten. Nach der Ernte werden sie getrocknet und ausgehöhlt. Mit Bleistift zeichnet Sandra das Muster vor, danach bohrt sie die Löcher mit dem Dremel. Bemalt werden die Kalebassen mit einer Mischung aus Leinöl und Farbpigmenten. Das Leuchtmittel bringt Markus auf dem Sockel an und verkabelt es. Sobald die Lampe leuchtet, werfen die Ornamente faszinierende Lichtspiele an Wände und Decken. Jede einzelne Lampe ist ein Unikat – mit viel Liebe zum Detail gestaltet und mit Hingabe gefertigt.",
    description3: "Die Lampen können im Dorfladen von Intragna besichtigt und gekauft werden: ",
    description4: "Oder per Mail bestellt und verschickt werden.",
    technicalTitle: "Technische Details:",
    technical: [
      "Durchmesser: ca. 20-25 cm (variiert je nach Kürbis)",
      "Höhe: ca. 25-30 cm (variiert je nach Kürbis)",
      "Material: Getrockneter Flaschenkürbis",
      "Lichtquelle: LED-Lampe (enthalten)",
      "Stromversorgung: Kabel mit Schalter, 1,5m Länge"
    ],
    careTitle: "Pflegehinweise:",
    careText: "Mit einem trockenen Tuch abstauben. Nicht ins Wasser tauchen. Vor Feuchtigkeit schützen, um die Langlebigkeit zu gewährleisten.",
    modelsTitle: "Verfügbare Modelle",
    models: [
      { name: "Centovalli", description: "", buttonText: "Verfügbar" },
      { name: "Terra Fortuna", description: "", buttonText: "Verfügbar" },
      { name: "Lotus bunt", description: "Lebendiges Flammenmuster in warmen Farbtönen", buttonText: "Verfügbar" },
      { name: "Lotus rot", description: "", buttonText: "Verfügbar" },
      { name: "Wirbel", description: "Dynamisches Spiralmuster mit floralen Elementen", buttonText: "Im AvantiAvanti ausgestellt" },
      { name: "Lotus schwarz/weiss", description: "Elegantes Blütenmuster, das ein sternförmiges Lichtspiel erzeugt", buttonText: "Verkauft" },
      { name: "Sonnenaufgang", description: "Sonnenmuster mit strahlenförmigen Details", buttonText: "Verkauft" },
      { name: "Sternennebel", description: "Farbenfrohes Spiralmuster mit kosmischen Lichteffekten", buttonText: "Verkauft" }
    ],
    soldNote: "Das Modell kann auf Wunsch angefertigt werden, Dauer 2-3 Wochen. Da jeder Kürbis anders ist und ich Freihand zeichne wird es nicht genau gleich aussehen.",
    contactButton: "Bei Interesse nehmen Sie mit uns Kontakt auf",
    backLink: "Zurück zu allen Produkten",
    imageAlts: {
      main: "Kürbislampe mit kunstvollen Mustern",
      making: "Herstellung einer Kürbislampe",
      growing: "Kürbisse im Garten",
      plant: "Wachsender Kürbis an der Pflanze",
      work1: "Handarbeit an Kürbislampen",
      work2: "Detailarbeit an Kürbislampen"
    }
  },
  it: {
    breadcrumb: { home: "Home", products: "Prodotti", current: "Lampade di zucca" },
    title: "Lampade di zucca",
    price: "105 CHF",
    tags: ["Artigianale", "Decorativo", "Sostenibile"],
    description1: "Durante il nostro viaggio abbiamo visto lampade di zucca in Turchia ed è stato subito chiaro: un giorno voglio fare queste lampade. Ci sono voluti ancora alcuni anni prima di avere un giardino e poter coltivare le zucche lagenarie. Ma ora è arrivato il momento e come sperato ci dà grande gioia creare lampade da un prodotto del nostro giardino.",
    description2: "Le zucche crescono nel nostro giardino coltivato biologicamente. Dopo il raccolto vengono essiccate e svuotate. Sandra disegna il motivo a matita e poi pratica i fori con il Dremel. Le zucche vengono dipinte con una miscela di olio di lino e pigmenti colorati. Markus monta la lampadina sulla base e la collega. Non appena la lampada si accende, gli ornamenti proiettano affascinanti giochi di luce su pareti e soffitti. Ogni singola lampada è un pezzo unico - progettata con grande attenzione ai dettagli e realizzata con dedizione.",
    description3: "Le lampade possono essere viste e acquistate nel negozio del villaggio di Intragna: ",
    description4: "Oppure possono essere ordinate via e-mail e spedite.",
    technicalTitle: "Dettagli tecnici:",
    technical: [
      "Diametro: ca. 20-25 cm (varia a seconda della zucca)",
      "Altezza: ca. 25-30 cm (varia a seconda della zucca)",
      "Materiale: Zucca lagenaria essiccata",
      "Fonte luminosa: Lampada LED (inclusa)",
      "Alimentazione: Cavo con interruttore, lunghezza 1,5m"
    ],
    careTitle: "Istruzioni per la cura:",
    careText: "Spolverare con un panno asciutto. Non immergere in acqua. Proteggere dall'umidità per garantire la durata.",
    modelsTitle: "Modelli disponibili",
    models: [
      { name: "Centovalli", description: "", buttonText: "Disponibile" },
      { name: "Terra Fortuna", description: "", buttonText: "Disponibile" },
      { name: "Lotus colorato", description: "Vivace motivo di fiamme in toni caldi", buttonText: "Disponibile" },
      { name: "Lotus rosso", description: "", buttonText: "Disponibile" },
      { name: "Vortice", description: "Motivo a spirale dinamico con elementi floreali", buttonText: "Esposto in AvantiAvanti" },
      { name: "Lotus nero/bianco", description: "Elegante motivo floreale che crea un gioco di luce a forma di stella", buttonText: "Venduto" },
      { name: "Alba", description: "Motivo solare con dettagli raggianti", buttonText: "Venduto" },
      { name: "Nebulosa stellare", description: "Motivo a spirale colorato con effetti di luce cosmici", buttonText: "Venduto" }
    ],
    soldNote: "Il modello può essere realizzato su richiesta, tempo di realizzazione 2-3 settimane. Poiché ogni zucca è diversa e disegno a mano libera, non sarà esattamente uguale.",
    contactButton: "Se interessati contattateci",
    backLink: "Torna a tutti i prodotti",
    imageAlts: {
      main: "Lampada di zucca con motivi artistici",
      making: "Realizzazione di una lampada di zucca",
      growing: "Zucche in giardino",
      plant: "Zucca in crescita sulla pianta",
      work1: "Lavoro manuale su lampade di zucca",
      work2: "Lavoro di dettaglio su lampade di zucca"
    }
  }
}

const lampModels: { id: number; imageOff: string; imageOn: string; available: boolean; sold?: boolean; images?: string[]; price?: string }[] = [
  { id: 8, imageOff: "/kurbis-centovalli-1.jpg", imageOn: "/kurbis-centovalli-2.jpg", available: true, price: "105.- CHF", images: ["/kurbis-centovalli-1.jpg", "/kurbis-centovalli-2.jpg", "/kurbis-centovalli-5.jpg", "/kurbis-centovalli-4.jpg"] },
  { id: 6, imageOff: "/kurbis-terrafortuna-3.jpg", imageOn: "/kurbis-terrafortuna-1.jpg", available: true, price: "120.- CHF", images: ["/kurbis-terrafortuna-1.jpg", "/kurbis-terrafortuna-2.jpg", "/kurbis-terrafortuna-3.jpg", "/kurbis-terrafortuna-4.jpg"] },
  { id: 5, imageOff: "/kurbis-feuer-off.jpeg", imageOn: "/kurbis-feuer-off.jpeg", available: true, price: "105.- CHF" },
  { id: 7, imageOff: "/kurbis-lotus-rot.jpg", imageOn: "/kurbis-lotus-rot.jpg", available: true, price: "105.- CHF" },
  { id: 2, imageOff: "/kurbis-spirale-off-1.jpeg", imageOn: "/kurbis-spirale-on-2.jpeg", available: true, price: "105.- CHF" },
  { id: 1, imageOff: "/kurbis-lotus-off.jpeg", imageOn: "/kurbis-lotus-on.jpeg", available: true, sold: true },
  { id: 3, imageOff: "/kurbis-sonne.jpg", imageOn: "/kurbis-sonne-2.jpg", available: true, sold: true },
  { id: 4, imageOff: "/kurbis-sternennebel-off.jpg", imageOn: "/kurbis-sternennebel-on.jpg", available: true, sold: true }
]

export default function PumpkinLampPage() {
  const { language } = useLanguage()
  const t = translations[language]

  return (
    <main className="min-h-screen">
      <div className="pt-20"></div>
      <div className="bg-muted py-3">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center text-sm">
            <Link href="/" className="text-muted-foreground hover:text-primary">{t.breadcrumb.home}</Link>
            <span className="mx-2">/</span>
            <Link href="/products" className="text-muted-foreground hover:text-primary">{t.breadcrumb.products}</Link>
            <span className="mx-2">/</span>
            <span className="text-foreground">{t.breadcrumb.current}</span>
          </div>
        </div>
      </div>

      <section className="py-12 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-6 lg:order-2">
              <div className="relative aspect-square rounded-lg overflow-hidden shadow-lg">
                <ZoomableImage src="/pumpkin-lamp.png" alt={t.imageAlts.main} fill className="object-cover" containerClassName="w-full h-full" priority />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="relative aspect-square rounded-lg overflow-hidden shadow-md cursor-pointer">
                  <ZoomableImage src="/kurbis-making.jpeg" alt={t.imageAlts.making} fill className="object-cover" containerClassName="w-full h-full" />
                </div>
                <div className="relative aspect-square rounded-lg overflow-hidden shadow-md cursor-pointer">
                  <ZoomableImage src="/kurbis-growing.jpeg" alt={t.imageAlts.growing} fill className="object-cover" containerClassName="w-full h-full" />
                </div>
                <div className="relative aspect-square rounded-lg overflow-hidden shadow-md cursor-pointer">
                  <ZoomableImage src="/kurbis-plant.jpeg" alt={t.imageAlts.plant} fill className="object-cover" containerClassName="w-full h-full" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 mt-4">
                <div className="relative aspect-square rounded-lg overflow-hidden shadow-md cursor-pointer">
                  <ZoomableImage src="/kurbis-arbeit-1.jpg" alt={t.imageAlts.work1} fill className="object-cover" containerClassName="w-full h-full" />
                </div>
                <div className="relative aspect-square rounded-lg overflow-hidden shadow-md cursor-pointer">
                  <ZoomableImage src="/kurbis-arbeit-2.jpg" alt={t.imageAlts.work2} fill className="object-cover" containerClassName="w-full h-full" />
                </div>
              </div>
            </div>

            <div className="space-y-6 lg:order-1">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold mb-2">{t.title}</h1>
                <div className="flex flex-wrap gap-2 mb-6">
                  {t.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="bg-primary/10 px-3 py-1">{tag}</Badge>
                  ))}
                </div>
              </div>

              <div className="prose max-w-none">
                <p>{t.description1}</p>
                <p>{t.description2}</p>
                <p>{t.description3}<a href="https://www.avantiavanti.ch" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">https://www.avantiavanti.ch</a></p>
                <p>{t.description4}</p>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-bold">{t.technicalTitle}</h3>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                  {t.technical.map((item, i) => <li key={i}>{item}</li>)}
                </ul>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-bold">{t.careTitle}</h3>
                <p className="text-muted-foreground">{t.careText}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-muted">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-8 text-center">{t.modelsTitle}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {lampModels.map((model, idx) => (
              <div key={model.id} className="bg-background rounded-lg overflow-hidden shadow-md">
                <div className="p-4">
                  <div className="mb-2 flex items-baseline justify-between gap-4">
                    <h3 className="text-2xl font-bold">{t.models[idx].name}</h3>
                    {model.price && <span className="font-amatic text-xl font-bold text-black whitespace-nowrap">{model.price}</span>}
                  </div>
                </div>
                {model.images ? (
                  <div className="grid grid-cols-2 gap-1">
                    {model.images.map((src) => (
                      <div key={src} className="relative aspect-square">
                        <ZoomableImage src={src} alt={`${t.models[idx].name}`} fill className="object-cover" containerClassName="w-full h-full" />
                      </div>
                    ))}
                  </div>
                ) : (
                <div className={`${model.imageOff === model.imageOn ? "" : "grid grid-cols-2 gap-1"}`}>
                  <div className="relative aspect-square">
                    <ZoomableImage src={model.imageOff} alt={`${t.models[idx].name}`} fill className="object-cover" containerClassName="w-full h-full" />
                  </div>
                  {model.imageOff !== model.imageOn && (
                    <div className="relative aspect-square">
                      <ZoomableImage src={model.imageOn} alt={`${t.models[idx].name}`} fill className="object-cover" containerClassName="w-full h-full" />
                    </div>
                  )}
                </div>
                )}
                <div className="p-4">
                  {model.sold && <p className="text-sm text-muted-foreground mb-4">{t.soldNote}</p>}
                  <Button className={`w-full ${model.sold ? "bg-orange-600 hover:bg-orange-700 text-white" : ""}`} disabled={!model.available}>{t.models[idx].buttonText}</Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="bg-background py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Link href="/contact">
            <Button size="lg" className="text-lg px-8 py-6">{t.contactButton}</Button>
          </Link>
        </div>
      </div>

      <div className="bg-background py-6">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/products" className="inline-flex items-center text-primary hover:text-primary/80 transition-colors">
            <ArrowLeft className="h-4 w-4 mr-2" />
            {t.backLink}
          </Link>
        </div>
      </div>
    </main>
  )
}
