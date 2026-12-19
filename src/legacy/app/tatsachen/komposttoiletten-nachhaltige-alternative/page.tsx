'use client'

import Link from "next/link"
import { ArrowLeft } from 'lucide-react'
import { ZoomableImage } from "@/components/zoomable-image"
import { useLanguage } from "@/contexts/LanguageContext"

const translations = {
  de: {
    backLink: "Zurück zu TatSachen",
    title: "Komposttoilette",
    waterTitle: "Wasser",
    waterText1: "Trinkwasser war in der Schweiz lange Zeit im Überfluss vorhanden. Das erklärt auch den verschwenderischen Umgang damit. Doch in den letzten Jahren hat sich das geändert. Der Bund hat angefangen nach neuen Grundwasservorkommen zu suchen da diese knapp werden und oft verschmutzt sind. Den Trinkwasserverbrauch so weit wie möglich zu reduzieren ist in einem nachhaltigen Gebäude selbstverständlich.",
    waterText2: "Einer der grössten Trinkwasserverschwendungen entsteht durch das WC (Water Closet). 17'520 Liter Trinkwasser spülen wir täglich ins WC hinunter. (8l x 6 WC-Spülungen x 365 Tage) Danach wird es über Kilometer lange Leitungen in eine Anlage geleitet, wo es unter grossem Aufwand gereinigt wird. Doch auch durch diese Massnahmen können nicht alle giftigen Stoffe und Rückstände von Weichspülern und Medikamenten entfernt werden. Von der Kläranlage wird es in den nächsten Fluss geleitet und gelangt über das Flusssystem schliesslich ins Meer. Dieses Wasser fehlt dann in den Böden und das Grundwasser sinkt.",
    ourTitle: "Unsere Komposttoilette",
    ourText: "Wir haben die einfachste und günstigste Variante, die allerdings mit etwas Arbeit verbunden ist. Unter dem Gestell aus Holz ist ein Eimer. In diesen kommt erst eine Schicht Sägespäne, Holzschnitzel, Asche oder Laub. Nach jedem Tolettengang kommt wieder eine Schicht Streumaterial drauf. Bevor der Eimer allzu voll ist, wird es geleert. Wir haben zwei grosse Gruben gegraben ca. 80x80cm x2m. Der Inhalt des Eimers wir in eine der gruben gefüllt. Ist die Grube voll wird die 2te befüllt während die erste 1-2 Jahre kompostiert. Bevor die 2te voll ist wird die Erde an Bäume und Sträucher verteilt.",
    benefitsTitle: "Vorteile von Komposttoiletten",
    envTitle: "Umweltfreundlichkeit",
    envText: "Komposttoiletten sparen erhebliche Mengen Wasser - eine herkömmliche Toilette verbraucht etwa 6-9 Liter pro Spülung. Sie reduzieren die Belastung von Kläranlagen und verwandeln Abfall in wertvollen Kompost für den Garten.",
    indepTitle: "Unabhängigkeit von der Kanalisation",
    indepText: "Besonders in ländlichen Gebieten oder bei Neubauten können Komposttoiletten eine kostengünstige Alternative zum Kanalanschluss darstellen. Sie funktionieren völlig autark und benötigen keine aufwendige Infrastruktur.",
    nutrientTitle: "Nährstoffkreislauf",
    nutrientText: "Der entstehende Kompost ist reich an Nährstoffen und kann nach ausreichender Reifezeit als Dünger für Zierpflanzen und Bäume verwendet werden. Dies schließt den natürlichen Nährstoffkreislauf.",
    moreInfo: "Mehr zu dem Thema findest du hier: ",
    newInfoText: "Merkblatt, vom Bundesamt für Wohnungswesen, wo mehrere Komposttoiletten -Systeme in Städtischem Gebiet, in Mehrfamilienhäusern, verbaut wurden und ein Erfahrungsbericht erstellt wurde.",
    newLinkText: "Erfahrungsbericht (PDF)",
    allLink: "Alle TatSachen",
    imageAlts: {
      water: "Wasser im Centovalli",
      toilet: "Praktische Komposttoilette im Einsatz"
    }
  },
  it: {
    backLink: "Torna a Fatti",
    title: "Toilette a compost",
    waterTitle: "Acqua",
    waterText1: "L'acqua potabile in Svizzera è stata a lungo disponibile in abbondanza. Questo spiega anche l'uso sprecone. Ma negli ultimi anni questo è cambiato. La Confederazione ha iniziato a cercare nuove fonti di acque sotterranee poiché queste stanno diventando scarse e spesso inquinate. Ridurre il consumo di acqua potabile il più possibile è ovvio in un edificio sostenibile.",
    waterText2: "Uno dei maggiori sprechi di acqua potabile è causato dal WC (Water Closet). 17'520 litri di acqua potabile vengono scaricati quotidianamente nel WC. (8l x 6 scarichi WC x 365 giorni) Successivamente viene convogliata attraverso chilometri di tubature in un impianto dove viene pulita con grande sforzo. Ma anche con queste misure non possono essere rimosse tutte le sostanze tossiche e i residui di ammorbidenti e medicinali. Dall'impianto di depurazione viene convogliata nel fiume più vicino e attraverso il sistema fluviale arriva infine al mare. Quest'acqua manca poi nei terreni e la falda freatica si abbassa.",
    ourTitle: "La nostra toilette a compost",
    ourText: "Abbiamo la variante più semplice ed economica, che però comporta un po' di lavoro. Sotto la struttura in legno c'è un secchio. In questo viene prima messo uno strato di segatura, trucioli di legno, cenere o foglie. Dopo ogni uso del bagno viene aggiunto un altro strato di materiale di lettiera. Prima che il secchio sia troppo pieno, viene svuotato. Abbiamo scavato due grandi fosse di circa 80x80cm x2m. Il contenuto del secchio viene versato in una delle fosse. Quando la fossa è piena, viene riempita la seconda mentre la prima composta per 1-2 anni. Prima che la seconda sia piena, la terra viene distribuita ad alberi e arbusti.",
    benefitsTitle: "Vantaggi delle toilette a compost",
    envTitle: "Rispetto ambientale",
    envText: "Le toilette a compost risparmiano quantità considerevoli di acqua - un WC convenzionale consuma circa 6-9 litri per scarico. Riducono il carico sugli impianti di depurazione e trasformano i rifiuti in compost prezioso per il giardino.",
    indepTitle: "Indipendenza dalla rete fognaria",
    indepText: "Soprattutto nelle aree rurali o nelle nuove costruzioni, le toilette a compost possono rappresentare un'alternativa economica al collegamento fognario. Funzionano in modo completamente autonomo e non richiedono infrastrutture complesse.",
    nutrientTitle: "Ciclo dei nutrienti",
    nutrientText: "Il compost risultante è ricco di nutrienti e può essere utilizzato come fertilizzante per piante ornamentali e alberi dopo un tempo di maturazione sufficiente. Questo chiude il ciclo naturale dei nutrienti.",
    moreInfo: "Maggiori informazioni sull'argomento qui: ",
    newInfoText: "Scheda informativa dell'Ufficio federale delle abitazioni, dove sono stati installati diversi sistemi di toilette a compost in aree urbane, in condomini, ed è stato redatto un rapporto sulle esperienze.",
    newLinkText: "Rapporto sulle esperienze (PDF)",
    allLink: "Tutti i Fatti",
    imageAlts: {
      water: "Acqua nella Centovalli",
      toilet: "Toilette a compost pratica in uso"
    }
  }
}

export default function KomposttoilettenNachhaltigeAlternativePage() {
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
          </div>

          <div className="prose prose-lg max-w-none">
            <h2>{t.waterTitle}</h2>

            <div className="flex flex-col md:flex-row gap-8 items-start mb-8">
              <div className="flex-1">
                <p>{t.waterText1}</p>
                <p>{t.waterText2}</p>
              </div>

              <div className="relative w-full md:w-96 rounded-lg overflow-hidden flex-shrink-0" style={{ height: "auto", minHeight: "400px" }}>
                <ZoomableImage src="/wasser-komposttoilette.jpg" alt={t.imageAlts.water} width={384} height={512} className="object-cover w-full h-full" containerClassName="w-full h-full" />
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-8 items-start mb-8">
              <div className="relative w-full md:w-96 rounded-lg overflow-hidden flex-shrink-0" style={{ height: "auto", minHeight: "400px" }}>
                <ZoomableImage src="/kompotoi.jpg" alt={t.imageAlts.toilet} width={384} height={512} className="object-cover w-full h-full" containerClassName="w-full h-full" />
              </div>
              <div className="flex-1">
                <h2>{t.ourTitle}</h2>
                <p>{t.ourText}</p>
              </div>
            </div>

            <h2>{t.benefitsTitle}</h2>

            <h3>{t.envTitle}</h3>
            <p>{t.envText}</p>

            <h3>{t.indepTitle}</h3>
            <p>{t.indepText}</p>

            <h3>{t.nutrientTitle}</h3>
            <p>{t.nutrientText}</p>

            <p className="mt-8">
              {t.moreInfo}
              <a href="https://www.kompotoi.ch" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                https://www.kompotoi.ch
              </a>
            </p>
            <p className="mt-4">
              {t.newInfoText}{" "}
              <a href="https://www.cooperative-equilibre.ch/wp/wp-content/uploads/2021/06/mep-dossier-sanitaires-v-8pp-ALL-200521.pdf" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                {t.newLinkText}
              </a>
            </p>
          </div>

          <div className="mt-12 pt-8 border-t">
            <Link href="/tatsachen#top" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors">
              <ArrowLeft className="w-4 h-4" />
              {t.allLink}
            </Link>
          </div>
        </article>
      </div>
    </div>
  )
}
