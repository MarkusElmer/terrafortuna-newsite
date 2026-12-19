import Link from "next/link"
import { useLanguage } from "@/contexts/LanguageContext"

const translations = {
  de: { title: "Momente", description: "Kleine Augenblicke aus unserem Alltag im Centovalli – direkt vom Hof geteilt.", all: "Alle Momente →" },
  it: { title: "Momenti", description: "Piccoli attimi della nostra vita quotidiana nelle Centovalli – condivisi direttamente dalla fattoria.", all: "Tutti i momenti →" },
}

/** Die neuesten Momente; nginx setzt das Fragment per SSI ein (ohne Momente bleibt die Sektion verborgen) */
export function MomenteTeaser() {
  const { language } = useLanguage()
  const t = translations[language]
  return (
    <section id="momente" className="momente-teaser py-16 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-5xl md:text-6xl font-bold mb-4">{t.title}</h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
          <p className="max-w-3xl mx-auto text-muted-foreground">{t.description}</p>
        </div>
        <div
          className="moment-tiles"
          data-momente-latest={language}
          dangerouslySetInnerHTML={{ __html: `<!--# include virtual="/momente-data/latest-${language}.html" -->` }}
        />
        <div className="mt-8 text-center">
          <Link href="/momente" className="inline-flex items-center text-primary hover:text-primary/80 transition-colors">{t.all}</Link>
        </div>
      </div>
    </section>
  )
}
