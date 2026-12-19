'use client'

import Image from "next/image"
import { useLanguage } from "@/contexts/LanguageContext"

const translations = {
  de: {
    title: "Über uns",
    subtitle: "Erfahre mehr über unsere Geschichte, unsere Vision und unseren Weg zur Permakultur im Centovalli",
    historyTitle: "Unsere Geschichte",
    historyP1: "2014 machten wir uns auf den Weg, unseren Traum von einem Leben im Einklang mit der Natur zu verwirklichen. Mit unserem alten, VW-Bus T2 fuhren wir durch die Welt auf der Suche nach dem «Sinn unseres Lebens». Klingt etwas kitschig ist aber so. Was klar war: wir gehen nicht in unsere alten, langweiligen Bürojobs zurück! Was genau wir tun wollen und wo war völlig offen. Auswanderern war auch immer wieder ein Thema in Thailand, Canada und Mexiko kamen diese Gedanken. Bis wir entschieden: Wir wollen einen grossen Garten ein kleines Haus und das am liebsten in der Nähe unserer Liebsten. Schell war klar, nur im Tessin oder Wallis gibt es für uns erschwingliche Objekte.",
    historyP2: "2018, zwei Wochen nach unserer Rückkehr in die Schweiz, kamen wir das erste Mal ins Centovalli und wussten sofort: Hier ist der Ort, an dem wir bleiben möchten. Die wilde Schönheit der Landschaft, die Abgeschiedenheit und gleichzeitig die Nähe zur lokalen Gemeinschaft – all das hat uns überzeugt.",
    historyP3: "Seitdem arbeiten wir daran, Terra Fortuna aufzubauen – einen Ort, der nicht nur für uns ein Zuhause ist, sondern auch ein Beispiel dafür, wie Menschen im Einklang mit der Natur leben können.",
    terraFortunaTitle: "Terra Fortuna – das Land des Glücks",
    terraFortunaP1: "Unser Projekt trägt den Namen Terra Fortuna, was aus dem Italienischen übersetzt „Land des Glücks\" bedeutet. Für uns ist es weit mehr als nur ein schöner Klang – es ist ein Ausdruck unserer Vision, unserer Haltung und unserer tiefen Verbindung zur Erde.",
    terraFortunaP2: "Terra steht für das Land, für den Boden, auf dem wir stehen, säen, ernten und leben. Sie ist die Grundlage allen Lebens – nährend, tragend, geduldig. In der Permakultur betrachten wir die Erde nicht als Besitz, sondern als lebendigen Organismus, mit dem wir in Beziehung treten.",
    terraFortunaP3: "Fortuna bedeutet das Glück, Schicksal, Zufall, das uns an diesen Ort geführt hat. Es steht für Fülle, für Vertrauen in das Leben, für den unerwarteten Segen, der entsteht, wenn wir im Einklang mit der Natur handeln. In einer Welt, die oft von Kontrolle und Ausbeutung geprägt ist, verstehen wir Fortuna auch als eine Einladung, loszulassen und das Leben mit all seinen Wandlungen anzunehmen.",
    terraFortunaP4: "Terra Fortuna ist für uns ein Ort des Wachsens – nicht nur für Pflanzen, sondern auch für Ideen, Träume und Gemeinschaft. Ein Ort, an dem sich Mensch und Natur auf Augenhöhe begegnen. Ein kleines Stück Erde, das zeigt, wie viel Hoffnung in einem Samen liegt.",
    visionTitle: "Unsere Vision",
    sustainabilityTitle: "Nachhaltigkeit",
    sustainabilityText: "Wir streben danach, möglichst einfach und bewusst zu Leben. Indem wir in und mit der Natur leben und wachsen und ihre Schönheit jeden Tag aufs Neue Bewundern.",
    communityTitle: "Gemeinschaft",
    communityText: "Uns mit den Menschen verbinden, die hier leben, lässt uns zu einem Teil des Tals werden.",
    educationTitle: "Bildung",
    educationText: "Gerne teilen wir unsere Erfahrungen über Permakultur und nachhaltiges Leben und möchten andere damit inspirieren.",
    imageAlts: {
      us: "Illustration von uns mit unserem grünen VW-Bus",
      kusi: "Kusi inmitten von grünen Pflanzen, mit Dreadlocks im Gras ausgebreitet",
      sandra: "Sandra umgeben von Farn und Wildkräutern, mit ausgebreiteten Dreadlocks"
    }
  },
  it: {
    title: "Chi siamo",
    subtitle: "Scopri di più sulla nostra storia, la nostra visione e il nostro percorso verso la permacultura nella Centovalli",
    historyTitle: "La nostra storia",
    historyP1: "Nel 2014 ci siamo messi in viaggio per realizzare il nostro sogno di una vita in armonia con la natura. Con il nostro vecchio VW-Bus T2 abbiamo viaggiato per il mondo alla ricerca del «senso della nostra vita». Suona un po' sdolcinato ma è così. Una cosa era chiara: non torneremo ai nostri vecchi e noiosi lavori d'ufficio! Cosa volevamo fare esattamente e dove era completamente aperto. Emigrare era sempre un tema in Thailandia, Canada e Messico sono venuti questi pensieri. Fino a quando abbiamo deciso: vogliamo un grande giardino, una piccola casa e preferibilmente vicino ai nostri cari. È diventato subito chiaro che solo in Ticino o Vallese ci sono oggetti accessibili per noi.",
    historyP2: "Nel 2018, due settimane dopo il nostro ritorno in Svizzera, siamo arrivati per la prima volta nella Centovalli e abbiamo saputo subito: questo è il posto dove vogliamo rimanere. La bellezza selvaggia del paesaggio, l'isolamento e allo stesso tempo la vicinanza alla comunità locale – tutto questo ci ha convinto.",
    historyP3: "Da allora lavoriamo per costruire Terra Fortuna – un luogo che non è solo una casa per noi, ma anche un esempio di come le persone possano vivere in armonia con la natura.",
    terraFortunaTitle: "Terra Fortuna – la terra della fortuna",
    terraFortunaP1: "Il nostro progetto porta il nome Terra Fortuna, che tradotto dall'italiano significa \"terra della fortuna\". Per noi è molto più di un bel suono – è un'espressione della nostra visione, del nostro atteggiamento e della nostra profonda connessione con la terra.",
    terraFortunaP2: "Terra sta per la terra, per il suolo su cui stiamo, seminiamo, raccogliamo e viviamo. È la base di tutta la vita – nutriente, portante, paziente. Nella permacultura non consideriamo la terra come proprietà, ma come organismo vivente con cui entriamo in relazione.",
    terraFortunaP3: "Fortuna significa la fortuna, il destino, il caso che ci ha portato in questo luogo. Sta per abbondanza, per fiducia nella vita, per la benedizione inaspettata che nasce quando agiamo in armonia con la natura. In un mondo spesso caratterizzato da controllo e sfruttamento, intendiamo Fortuna anche come un invito a lasciar andare e ad accettare la vita con tutti i suoi cambiamenti.",
    terraFortunaP4: "Terra Fortuna è per noi un luogo di crescita – non solo per le piante, ma anche per idee, sogni e comunità. Un luogo dove uomo e natura si incontrano ad occhi aperti. Un piccolo pezzo di terra che mostra quanta speranza c'è in un seme.",
    visionTitle: "La nostra visione",
    sustainabilityTitle: "Sostenibilità",
    sustainabilityText: "Aspiriamo a vivere nel modo più semplice e consapevole possibile. Vivendo e crescendo nella e con la natura e ammirando la sua bellezza ogni giorno di nuovo.",
    communityTitle: "Comunità",
    communityText: "Connetterci con le persone che vivono qui ci fa diventare parte della valle.",
    educationTitle: "Educazione",
    educationText: "Condividiamo volentieri le nostre esperienze sulla permacultura e la vita sostenibile e vogliamo ispirare gli altri.",
    imageAlts: {
      us: "Illustrazione di noi con il nostro VW-Bus verde",
      kusi: "Kusi in mezzo alle piante verdi, con i dreadlock distesi nell'erba",
      sandra: "Sandra circondata da felci ed erbe selvatiche, con i dreadlock distesi"
    }
  }
}

export default function AboutPage() {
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
            <p className="max-w-3xl mx-auto text-muted-foreground">
              {t.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-16">
            <div className="flex flex-col space-y-8">
              <div>
                <h2 className="text-4xl font-bold mb-6">{t.historyTitle}</h2>
                <p className="text-muted-foreground mb-4">{t.historyP1}</p>
                <p className="text-muted-foreground mb-4">{t.historyP2}</p>
                <p className="text-muted-foreground">{t.historyP3}</p>
              </div>

              <div>
                <h2 className="text-4xl font-bold mb-6">{t.terraFortunaTitle}</h2>
                <p className="text-muted-foreground mb-4">{t.terraFortunaP1}</p>
                <p className="text-muted-foreground mb-4">{t.terraFortunaP2}</p>
                <p className="text-muted-foreground mb-4">{t.terraFortunaP3}</p>
                <p className="text-muted-foreground">{t.terraFortunaP4}</p>
              </div>
            </div>

            <div className="relative h-full flex flex-col">
              <div className="sticky top-24 flex flex-col space-y-8">
                <div className="rounded-lg overflow-hidden shadow-lg">
                  <Image
                    src="/wir.jpg"
                    alt={t.imageAlts.us}
                    width={800}
                    height={600}
                    className="w-full h-auto"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="relative rounded-lg overflow-hidden shadow-lg">
                    <Image
                      src="/kusi.jpg"
                      alt={t.imageAlts.kusi}
                      width={800}
                      height={600}
                      className="w-full h-auto"
                    />
                  </div>
                  <div className="relative rounded-lg overflow-hidden shadow-lg">
                    <Image
                      src="/sandra.jpg"
                      alt={t.imageAlts.sandra}
                      width={800}
                      height={600}
                      className="w-full h-auto"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="section-alternate rounded-lg p-8 mb-16">
            <h2 className="text-4xl font-bold mb-6 text-center">{t.visionTitle}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-background p-6 rounded-lg shadow-sm">
                <h3 className="text-2xl font-bold mb-3">{t.sustainabilityTitle}</h3>
                <p className="text-muted-foreground">{t.sustainabilityText}</p>
              </div>
              <div className="bg-background p-6 rounded-lg shadow-sm">
                <h3 className="text-2xl font-bold mb-3">{t.communityTitle}</h3>
                <p className="text-muted-foreground">{t.communityText}</p>
              </div>
              <div className="bg-background p-6 rounded-lg shadow-sm">
                <h3 className="text-2xl font-bold mb-3">{t.educationTitle}</h3>
                <p className="text-muted-foreground">{t.educationText}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
