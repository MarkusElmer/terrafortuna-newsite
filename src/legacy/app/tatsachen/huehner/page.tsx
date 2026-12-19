'use client'

import Link from "next/link"
import { ZoomableImage } from "@/components/zoomable-image"
import { useLanguage } from "@/contexts/LanguageContext"

const translations = {
  de: {
    title: "Hühner",
    text1: "Hühner zu halten, schwebte uns schon lange vor es gibt dabei aber viel zu beachten und bedenken. Lage und grösse des Stalls, Auslauf und Schutz vor Feinde wir Fuchs, Wiesel, Wolf und Habicht. Dann galt es die für uns passende Rasse zu finden. Markus kam nach längerer Recherche auf die Zwergwyandotten. Sie sind zutraulich, ruhig, kälteunempfindlich, können nicht allzu gut fliegen, legen ca. 100-140Eier im Jahr, eignen sich zur Naturbrut. Im A-Bulletin sahen wir dann die Anzeige: Zwergwyandotten Schar, 11 Hühner und 1 Hahn, zu verkaufen. Das war der Startschuss für die Realisierung des Projekts Hühner.",
    text2: "Nun geht’s an die Planung und Vorberatung. Wir sehen schnell das es aufgrund der vielen Feinde nicht ohne Voliere geht. Mit Tatkräftiger Unterstützung von Freunden steht die Voliere in, für unsere Verhältnisse, Rekordzeit. Drei Monate vergehen von Startschuss bis zu Einzug der Zwerge. Die ersten Tage sind etwas turbulent, doch dann nehmen sie die Nester an, laufen durch den Tunnel und schlafen im Stall. Nun können sie die nähere Umgebung nach und nach selbst erkunden. Wir möchten nicht das sie gefressen werden aber sie freilaufen zu lassen, wenn wir in der Nähe sind, versuchen wir trotzdem.",
    backLink: "← Alle TatSachen",
    imageAlts: {
      img1: "Hühner im Auslauf",
      img2: "Bau der Voliere",
      img3: "Voliere Detail",
      img4: "Hühner Detail",
      img5: "Hühnerstall",
      img6: "Auslauf",
      img7: "Hühner Gruppe"
    }
  },
  it: {
    title: "Galline",
    text1: "Tenere delle galline era un'idea che avevamo da molto tempo, ma ci sono molte cose da considerare e a cui pensare. Posizione e dimensioni del pollaio, spazio per razzolare e protezione da predatori come volpi, donnole, lupi e falchi. Poi dovevamo trovare la razza giusta per noi. Dopo lunghe ricerche, Markus ha scoperto le Wyandotte nane. Sono docili, tranquille, insensibili al freddo, non volano molto bene, depongono circa 100-140 uova all'anno e sono adatte alla cova naturale. Poi abbiamo visto l'annuncio sull'A-Bulletin: gruppo di Wyandotte nane, 11 galline e 1 gallo, in vendita. Quello è stato il segnale di partenza per la realizzazione del progetto galline.",
    text2: "Ora passiamo alla pianificazione e preparazione. Capiamo subito che a causa dei molti predatori non si può fare senza una voliera. Con il supporto attivo di amici, la voliera viene costruita in tempi record, per i nostri standard. Passano tre mesi dal via all'arrivo delle nane. I primi giorni sono un po' turbolenti, ma poi accettano i nidi, corrono attraverso il tunnel e dormono nel pollaio. Ora possono esplorare gradualmente l'ambiente circostante da sole. Non vogliamo che vengano mangiate, ma cerchiamo comunque di farle razzolare libere quando siamo nelle vicinanze.",
    backLink: "← Tutti i Fatti",
    imageAlts: {
      img1: "Galline nel recinto",
      img2: "Costruzione della voliera",
      img3: "Dettaglio della voliera",
      img4: "Dettaglio galline",
      img5: "Pollaio",
      img6: "Recinto",
      img7: "Gruppo di galline"
    }
  }
}

export default function BlogPostPage() {
  const { language } = useLanguage()
  const t = translations[language]

  return (
    <main className="min-h-screen bg-background">
      <div className="pt-20"></div>
      <article className="py-12 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <h1 className="text-3xl md:text-5xl font-bold mb-4">{t.title}</h1>
            </div>

            <div className="prose max-w-none">
              <div className="relative h-64 md:h-96 rounded-lg overflow-hidden my-8">
                <ZoomableImage src="/images/huehner/1.jpg" alt={t.imageAlts.img1} fill className="object-cover" containerClassName="w-full h-full" />
              </div>

              <p>{t.text1}</p>

              <div className="grid md:grid-cols-2 gap-4 my-8">
                <div className="relative h-64 rounded-lg overflow-hidden">
                  <ZoomableImage src="/images/huehner/2.jpg" alt={t.imageAlts.img2} fill className="object-cover" containerClassName="w-full h-full" />
                </div>
                <div className="relative h-64 rounded-lg overflow-hidden">
                  <ZoomableImage src="/images/huehner/3.jpg" alt={t.imageAlts.img3} fill className="object-cover" containerClassName="w-full h-full" />
                </div>
              </div>

              <p>{t.text2}</p>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 my-8">
                <div className="relative h-64 rounded-lg overflow-hidden">
                  <ZoomableImage src="/images/huehner/4.jpg" alt={t.imageAlts.img4} fill className="object-cover" containerClassName="w-full h-full" />
                </div>
                <div className="relative h-64 rounded-lg overflow-hidden">
                  <ZoomableImage src="/images/huehner/5.jpg" alt={t.imageAlts.img5} fill className="object-cover" containerClassName="w-full h-full" />
                </div>
                <div className="relative h-64 rounded-lg overflow-hidden">
                  <ZoomableImage src="/images/huehner/6.jpg" alt={t.imageAlts.img6} fill className="object-cover" containerClassName="w-full h-full" />
                </div>
                <div className="relative h-64 rounded-lg overflow-hidden">
                  <ZoomableImage src="/images/huehner/7.jpg" alt={t.imageAlts.img7} fill className="object-cover" containerClassName="w-full h-full" />
                </div>
              </div>
            </div>

            <div className="mt-12 pt-6 border-t">
              <Link href="/tatsachen#top" className="text-primary hover:text-primary/80 transition-colors">{t.backLink}</Link>
            </div>
          </div>
        </div>
      </article>
    </main>
  )
}
