'use client'

import Image from "next/image"
import { LoadingImage } from "@/components/loading-image"
import Link from "next/link"
import { useLanguage } from "@/contexts/LanguageContext"

const translations = {
  de: {
    title: "Unsere Permakultur Gärten",
    description: "An zwei Standorten im Centovalli versuchen wir Gemüse anzubauen und Lebensräume für Mensch und Tier zu schaffen. Wir bauen den Boden auf, legen Beete an, schaffen Strukturen für Reptilien und Insekten und machen alte Häuser bewohnbar",
    learnMore: "Mehr über Permakultur erfahren →",
    vignasciaTitle: "Garten Vignascia",
    vignasciaText: "Zwischen den Dörfern Lionza und Verdasio, direkt am Wanderweg Via Marcato, liegt der Garten Vignascia. Er ist nach Süden ausgerichtet und befindet sich auf rund 650 Metern über Meer. Das Gelände ist steil, der Boden trocken und sandig. Die grösste Herausforderung besteht darin, Wasser und Nährstoffe in den Boden zu bringen. Im Sommer wird es für viele Pflanzen zu heiss, weshalb wir sie beschatten müssen. Einige jedoch – wie Chili oder Tomatillo – lieben die Wärme und gedeihen prächtig. So suchen wir geduldig für jede Pflanze den idealen Standort. Im Winter wiederum können wir an den Hängen Wintergemüse wie Pak Choi, Chicorée oder Federkohl ernten.",
    terracedBedsTitle: "Terrassierte Beete",
    terracedBedsText: "Unsere Hangbeete nutzen die natürliche Topografie und schaffen optimale Wachstumsbedingungen für verschiedene Gemüsesorten.",
    seedlingsTitle: "Anzucht von Setzlingen",
    seedlingsText: "Wir ziehen all unser Gemüse selbst zum Teil aus eigenen Samen. Die Erde dafür kommt von unserm Kompost.",
    crestoTitle: "Garten Cresto",
    crestoText: "Cresto liegt zuhinterst im Centovalli am Nordhang auf ca. 850 M.ü.M. Eine relativ flache Wiese von 1500m2 verwandeln wir langsam in einen Garten. Die Sonneneinstrahlung ist weniger stark und hier wachsen Salate, Kohlarten und Kräuter. Der Boden ist lehmiger und kann dadurch Wasser besser halten. Im Winter wird es hier kälter, so dass weniger Wintergemüsesorten angebaut werden können.",
    cabbageTitle: "Kohlgemüse mit Bergpanorama",
    cabbageText: "Die spektakuläre Aussicht in das valle vigezzo macht die Gartenarbeit zu einem besonderen Erlebnis.",
    mushroomsTitle: "Pilzzucht",
    mushroomsText: "Wir kultivieren verschiedene Speisepilze auf Holzsubstraten als Teil unseres geschlossenen Kreislaufsystems."
  },
  it: {
    title: "I nostri giardini di permacultura",
    description: "In due località nella Centovalli cerchiamo di coltivare ortaggi e creare habitat per persone e animali. Costruiamo il suolo, creiamo aiuole, strutture per rettili e insetti e rendiamo abitabili vecchie case",
    learnMore: "Scopri di più sulla permacultura →",
    vignasciaTitle: "Giardino Vignascia",
    vignasciaText: "Tra i villaggi di Lionza e Verdasio, direttamente sul sentiero escursionistico Via Marcato, si trova il giardino Vignascia. È orientato a sud e si trova a circa 650 metri sul livello del mare. Il terreno è ripido, il suolo asciutto e sabbioso. La sfida più grande è portare acqua e nutrienti nel terreno. In estate diventa troppo caldo per molte piante, quindi dobbiamo ombreggiarle. Alcune però – come il peperoncino o il tomatillo – amano il calore e prosperano magnificamente. Così cerchiamo pazientemente la posizione ideale per ogni pianta. In inverno, invece, possiamo raccogliere verdure invernali come Pak Choi, cicoria o cavolo riccio sui pendii.",
    terracedBedsTitle: "Aiuole a terrazza",
    terracedBedsText: "Le nostre aiuole in pendenza sfruttano la topografia naturale e creano condizioni di crescita ottimali per diverse varietà di ortaggi.",
    seedlingsTitle: "Coltivazione di piantine",
    seedlingsText: "Coltiviamo tutte le nostre verdure in parte da semi propri. La terra proviene dal nostro compost.",
    crestoTitle: "Giardino Cresto",
    crestoText: "Cresto si trova in fondo alla Centovalli sul versante nord a circa 850 m s.l.m. Stiamo lentamente trasformando un prato relativamente pianeggiante di 1500m2 in un giardino. L'irraggiamento solare è meno intenso e qui crescono insalate, cavoli ed erbe aromatiche. Il terreno è più argilloso e può quindi trattenere meglio l'acqua. In inverno fa più freddo, quindi si possono coltivare meno varietà di verdure invernali.",
    cabbageTitle: "Cavoli con panorama montano",
    cabbageText: "La spettacolare vista sulla valle vigezzo rende il lavoro in giardino un'esperienza speciale.",
    mushroomsTitle: "Coltivazione di funghi",
    mushroomsText: "Coltiviamo vari funghi commestibili su substrati di legno come parte del nostro sistema a ciclo chiuso."
  }
}

export function PermacultureSection() {
  const { language } = useLanguage()
  const t = translations[language]

  return (
    <section id="permaculture" className="py-20 section-alternate">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-4">{t.title}</h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
          <p className="max-w-3xl mx-auto text-muted-foreground">
            {t.description}
          </p>
          <div className="mt-4">
            <Link
              href="/permaculture"
              className="inline-flex items-center text-primary hover:text-primary/80 transition-colors"
            >
              {t.learnMore}
            </Link>
          </div>
        </div>

        {/* Garten Vignascia Section */}
        <div className="mb-16">
          <h3 className="text-4xl font-bold mb-8 text-center">{t.vignasciaTitle}</h3>
          <div className="w-full mb-8">
            <p className="text-muted-foreground text-lg leading-relaxed">
              {t.vignasciaText}
            </p>
          </div>

          {/* Bilder für Garten Vignascia */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex flex-col h-full">
              <div className="relative h-80 rounded-t-lg overflow-hidden">
                <LoadingImage src="/terraced-garden-beds.jpeg" alt={t.terracedBedsTitle} fill className="object-cover" />
              </div>
              <div className="bg-background rounded-b-lg p-6 shadow-md flex-grow">
                <h4 className="text-2xl font-bold mb-2">{t.terracedBedsTitle}</h4>
                <p className="text-muted-foreground">
                  {t.terracedBedsText}
                </p>
              </div>
            </div>
            <div className="flex flex-col h-full">
              <div className="relative h-80 rounded-t-lg overflow-hidden">
                <LoadingImage src="/anzucht-setzlinge.jpg" alt={t.seedlingsTitle} fill className="object-cover" />
              </div>
              <div className="bg-background rounded-b-lg p-6 shadow-md flex-grow">
                <h4 className="text-2xl font-bold mb-2">{t.seedlingsTitle}</h4>
                <p className="text-muted-foreground">
                  {t.seedlingsText}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Garten Cresto Section */}
        <div className="mb-16">
          <h3 className="text-4xl font-bold mb-8 text-center">{t.crestoTitle}</h3>
          <div className="w-full mb-8">
            <p className="text-muted-foreground text-lg leading-relaxed">
              {t.crestoText}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex flex-col h-full">
              <div className="relative h-80 rounded-t-lg overflow-hidden">
                <LoadingImage
                  src="/gemuese-cresto-aussicht.jpeg"
                  alt={t.cabbageTitle}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="bg-background rounded-b-lg p-6 shadow-md flex-grow">
                <h4 className="text-2xl font-bold mb-2">{t.cabbageTitle}</h4>
                <p className="text-muted-foreground">
                  {t.cabbageText}
                </p>
              </div>
            </div>
            <div className="flex flex-col h-full">
              <div className="relative h-80 rounded-t-lg overflow-hidden">
                <LoadingImage src="/oyster-mushrooms.jpeg" alt={t.mushroomsTitle} fill className="object-cover" />
              </div>
              <div className="bg-background rounded-b-lg p-6 shadow-md flex-grow">
                <h4 className="text-2xl font-bold mb-2">{t.mushroomsTitle}</h4>
                <p className="text-muted-foreground">
                  {t.mushroomsText}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
