'use client'

import Image from "next/image"
import { LoadingImage } from "@/components/loading-image"
import { ZoomableImage } from "@/components/zoomable-image"
import { useLanguage } from "@/contexts/LanguageContext"

const translations = {
  de: {
    title: "Wirken im ursprünglichen Centovalli",
    paragraphs: [
      "Der Sehnsucht folgend, einen Ort zu erschaffen, an dem Menschen, Tiere und Pflanzen in Harmonie miteinander leben können, führte uns der Weg ins Centovalli – ein Tal, das uns mit seiner wilden, ursprünglichen Schönheit vom ersten Moment an in seinen Bann zog.",
      "An einem Ort zu leben, wo andere wegziehen – ein Ort, der langsam von der Natur zurückerobert wird, und an dem gerade deshalb so viel Ruhe, Weite und Raum für neue Ideen entsteht – ist für uns ein Geschenk und eine Quelle tiefer Inspiration.",
      "Einen Garten mitten im Wald, an steilen Hängen, anzulegen, ist alles andere als einfach – und bringt so manche Herausforderung mit sich: Wildtiere, die sich genüsslich an zarten Salatköpfen und jungen Obstbäumchen bedienen, Böden, die schnell austrocknen, weil das Wasser den Hang hinabfliesst und Brombeeren, die dichte, beinahe undurchdringliche Dickichte bilden. Ausserdem muss der Wald selbst in Schach gehalten werden, damit er nicht die Wiesen zurückerobert.",
      "Auch das Leben in den einfachen Steinhäusern ist nicht nur romantisch: Ameisen, die immer wieder versuchen, ihre Kolonien ins Trockene zu verlagern, Siebenschläfer, die uns nachts den Schlaf rauben und gelegentliche Begegnungen mit Schlangen, die einem ganz schön erschreken können.",
      "Und doch – wir lieben dieses ursprüngliche Leben. Es ist wild, ehrlich, manchmal anstrengend, aber erfüllt uns mit einer tiefen Verbundenheit zur Natur."
    ],
    logoAlt: "Terra Fortuna Logo",
    imageAlts: {
      panorama: "Panoramablick über das Centovalli mit grünen Bergen und blauem Himmel",
      nebel: "Nebelverhangene Berge im Centovalli",
      wasserfall: "Wasserfall mit Alpenrosen im Centovalli",
      fern: "Junger Farn in Herzform"
    }
  },
  it: {
    title: "Operare nell'autentica Centovalli",
    paragraphs: [
      "Seguendo il desiderio di creare un luogo dove persone, animali e piante possano vivere in armonia, il nostro cammino ci ha portato nella Centovalli – una valle che ci ha affascinato fin dal primo momento con la sua bellezza selvaggia e autentica.",
      "Vivere in un luogo da cui altri se ne vanno – un luogo che viene lentamente riconquistato dalla natura e dove proprio per questo nasce così tanta tranquillità, spazio e libertà per nuove idee – è per noi un dono e una fonte di profonda ispirazione.",
      "Creare un giardino nel mezzo del bosco, su pendii ripidi, è tutt'altro che semplice e porta con sé molte sfide: animali selvatici che si nutrono volentieri di tenere insalate e giovani alberi da frutto, terreni che si asciugano rapidamente perché l'acqua scorre giù per il pendio, e rovi che formano fitti intrecci quasi impenetrabili. Inoltre, il bosco stesso deve essere tenuto sotto controllo affinché non riconquisti i prati.",
      "Anche la vita nelle semplici case di pietra non è solo romantica: formiche che cercano continuamente di spostare le loro colonie all'asciutto, ghiri che ci tolgono il sonno di notte e occasionali incontri con serpenti che possono spaventare parecchio.",
      "Eppure – amiamo questa vita autentica. È selvaggia, onesta, a volte faticosa, ma ci riempie di una profonda connessione con la natura."
    ],
    logoAlt: "Logo Terra Fortuna",
    imageAlts: {
      panorama: "Vista panoramica sulla Centovalli con montagne verdi e cielo azzurro",
      nebel: "Montagne avvolte nella nebbia nella Centovalli",
      wasserfall: "Cascata con rododendri alpini nella Centovalli",
      fern: "Giovane felce a forma di cuore"
    }
  }
}

export function AboutSection() {
  const { language } = useLanguage()
  const t = translations[language]

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          {/* Logo anstelle der Überschrift, dreht sich beim Hover einmal (langsam) */}
          <div className="mb-6">
            <div className="transition-transform duration-[1600ms] ease-in-out hover:rotate-360 inline-block h-[300px] w-[300px] relative">
              <LoadingImage src="/images/logo.png" alt={t.logoAlt} fill className="mx-auto object-contain" />
            </div>
          </div>
          <div className="w-24 h-1 bg-primary mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div className="order-2 lg:order-1 h-full flex flex-col">
            <h3 className="text-4xl font-bold mb-4">{t.title}</h3>
            <div className="space-y-6 flex-grow">
              {t.paragraphs.map((paragraph, index) => (
                <p key={index} className="text-muted-foreground">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="order-1 lg:order-2 h-full flex flex-col">
            <div className="flex flex-col h-full space-y-4">
              <div className="relative flex-grow rounded-lg overflow-hidden shadow-lg" style={{ minHeight: "350px" }}>
                <ZoomableImage
                  src="/aussichthaus2.jpg"
                  alt={t.imageAlts.panorama}
                  fill
                  className="object-cover"
                  containerClassName="w-full h-full"
                />
              </div>
              <div className="grid grid-cols-3 gap-4 h-[150px]">
                <div className="relative h-full rounded-lg overflow-hidden shadow-md">
                  <ZoomableImage
                    src="/centovalli-nebel.jpeg"
                    alt={t.imageAlts.nebel}
                    fill
                    className="object-cover"
                    containerClassName="w-full h-full"
                  />
                </div>
                <div className="relative h-full rounded-lg overflow-hidden shadow-md">
                  <ZoomableImage
                    src="/centovalli-wasserfall.jpeg"
                    alt={t.imageAlts.wasserfall}
                    fill
                    className="object-cover"
                    containerClassName="w-full h-full"
                  />
                </div>
                <div className="relative h-full rounded-lg overflow-hidden shadow-md">
                  <ZoomableImage src="/fern-heart.png" alt={t.imageAlts.fern} fill className="object-cover" containerClassName="w-full h-full" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
