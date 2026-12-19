'use client'

import Image from "next/image"
import Link from "next/link"
import { ZoomableImage } from "@/components/zoomable-image"
import { useLanguage } from "@/contexts/LanguageContext"

const translations = {
  de: {
    title: "Sanierung Haus Vignascia",
    subtitle: "Im Sommer 2018 sind wir eingezogen. Das Haus hatte jedoch noch keine Küche und auch sonst war es nicht sehr gemütlich, so dass wir bald mit sanieren anfangen. Erst kommt die Küche, später das Bad, der Boden OG und irgendwann das Dach, neue Fenster…",
    kitchenTitle: "Küche",
    ideaTitle: "Von der Idee zur Wirklichkeit",
    ideaText: "Erst wollten wir eine alte Küche günstig kaufen und hier einbauen. Wir hätten sie irgendwo holen und transportieren müssen und dann noch einpassen. Das schien uns zu kompliziert also beschlossen wir selbst eine Küche zu bauen. Folgende Kriterien sollte sie erfüllen:",
    criteria: [
      "Verwendung natürlicher Materialien",
      "Minimale Kosten durch Selbstbau und Upcycling",
      "Eine Küche, die zum rustikalen Charakter des Steinhauses passt"
    ],
    planText: "Nach einigen Skizzen und Planungen machten wir uns auf die Suche nach geeignetem Holz. Beim Baustoffhändler in der Nähe fanden wir günstiges, rohes Bauholz. Mit der Hobelmaschine des Grossvaters – ein robustes Gerät, das trotz seines Alters hervorragende Arbeit leistet, bearbeiteten wir die Bretter.",
    buildTitle: "Der Aufbau der Küche",
    buildText1: "Mit dem vorbereiteten Holz begannen wir den eigentlichen Bau der Küche. Zuerst errichteten wir ein stabiles Grundgerüst aus Holzbalken, das später mit den gehobelten Brettern verkleidet wurde.",
    buildText2: "Besonders wichtig war uns die Arbeitsplatte – sie musste strapazierfähig und pflegeleicht sein. Wir entschieden uns für massive Holzbretter, die wir mehrfach mit Leinöl behandelten, um sie wasserabweisend und robust zu machen.",
    buildText3: "Als Rückwand entschieden wir uns für eine bedruckte Alu-Dibond Platte.",
    buildText4: "Ein besonderes Highlight unserer Küche ist die Spüle. Statt eine neue zu kaufen, haben wir einen Teil eines alten Kupferboilers umfunktioniert.",
    backLink: "← Alle TatSachen",
    imageAlts: {
      kitchen1: "Selbstgebaute Küche aus Holz mit Regal und bedruckter Alu- Dibond Platte als Rückwand",
      before: "Rohzustand der Küche vor der Sanierung",
      planing: "Holzbearbeitung mit der Hobelmaschine im Freien",
      plan: "Handgezeichneter Plan der Küche",
      build: "Bauprozess der Küche mit Holzgerüst und Wandverkleidung",
      detail: "Detailansicht der fertigen Küche mit dem kupfernen Boilerteil als Spüle"
    }
  },
  it: {
    title: "Ristrutturazione Casa Vignascia",
    subtitle: "Nell'estate del 2018 ci siamo trasferiti. La casa però non aveva ancora una cucina e non era nemmeno molto accogliente, così abbiamo presto iniziato a ristrutturare. Prima viene la cucina, poi il bagno, il pavimento del piano superiore e un giorno il tetto, nuove finestre…",
    kitchenTitle: "Cucina",
    ideaTitle: "Dall'idea alla realtà",
    ideaText: "All'inizio volevamo comprare una cucina usata economica e installarla qui. Avremmo dovuto andarla a prendere da qualche parte e trasportarla e poi adattarla. Ci sembrava troppo complicato quindi abbiamo deciso di costruire noi stessi una cucina. Doveva soddisfare i seguenti criteri:",
    criteria: [
      "Uso di materiali naturali",
      "Costi minimi attraverso l'autocostruzione e l'upcycling",
      "Una cucina che si adatti al carattere rustico della casa in pietra"
    ],
    planText: "Dopo alcuni schizzi e pianificazioni ci siamo messi alla ricerca del legno adatto. Dal rivenditore di materiali edili nelle vicinanze abbiamo trovato legno grezzo economico. Con la piallatrice del nonno – un dispositivo robusto che nonostante la sua età fa un lavoro eccellente, abbiamo lavorato le tavole.",
    buildTitle: "La costruzione della cucina",
    buildText1: "Con il legno preparato abbiamo iniziato la vera e propria costruzione della cucina. Prima abbiamo eretto una solida struttura di base in travi di legno, che è stata poi rivestita con le tavole piallate.",
    buildText2: "Particolarmente importante per noi era il piano di lavoro – doveva essere resistente e facile da pulire. Abbiamo optato per tavole di legno massello che abbiamo trattato più volte con olio di lino per renderle idrorepellenti e robuste.",
    buildText3: "Come parete posteriore abbiamo scelto una lastra di Alu-Dibond stampata.",
    buildText4: "Un punto culminante speciale della nostra cucina è il lavello. Invece di comprarne uno nuovo, abbiamo riconvertito una parte di un vecchio boiler in rame.",
    backLink: "← Tutti i Fatti",
    imageAlts: {
      kitchen1: "Cucina autocostruita in legno con scaffale e lastra Alu-Dibond stampata come parete posteriore",
      before: "Stato grezzo della cucina prima della ristrutturazione",
      planing: "Lavorazione del legno con la piallatrice all'aperto",
      plan: "Piano disegnato a mano della cucina",
      build: "Processo di costruzione della cucina con struttura in legno e rivestimento a parete",
      detail: "Vista dettagliata della cucina finita con la parte del boiler in rame come lavello"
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
              <p className="text-xl text-muted-foreground mt-4">{t.subtitle}</p>
            </div>

            <div className="prose max-w-none">
              <h2>{t.kitchenTitle}</h2>

              <div className="relative h-64 md:h-96 rounded-lg overflow-hidden my-8">
                <ZoomableImage src="/kueche1.jpg" alt={t.imageAlts.kitchen1} fill className="object-cover" containerClassName="w-full h-full" />
              </div>

              <h2>{t.ideaTitle}</h2>
              <p>{t.ideaText}</p>
              <ul className="list-disc pl-5">
                {t.criteria.map((item, i) => <li key={i}>{item}</li>)}
              </ul>

              <p>{t.planText}</p>

              <div className="grid md:grid-cols-3 gap-4 my-8">
                <div className="relative h-64 rounded-lg overflow-hidden">
                  <ZoomableImage src="/images/vigvorher.jpg" alt={t.imageAlts.before} fill className="object-cover" containerClassName="w-full h-full" />
                </div>
                <div className="relative h-64 rounded-lg overflow-hidden">
                  <ZoomableImage src="/images/vighobeln.jpg" alt={t.imageAlts.planing} fill className="object-cover" containerClassName="w-full h-full" />
                </div>
                <div className="relative h-64 rounded-lg overflow-hidden">
                  <ZoomableImage src="/images/vigplan.jpg" alt={t.imageAlts.plan} fill className="object-cover" containerClassName="w-full h-full" />
                </div>
              </div>

              <h2>{t.buildTitle}</h2>
              <p>{t.buildText1}</p>
              <p>{t.buildText2}</p>
              <p>{t.buildText3}</p>
              <p>{t.buildText4}</p>

              <div className="grid md:grid-cols-2 gap-8 my-8">
                <div className="relative h-64 rounded-lg overflow-hidden">
                  <ZoomableImage src="/kueche2.jpg" alt={t.imageAlts.build} fill className="object-cover" containerClassName="w-full h-full" />
                </div>
                <div className="relative h-64 rounded-lg overflow-hidden">
                  <ZoomableImage src="/kueche3.jpg" alt={t.imageAlts.detail} fill className="object-cover" containerClassName="w-full h-full" />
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
