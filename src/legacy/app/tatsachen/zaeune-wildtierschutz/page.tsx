'use client'

import { LoadingImage } from "@/components/loading-image"
import Link from "next/link"
import { ArrowLeft } from 'lucide-react'
import { ZoomableImage } from "@/components/zoomable-image"
import { useLanguage } from "@/contexts/LanguageContext"

const translations = {
  de: {
    backLink: "Zurück zum Blog",
    title: "Zäune für den Wildtierschutz",
    subtitle: "Irgendwann mussten wir einsehen, es geht nicht ohne Zaun",
    necessaryTitle: "Ist das Wirklich nötig?",
    necessaryText: "Wir waren noch nicht lange eingezogen, als wir unserem Nachbarn von unseren Plänen mit dem Garten erzählten. Als er ein Kind war, hatte seine Mutter hier viel Gemüse selbst angebaut, auch viele Obstbäume stehen immer noch auf seinem Land. Allerdings gibt es damals nicht so viele Wildtiere wie heute. Er rät uns daher, einen Zaun zu machen, sonst werde alles gefressen. Wir dachten uns, ach was. Doch mit der Zeit wurden die Rehe immer frecher und haben quasi in unserem Garten gewohnt und sich jede Nacht an unserem Salatbuffet bedient. Auch alle Bäume, Büsche und Beeren wurden abgefressen. Da war uns klar, nur ein Zaun hilft.",
    typesTitle: "Verschiedene Arten von Wildschutzzäunen",
    electricTitle: "Elektrozaun Cresto",
    electricText: "Eine «flache» Wiese die von allen Seiten gut zugänglich ist. Hier haben wir uns für einen Elektrozaun entschieden. Es braucht wenig Material und gibt einem nicht so das Gefühl von eingesperrt sein im Garten. Der Unterhalt ist etwas aufwändig, der Zaun muss regelmässig ausgemäht werden damit der Strom nicht abgeleitet wird.",
    meshTitle: "Maschendrahtzaun Vignascia",
    meshText: "Das Gelände ist steil, felsig umgeben von Wald. Es wäre unmöglich den Zaun regelmässig auszumähen. Also erstellt Markus hier einen 2m Hohen Zaun aus Maschendraht. Wir kaufen ihn gebraucht von einem Bauer in Schwyz der darin Damhirsche gehalten hatte. Wir wollen das Gegenteil, die Tiere nicht reinlassen. Die Pfosten aus Kastanienholz werden mit Leinöl bemalt und in die Bodenhülsen gestellt und verschraubt. Die Bodenhülsen aus Metall werden in den Boden geschlagen, zum Teil werden sie direkt auf den Felsen befestigt. Es ist sehr viel Arbeit die schweren Drahtrollen den steilen Hang hochzuziehen, den Draht zu spannen, die Pfosten zum Teil abzuspannen und die Hülsen zu setzen. Dafür ist der Unterhalt gleich null.",
    benjesTitle: "Benjeshecke",
    benjesText: "An geeigneten Stellen haben wir als Ergänzung, eine Benjeshecke angelegt. Mit Ästen von zurückgeschnittenen Bäumen und Sträuchern schaffen wir so neue Lebensräume für Eidechsen und Co.",
    allLink: "Alle TatSachen",
    imageAlts: {
      main: "Wildschutzzaun im Garten",
      badger: "Wildkamera Aufnahme: Dachs",
      boar: "Wildkamera Aufnahme: Wildschweine",
      deer: "Wildkamera Aufnahme: Rehe",
      electric: "Elektrozaun Cresto",
      mesh: "Maschendrahtzaun Vignascia",
      benjes: "Benjeshecke"
    }
  },
  it: {
    backLink: "Torna al blog",
    title: "Recinzioni per la protezione della fauna selvatica",
    subtitle: "Ad un certo punto abbiamo dovuto ammettere che non si può fare senza recinzione",
    necessaryTitle: "È davvero necessario?",
    necessaryText: "Non eravamo trasferiti da molto quando abbiamo raccontato al nostro vicino dei nostri piani per il giardino. Quando era bambino, sua madre coltivava qui molte verdure, ci sono ancora molti alberi da frutto sulla sua terra. Tuttavia, allora non c'erano così tanti animali selvatici come oggi. Ci consiglia quindi di fare una recinzione, altrimenti tutto verrà mangiato. Abbiamo pensato, ma va. Ma col tempo i caprioli sono diventati sempre più sfacciati e hanno praticamente vissuto nel nostro giardino e si sono serviti ogni notte al nostro buffet di insalate. Anche tutti gli alberi, cespugli e bacche sono stati mangiati. Allora ci è stato chiaro che solo una recinzione aiuta.",
    typesTitle: "Diversi tipi di recinzioni per la fauna selvatica",
    electricTitle: "Recinzione elettrica Cresto",
    electricText: "Un prato «piatto» facilmente accessibile da tutti i lati. Qui abbiamo optato per una recinzione elettrica. Richiede poco materiale e non dà la sensazione di essere rinchiusi in giardino. La manutenzione è un po' laboriosa, la recinzione deve essere regolarmente falciata affinché la corrente non venga dispersa.",
    meshTitle: "Recinzione a rete metallica Vignascia",
    meshText: "Il terreno è ripido, roccioso circondato da bosco. Sarebbe impossibile falciare regolarmente la recinzione. Quindi Markus crea qui una recinzione alta 2m in rete metallica. La compriamo usata da un contadino di Schwyz che ci teneva cervi. Noi vogliamo il contrario, non far entrare gli animali. I pali in legno di castagno vengono dipinti con olio di lino e messi nelle boccole di terra e avvitati. Le boccole di terra in metallo vengono conficcate nel terreno, in parte vengono fissate direttamente sulla roccia. È molto lavoro tirare su i pesanti rotoli di filo sul ripido pendio, tendere il filo, in parte ancorare i pali e mettere le boccole. In compenso la manutenzione è pari a zero.",
    benjesTitle: "Siepe Benjes",
    benjesText: "In punti adatti abbiamo creato come complemento una siepe Benjes. Con rami di alberi e arbusti potati creiamo così nuovi habitat per lucertole e simili.",
    allLink: "Tutti i Fatti",
    imageAlts: {
      main: "Recinzione di protezione fauna selvatica in giardino",
      badger: "Ripresa fotocamera fauna: Tasso",
      boar: "Ripresa fotocamera fauna: Cinghiali",
      deer: "Ripresa fotocamera fauna: Caprioli",
      electric: "Recinzione elettrica Cresto",
      mesh: "Recinzione a rete metallica Vignascia",
      benjes: "Siepe Benjes"
    }
  }
}

export default function ZaeuneWildtierschutzPage() {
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
            <LoadingImage src="/zaun1.jpg" alt={t.imageAlts.main} fill className="object-cover" />
          </div>

          <div className="prose prose-lg max-w-none">
            <h2>{t.necessaryTitle}</h2>
            <p>{t.necessaryText}</p>

            <div className="grid md:grid-cols-3 gap-4 my-8">
              <div className="relative h-64 rounded-lg overflow-hidden">
                <ZoomableImage src="/wildkamera1.jpg" alt={t.imageAlts.badger} fill className="object-cover" containerClassName="w-full h-full" />
              </div>
              <div className="relative h-64 rounded-lg overflow-hidden">
                <ZoomableImage src="/wildkamera2.jpg" alt={t.imageAlts.boar} fill className="object-cover" containerClassName="w-full h-full" />
              </div>
              <div className="relative h-64 rounded-lg overflow-hidden">
                <ZoomableImage src="/wildkamera3.jpg" alt={t.imageAlts.deer} fill className="object-cover" containerClassName="w-full h-full" />
              </div>
            </div>

            <h2>{t.typesTitle}</h2>

            <h3>{t.electricTitle}</h3>
            <p>{t.electricText}</p>

            <div className="relative h-64 md:h-96 rounded-lg overflow-hidden my-8">
              <ZoomableImage src="/elektrozaun-cresto.jpg" alt={t.imageAlts.electric} fill className="object-cover" containerClassName="w-full h-full" />
            </div>

            <h3>{t.meshTitle}</h3>
            <p>{t.meshText}</p>

            <div className="relative h-64 md:h-96 rounded-lg overflow-hidden my-8">
              <ZoomableImage src="/maschendrahtzaun-vignascia.jpg" alt={t.imageAlts.mesh} fill className="object-cover" containerClassName="w-full h-full" />
            </div>

            <h3>{t.benjesTitle}</h3>
            <p>{t.benjesText}</p>

            <div className="relative h-64 md:h-96 rounded-lg overflow-hidden my-8">
              <ZoomableImage src="/benjeshecke.jpg" alt={t.imageAlts.benjes} fill className="object-cover" containerClassName="w-full h-full" />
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
