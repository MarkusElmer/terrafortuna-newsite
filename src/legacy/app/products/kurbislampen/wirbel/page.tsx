import Image from "next/image"
import Link from "next/link"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, ShoppingCart, Star, Truck, Clock, Leaf } from 'lucide-react'

export const metadata = {
  title: "Wirbel Kürbislampe | Terra Fortuna",
  description: "Handgefertigte Kürbislampe mit dynamischem Spiralmuster, das faszinierende Lichtspiele erzeugt.",
}

export default function WirbelLampPage() {
  return (
    <main className="min-h-screen">
      <div className="pt-20"></div> {/* Abstand für den fixen Header */}
      {/* Breadcrumb Navigation */}
      <div className="bg-muted py-3">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center text-sm">
            <Link href="/" className="text-muted-foreground hover:text-primary">
              Startseite
            </Link>
            <span className="mx-2">/</span>
            <Link href="/products" className="text-muted-foreground hover:text-primary">
              Produkte
            </Link>
            <span className="mx-2">/</span>
            <Link href="/products/kurbislampen" className="text-muted-foreground hover:text-primary">
              Kürbislampen
            </Link>
            <span className="mx-2">/</span>
            <span className="text-foreground">Wirbel</span>
          </div>
        </div>
      </div>
      {/* Produktdetails */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Produktbilder */}
            <div className="space-y-6">
              <div className="relative aspect-square rounded-lg overflow-hidden shadow-lg">
                <Image
                  src="/kurbis-spirale-off-1.jpeg"
                  alt="Wirbel Kürbislampe mit dynamischem Spiralmuster"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="relative aspect-square rounded-lg overflow-hidden shadow-md cursor-pointer">
                  <Image
                    src="/kurbis-spirale-off-2.jpeg"
                    alt="Wirbel Kürbislampe von der Seite"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-square rounded-lg overflow-hidden shadow-md cursor-pointer">
                  <Image
                    src="/kurbis-spirale-on-1.jpeg"
                    alt="Eingeschaltete Wirbel Kürbislampe"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-square rounded-lg overflow-hidden shadow-md cursor-pointer">
                  <Image
                    src="/kurbis-spirale-on-2.jpeg"
                    alt="Lichtmuster der Wirbel Kürbislampe"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Produktinformationen */}
            <div className="space-y-6">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold mb-2">Wirbel Kürbislampe</h1>
                <div className="flex items-center mb-4">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                    ))}
                  </div>
                  <span className="ml-2 text-sm text-muted-foreground">(8 Bewertungen)</span>
                </div>
                <p className="text-3xl font-bold text-primary mb-4">105 CHF</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  <Badge variant="outline" className="bg-primary/10 px-3 py-1">
                    Handgefertigt
                  </Badge>
                  <Badge variant="outline" className="bg-primary/10 px-3 py-1">
                    Limitierte Edition
                  </Badge>
                  <Badge variant="outline" className="bg-primary/10 px-3 py-1">
                    Nachhaltig
                  </Badge>
                </div>
              </div>

              <div className="prose max-w-none">
                <p>
                  Unsere handgefertigten Kürbislampen sind kleine Kunstwerke, die Ihr Zuhause in ein Meer aus
                  zauberhaften Lichtmustern tauchen. Jede einzelne Lampe ist ein Unikat – mit viel Liebe zum Detail
                  gestaltet und mit Hingabe gefertigt.
                </p>
                <p>
                  Die Kürbisse wachsen in unserem biologisch bewirtschafteten Garten. Nach der Ernte werden sie
                  getrocknet, bevor wir filigrane Muster in ihre Schalen bohren. Veredelt werden die Kalebassen mit
                  einer Mischung aus Leinöl und Farbpigmenten, die ihnen ihre warme, lebendige Ausstrahlung verleihen.
                  Sobald die Lampe leuchtet, werfen die Ornamente faszinierende Lichtspiele an Wände und Decken.
                </p>
              </div>

              <div className="space-y-4 border-t border-b py-6">
                <div className="flex items-center">
                  <Truck className="h-5 w-5 text-primary mr-3" />
                  <span>Versand innerhalb von 1-3 Werktagen</span>
                </div>
                <div className="flex items-center">
                  <Clock className="h-5 w-5 text-primary mr-3" />
                  <span>Herstellungszeit: ca. 1 Woche</span>
                </div>
                <div className="flex items-center">
                  <Leaf className="h-5 w-5 text-primary mr-3" />
                  <span>100% biologisch und nachhaltig</span>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-bold">Besonderheiten dieses Modells:</h3>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                  <li>Birnenförmiger Flaschenkürbis mit natürlicher Textur</li>
                  <li>Komplexes Spiralmuster mit über 1000 einzelnen Bohrlöchern</li>
                  <li>Besonders harmonisches Lichtspiel durch die geschwungenen Linien</li>
                  <li>Holzsockel aus regionalem Kastanienholz</li>
                  <li>Warmweißes LED-Licht für eine gemütliche Atmosphäre</li>
                </ul>
              </div>

              <div className="pt-6 space-y-4">
                <Button size="lg" className="w-full flex items-center justify-center gap-2">
                  <ShoppingCart className="h-5 w-5" />
                  In den Warenkorb
                </Button>
                <div className="text-center text-sm text-muted-foreground">
                  Nur noch 3 Exemplare verfügbar! Jede Lampe ist ein Unikat.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Lichteffekte */}
      <section className="py-12 bg-muted">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-8 text-center">Faszinierende Lichteffekte</h2>
          <p className="text-center text-muted-foreground max-w-3xl mx-auto mb-12">
            Die "Wirbel" Kürbislampe erzeugt durch ihre kunstvoll angeordneten Bohrlöcher ein magisches Lichtspiel an
            Wänden und Decken. Die Spiralmuster und floralen Elemente werden durch das Licht auf die Umgebung projiziert
            und schaffen eine einzigartige Atmosphäre.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-background rounded-lg overflow-hidden shadow-md">
              <div className="relative aspect-video">
                <Image
                  src="/kurbis-spirale-on-1.jpeg"
                  alt="Eingeschaltete Wirbel Kürbislampe"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-4">
                <h3 className="text-2xl font-bold mb-2">Nahansicht der Lampe</h3>
                <p className="text-muted-foreground">
                  Die Bohrlöcher folgen einem präzisen Muster, das von traditionellen Tessiner Motiven inspiriert ist.
                  Jedes Loch wird einzeln von Hand gebohrt.
                </p>
              </div>
            </div>

            <div className="bg-background rounded-lg overflow-hidden shadow-md">
              <div className="relative aspect-video">
                <Image
                  src="/kurbis-spirale-on-2.jpeg"
                  alt="Lichtmuster der Wirbel Kürbislampe"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-4">
                <h3 className="text-2xl font-bold mb-2">Projiziertes Lichtmuster</h3>
                <p className="text-muted-foreground">
                  Das Licht erzeugt ein faszinierendes Muster aus Punkten und Linien, das an einen Sternenhimmel
                  erinnert. Die Intensität des Lichts kann durch die Wahl der Leuchtmittelstärke angepasst werden.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <Button variant="outline" size="lg">
              Zurück zur Übersicht
            </Button>
          </div>
        </div>
      </section>
      {/* Zurück zu Produkten Button */}
      <div className="bg-background py-6">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/products/kurbislampen"
            className="inline-flex items-center text-primary hover:text-primary/80 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Zurück zu allen Kürbislampen
          </Link>
        </div>
      </div>
      <Footer />
    </main>
  )
}
