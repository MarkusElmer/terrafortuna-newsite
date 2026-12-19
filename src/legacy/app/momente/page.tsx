import { useLanguage } from "@/contexts/LanguageContext"

const translations = {
  de: {
    title: "Momente",
    description: "Kleine Augenblicke aus unserem Alltag im Centovalli – direkt vom Hof geteilt, die neuesten zuoberst.",
    empty: "Noch keine Momente – bald geht's los.",
    loading: "Weitere Momente werden geladen …",
    timeline: "Zeitleiste",
  },
  it: {
    title: "Momenti",
    description: "Piccoli attimi della nostra vita quotidiana nelle Centovalli – condivisi direttamente dalla fattoria, i più recenti in alto.",
    empty: "Ancora nessun momento – presto si parte.",
    loading: "Caricamento di altri momenti …",
    timeline: "Linea del tempo",
  },
}

export default function MomentePage() {
  const { language } = useLanguage()
  const t = translations[language]
  return (
    <main className="min-h-screen">
      <div className="pt-20"></div>
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4">{t.title}</h1>
            <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
            <p className="max-w-3xl mx-auto text-muted-foreground">{t.description}</p>
          </div>
          <div
            id="momente-feed"
            className="momente-feed"
            data-lang={language}
            dangerouslySetInnerHTML={{ __html: `<!--# include virtual="/momente-data/feed-${language}.html" -->` }}
          />
          <p className="momente-empty text-center text-muted-foreground" hidden>{t.empty}</p>
          <p id="momente-more" className="text-center text-sm text-muted-foreground py-8" hidden>{t.loading}</p>
        </div>
      </section>
      <nav id="momente-scrubber" className="scrubber" aria-label={t.timeline} hidden>
        <div className="scrubber-track"></div>
        <div className="scrubber-thumb"><span className="scrubber-bubble"></span></div>
      </nav>
    </main>
  )
}
