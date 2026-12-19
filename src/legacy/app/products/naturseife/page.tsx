'use client'

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft, Truck, Clock, Leaf, Heart } from 'lucide-react'
import { useLanguage } from "@/contexts/LanguageContext"
import { ZoomableImage } from "@/components/zoomable-image"

const translations = {
  de: {
    breadcrumb: { home: "Startseite", products: "Produkte", current: "Naturseife" },
    title: "Naturseife",
    tags: ["Handgemacht", "Natürlich", "Nachhaltig"],
    description1: "Seit einigen Jahren stelle ich mit Leidenschaft handgesiedete Seifen her und entwickle eigene Rezepturen. Meine kaltgerührten Seifen sind biologisch abbaubar und bestehen ausschliesslich aus hochwertigen Zutaten, aus biologischem oder eigenem Anbau.",
    description2: "Die Seifen sind sanft zur Haut und eignen sich ebenso für die Haarpflege. Unsere Haut ist das größte Organ des Körpers, über sie nehmen wir nicht nur Pflege-, sondern auch Schadstoffe auf. Umso wichtiger ist es, bewusst zu wählen, womit wir sie in Berührung bringen.",
    features: [
      "Herstellungszeit: ca. 4 Wochen (Reifezeit)",
      "100% natürlich und biologisch abbaubar",
      "Sanft zur Haut und umweltfreundlich"
    ],
    ingredientsTitle: "Inhaltsstoffe:",
    ingredients: [
      "Olivenöl (nährend und feuchtigkeitsspendend)",
      "Kokosöl (reinigend und schäumend)",
      "Rapsöl (pflegend und nährend)",
      "Kräuter und ätherische Öle aus eigenem Anbau",
      "NaOH (Natriumhydroxid), kann in der Apotheke gekauft werden, kommt auch beim Laugengebäck zur Anwendung."
    ],
    applicationTitle: "Anwendung:",
    applicationText: "Für die tägliche Körperpflege geeignet. Die Seife mit Wasser aufschäumen und auf die Haut auftragen. Nach der Anwendung trocken lagern, um die Haltbarkeit zu verlängern.",
    tabs: { production: "Herstellung", benefits: "Vorteile" },
    productionTitle: "Unser Herstellungsprozess",
    productionIntro: "Wir ernten Kräuter und Blüten aus unserem Garten und verwenden ausschliesslich bio-Öle.",
    productionSteps: [
      { title: "Zutaten sammeln:", text: "Wir ernten Kräuter und Blüten von unserem Permakultur-Hof und beziehen hochwertige Öle von lokalen Produzenten." },
      { title: "Kräuterölauszüge:", text: "Für besondere Pflegewirkungen setzen wir Kräuter in Öl an und lassen sie mehrere Wochen ziehen, um ihre wertvollen Inhaltsstoffe zu extrahieren." },
      { title: "Seifenherstellung:", text: "Die Öle werden mit Natronlauge mit dem Stabmixer verrührt." },
      { title: "Zugabe von Kräutern:", text: "Frische oder getrocknete Kräuter, ätherische Öle und natürliche Farbstoffe werden hinzugefügt." },
      { title: "Formen:", text: "Die noch flüssige Seifenmasse wird in Silikonformen gegossen und mit Tüchern abgedeckt." },
      { title: "Reifezeit:", text: "Die Seifen reifen 4-6 Wochen, damit der Verseifungsprozess vollständig abgeschlossen wird und die Seifen mild zur Haut sind." },
      { title: "Schneiden und Verpacken:", text: "Die fertigen Seifenblöcke werden in handliche Stücke geschnitten und in umweltfreundliches Papier verpackt." }
    ],
    productionOutro: "Dieser aufwändige Prozess garantiert ein hochwertiges Naturprodukt, das frei von synthetischen Zusätzen ist und Ihre Haut auf natürliche Weise pflegt.",
    benefitsTitle: "Vorteile natürlicher Seifen",
    skinTitle: "Für Ihre Haut",
    skinBenefits: [
      "Reich an natürlichem Glycerin, das die Haut mit Feuchtigkeit versorgt",
      "Frei von synthetischen Duft- und Farbstoffen, die Allergien auslösen können",
      "Enthält pflegende Öle, die die Haut nicht austrocknen",
      "Natürliche Inhaltsstoffe unterstützen die Hautregeneration",
      "Für alle Hauttypen geeignet, auch für empfindliche Haut"
    ],
    envTitle: "Für die Umwelt",
    envBenefits: [
      "Biologisch abbaubar und umweltfreundlich",
      "Minimale Verpackung aus recyceltem Papier",
      "Kurze Transportwege durch lokale Produktion",
      "Kein Palmöl, das zur Regenwaldabholzung beiträgt",
      "Unterstützt nachhaltige Landwirtschaft und Permakultur"
    ],
    didYouKnowTitle: "Wussten Sie schon?",
    didYouKnowText: "Industriell hergestellte Seifen enthalten oft synthetische Tenside, die die Haut austrocknen können. Zudem werden bei der Herstellung oft wertvolle Inhaltsstoffe wie Glycerin entzogen und für andere Produkte verwendet. Unsere Naturseifen behalten alle wertvollen Inhaltsstoffe und sind daher besonders hautfreundlich.",
    backLink: "Zurück zu allen Produkten",
    imageAlts: {
      main: "Handgemachte Naturseife mit Kräutern",
      oil: "Kräuterölauszüge für unsere Naturseifen",
      lavender: "Schmetterling auf Lavendelblüten - Zutaten für unsere Naturseifen",
      making: "Herstellung von Naturseife mit dem Stabmixer"
    }
  },
  it: {
    breadcrumb: { home: "Home", products: "Prodotti", current: "Sapone naturale" },
    title: "Sapone naturale",
    tags: ["Fatto a mano", "Naturale", "Sostenibile"],
    description1: "Da alcuni anni produco con passione saponi fatti a mano e sviluppo ricette proprie. I miei saponi a freddo sono biodegradabili e consistono esclusivamente di ingredienti di alta qualità, da coltivazione biologica o propria.",
    description2: "I saponi sono delicati sulla pelle e adatti anche per la cura dei capelli. La nostra pelle è l'organo più grande del corpo, attraverso di essa assorbiamo non solo prodotti per la cura, ma anche sostanze nocive. È quindi tanto più importante scegliere consapevolmente con cosa la mettiamo in contatto.",
    features: [
      "Tempo di produzione: ca. 4 settimane (tempo di maturazione)",
      "100% naturale e biodegradabile",
      "Delicato sulla pelle ed ecologico"
    ],
    ingredientsTitle: "Ingredienti:",
    ingredients: [
      "Olio d'oliva (nutriente e idratante)",
      "Olio di cocco (detergente e schiumogeno)",
      "Olio di colza (curativo e nutriente)",
      "Erbe e oli essenziali di coltivazione propria",
      "NaOH (idrossido di sodio), può essere acquistato in farmacia, viene utilizzato anche per i pretzel."
    ],
    applicationTitle: "Applicazione:",
    applicationText: "Adatto per la cura quotidiana del corpo. Fare schiumare il sapone con acqua e applicare sulla pelle. Dopo l'uso conservare asciutto per prolungare la durata.",
    tabs: { production: "Produzione", benefits: "Vantaggi" },
    productionTitle: "Il nostro processo di produzione",
    productionIntro: "Raccogliamo erbe e fiori dal nostro giardino e utilizziamo esclusivamente oli biologici.",
    productionSteps: [
      { title: "Raccolta ingredienti:", text: "Raccogliamo erbe e fiori dalla nostra fattoria di permacultura e acquistiamo oli di alta qualità da produttori locali." },
      { title: "Estratti oleosi di erbe:", text: "Per effetti curativi speciali, mettiamo le erbe in olio e le lasciamo macerare per diverse settimane per estrarre i loro preziosi ingredienti." },
      { title: "Produzione sapone:", text: "Gli oli vengono mescolati con liscivia usando un frullatore a immersione." },
      { title: "Aggiunta di erbe:", text: "Vengono aggiunte erbe fresche o essiccate, oli essenziali e coloranti naturali." },
      { title: "Stampaggio:", text: "La massa di sapone ancora liquida viene versata in stampi di silicone e coperta con panni." },
      { title: "Tempo di maturazione:", text: "I saponi maturano per 4-6 settimane affinché il processo di saponificazione sia completamente concluso e i saponi siano delicati sulla pelle." },
      { title: "Taglio e confezionamento:", text: "I blocchi di sapone finiti vengono tagliati in pezzi maneggevoli e confezionati in carta ecologica." }
    ],
    productionOutro: "Questo processo elaborato garantisce un prodotto naturale di alta qualità, privo di additivi sintetici e che cura la pelle in modo naturale.",
    benefitsTitle: "Vantaggi dei saponi naturali",
    skinTitle: "Per la tua pelle",
    skinBenefits: [
      "Ricco di glicerina naturale che idrata la pelle",
      "Privo di profumi e coloranti sintetici che possono causare allergie",
      "Contiene oli curativi che non seccano la pelle",
      "Gli ingredienti naturali supportano la rigenerazione della pelle",
      "Adatto a tutti i tipi di pelle, anche per pelle sensibile"
    ],
    envTitle: "Per l'ambiente",
    envBenefits: [
      "Biodegradabile ed ecologico",
      "Imballaggio minimo in carta riciclata",
      "Brevi distanze di trasporto grazie alla produzione locale",
      "Nessun olio di palma che contribuisce alla deforestazione",
      "Supporta l'agricoltura sostenibile e la permacultura"
    ],
    didYouKnowTitle: "Lo sapevi?",
    didYouKnowText: "I saponi prodotti industrialmente contengono spesso tensioattivi sintetici che possono seccare la pelle. Inoltre, durante la produzione vengono spesso rimossi ingredienti preziosi come la glicerina e utilizzati per altri prodotti. I nostri saponi naturali mantengono tutti gli ingredienti preziosi e sono quindi particolarmente delicati sulla pelle.",
    backLink: "Torna a tutti i prodotti",
    imageAlts: {
      main: "Sapone naturale fatto a mano con erbe",
      oil: "Estratti oleosi di erbe per i nostri saponi naturali",
      lavender: "Farfalla su fiori di lavanda - ingredienti per i nostri saponi naturali",
      making: "Produzione di sapone naturale con frullatore a immersione"
    }
  }
}

export default function NaturalSoapPage() {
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
            <div className="space-y-6">
              <div className="relative aspect-square rounded-lg overflow-hidden shadow-lg">
                <ZoomableImage src="/natural-soap.jpeg" alt={t.imageAlts.main} fill className="object-cover" containerClassName="w-full h-full" priority />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="relative aspect-square rounded-lg overflow-hidden shadow-md">
                  <ZoomableImage src="/herbal-oil-extract.jpeg" alt={t.imageAlts.oil} fill className="object-cover" containerClassName="w-full h-full" />
                </div>
                <div className="relative aspect-square rounded-lg overflow-hidden shadow-md">
                  <ZoomableImage src="/lavender-butterfly.jpeg" alt={t.imageAlts.lavender} fill className="object-cover" containerClassName="w-full h-full" />
                </div>
              </div>
            </div>

            <div className="space-y-6">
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
              </div>

              <div className="space-y-4 border-t border-b py-6">
                {t.features.map((feature, i) => (
                  <div key={i} className="flex items-center">
                    {i === 0 && <Clock className="h-5 w-5 text-primary mr-3" />}
                    {i === 1 && <Leaf className="h-5 w-5 text-primary mr-3" />}
                    {i === 2 && <Heart className="h-5 w-5 text-primary mr-3" />}
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-bold">{t.ingredientsTitle}</h3>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                  {t.ingredients.map((item, i) => <li key={i}>{item}</li>)}
                </ul>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-bold">{t.applicationTitle}</h3>
                <p className="text-muted-foreground">{t.applicationText}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs defaultValue="description" className="w-full">
            <TabsList className="w-full max-w-md mx-auto grid grid-cols-2">
              <TabsTrigger value="description">{t.tabs.production}</TabsTrigger>
              <TabsTrigger value="benefits">{t.tabs.benefits}</TabsTrigger>
            </TabsList>
            <div className="mt-8 bg-muted p-6 rounded-lg shadow-sm">
              <TabsContent value="description">
                <h3 className="text-2xl font-bold mb-4">{t.productionTitle}</h3>
                <div className="prose max-w-none">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
                    <div>
                      <p>{t.productionIntro}</p>
                      <ol className="list-decimal list-inside space-y-2 mt-4">
                        {t.productionSteps.map((step, i) => (
                          <li key={i}><strong>{step.title}</strong> {step.text}</li>
                        ))}
                      </ol>
                    </div>
                    <div className="relative aspect-square rounded-lg overflow-hidden shadow-lg">
                      <ZoomableImage src="/seifenherstellung.jpg" alt={t.imageAlts.making} fill className="object-cover" containerClassName="w-full h-full" />
                    </div>
                  </div>
                  <p className="mt-4">{t.productionOutro}</p>
                </div>
              </TabsContent>
              <TabsContent value="benefits">
                <h3 className="text-2xl font-bold mb-4">{t.benefitsTitle}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-background p-4 rounded-lg">
                    <h4 className="text-xl font-bold mb-2">{t.skinTitle}</h4>
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                      {t.skinBenefits.map((item, i) => <li key={i}>{item}</li>)}
                    </ul>
                  </div>
                  <div className="bg-background p-4 rounded-lg">
                    <h4 className="text-xl font-bold mb-2">{t.envTitle}</h4>
                    <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                      {t.envBenefits.map((item, i) => <li key={i}>{item}</li>)}
                    </ul>
                  </div>
                </div>
                <div className="mt-6 bg-background p-4 rounded-lg">
                  <h4 className="text-xl font-bold mb-2">{t.didYouKnowTitle}</h4>
                  <p className="text-muted-foreground">{t.didYouKnowText}</p>
                </div>
              </TabsContent>
            </div>
          </Tabs>
        </div>
      </section>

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
