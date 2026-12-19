'use client'

import { ZoomableImage } from "@/components/zoomable-image"
import { useLanguage } from "@/contexts/LanguageContext"

const translations = {
  de: {
    title: "Förderung der Biodiversität",
    description: "Die Einheimische Flora und Fauna zu fördern, liegt uns sehr am Herzen. Stundenlang beobachten wir Insekten, Eidechsen, Vögel und co. Wir pflanzen Einheimische Blumen und Sträucher und schaffen Strukturen aus Holz, Stein, Laub und Heu.",
    images: {
      main: [
        {
          src: "/dost-schmetterlinge.jpeg",
          alt: "Schmetterlinge auf blühendem Dost - ein Beispiel für die Förderung einheimischer Flora und Fauna",
        },
        {
          src: "/natternkopf-schmetterling.jpeg",
          alt: "Rotwidderchen auf blühendem Natternkopf - einheimische Wildblumen locken seltene Falter an",
        },
        {
          src: "/haus1.jpg",
          alt: "Fingerhut",
        },
      ],
      additional: [
        {
          src: "/IMG_6883.JPG",
          alt: "Smaragdeidechsen sonnen sich auf dem Mulch unseres Gartens",
        },
        {
          src: "/natti.JPG",
          alt: "Äskulapnatter kriecht aus unserem Keller",
        },
      ]
    }
  },
  it: {
    title: "Promozione della biodiversità",
    description: "Promuovere la flora e la fauna autoctone ci sta molto a cuore. Osserviamo per ore insetti, lucertole, uccelli e altro. Piantiamo fiori e arbusti autoctoni e creiamo strutture con legno, pietra, foglie e fieno.",
    images: {
      main: [
        {
          src: "/dost-schmetterlinge.jpeg",
          alt: "Farfalle su origano in fiore - un esempio di promozione della flora e fauna autoctone",
        },
        {
          src: "/natternkopf-schmetterling.jpeg",
          alt: "Zygaena su viperina in fiore - i fiori selvatici autoctoni attirano farfalle rare",
        },
        {
          src: "/haus1.jpg",
          alt: "Digitale",
        },
      ],
      additional: [
        {
          src: "/IMG_6883.JPG",
          alt: "Lucertole verdi si scaldano al sole sul pacciame del nostro giardino",
        },
        {
          src: "/natti.JPG",
          alt: "Saettone comune esce dalla nostra cantina",
        },
      ]
    }
  }
}

export function GallerySection() {
  const { language } = useLanguage()
  const t = translations[language]

  return (
    <section id="gallery" className="py-20 section-alternate">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-4">{t.title}</h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
          <p className="max-w-3xl mx-auto text-muted-foreground">
            {t.description}
          </p>
        </div>

        {/* Hauptbilder mit voller Höhe */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          {t.images.main.map((image, index) => (
            <div
              key={index}
              className="relative h-[500px] rounded-lg overflow-hidden shadow-md transition-transform duration-300 hover:scale-[1.02] hover:shadow-lg"
            >
              <ZoomableImage
                src={image.src || "/placeholder.svg"}
                alt={image.alt}
                fill
                className="object-cover"
                containerClassName="w-full h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent flex items-end pointer-events-none">
                <p className="text-white font-medium p-4" style={{ color: 'white' }}>{image.alt}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Zusätzliche Bilder mit reduzierter Höhe */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {t.images.additional.map((image, index) => (
            <div
              key={index}
              className="relative h-[300px] rounded-lg overflow-hidden shadow-md transition-transform duration-300 hover:scale-[1.02] hover:shadow-lg"
            >
              <ZoomableImage
                src={image.src || "/placeholder.svg"}
                alt={image.alt}
                fill
                className="object-cover"
                containerClassName="w-full h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent flex items-end pointer-events-none">
                <p className="text-white font-medium p-4" style={{ color: 'white' }}>{image.alt}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
