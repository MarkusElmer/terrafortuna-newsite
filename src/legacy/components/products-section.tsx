'use client'

import Image from "next/image"
import { LoadingImage } from "@/components/loading-image"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useLanguage } from "@/contexts/LanguageContext"

const productsTranslations = {
  de: {
    title: "Unsere Produkte",
    description: "Entdecken Sie unsere saisonalen Produkte, die mit Liebe und im Einklang mit der Natur angebaut werden. Alle Produkte stammen direkt von unserem Permakultur-Hof im Centovalli.",
    products: [
      {
        id: 1,
        name: "Bio-Gemüsekorb",
        description: "Saisonales Gemüse direkt vom Hof, wöchentlich frisch geerntet.",
        price: "25 CHF",
        image: "/garden-harvest.png",
        tags: ["Saisonal", "Bio"],
      },
      {
        id: 2,
        name: "Kräutermischung",
        description: "Handgepflückte Kräuter aus unserem Permakultur-Garten, perfekt für Tees und Küche.",
        price: "8 CHF",
        image: "/culinary-herb-garden.png",
        tags: ["Heilkräuter", "Kulinarisch"],
      },
      {
        id: 3,
        name: "Honig aus dem Centovalli",
        description: "Reiner, unbehandelter Honig von unseren Bienenstöcken, die inmitten der Wildblumen stehen.",
        price: "15 CHF",
        image: "/golden-honeycomb.png",
        tags: ["Süß", "Roh"],
      },
      {
        id: 4,
        name: "Selbstgemachte Marmelade",
        description: "Aus Früchten unseres Obstgartens, mit traditionellen Rezepten zubereitet.",
        price: "7 CHF",
        image: "/assorted-fruit-jams.png",
        tags: ["Fruchtig", "Hausgemacht"],
      },
      {
        id: 5,
        name: "Kastanienmehl",
        description: "Traditionelles Tessiner Produkt aus lokalen Kastanien, glutenfrei und nährstoffreich.",
        price: "12 CHF",
        image: "/rustic-chestnut-flour.png",
        tags: ["Glutenfrei", "Traditionell"],
      },
      {
        id: 6,
        name: "Permakultur-Saatgut",
        description: "Samenfestes Saatgut aus unserem Garten, ideal für Ihren eigenen Permakultur-Garten.",
        price: "4 CHF",
        image: "/placeholder.svg?height=200&width=300&query=seeds",
        tags: ["Samenfest", "Vielfalt"],
      },
    ],
    addToCart: "Zum Warenkorb hinzufügen",
    footerText: "Alle Produkte können direkt auf unserem Hof gekauft oder auf dem Wochenmarkt in Locarno erworben werden. Für Großbestellungen kontaktieren Sie uns bitte direkt.",
    contactButton: "Kontaktieren Sie uns für Bestellungen"
  },
  it: {
    title: "I nostri prodotti",
    description: "Scopri i nostri prodotti stagionali, coltivati con amore e in armonia con la natura. Tutti i prodotti provengono direttamente dalla nostra fattoria di permacultura nella Centovalli.",
    products: [
      {
        id: 1,
        name: "Cesto di verdure biologiche",
        description: "Verdure stagionali direttamente dalla fattoria, raccolte fresche settimanalmente.",
        price: "25 CHF",
        image: "/garden-harvest.png",
        tags: ["Stagionale", "Bio"],
      },
      {
        id: 2,
        name: "Miscela di erbe",
        description: "Erbe raccolte a mano dal nostro giardino di permacultura, perfette per tisane e cucina.",
        price: "8 CHF",
        image: "/culinary-herb-garden.png",
        tags: ["Erbe medicinali", "Culinario"],
      },
      {
        id: 3,
        name: "Miele della Centovalli",
        description: "Miele puro e non trattato dalle nostre arnie, situate in mezzo ai fiori selvatici.",
        price: "15 CHF",
        image: "/golden-honeycomb.png",
        tags: ["Dolce", "Crudo"],
      },
      {
        id: 4,
        name: "Marmellata fatta in casa",
        description: "Dalla frutta del nostro frutteto, preparata con ricette tradizionali.",
        price: "7 CHF",
        image: "/assorted-fruit-jams.png",
        tags: ["Fruttato", "Fatto in casa"],
      },
      {
        id: 5,
        name: "Farina di castagne",
        description: "Prodotto tradizionale ticinese da castagne locali, senza glutine e nutriente.",
        price: "12 CHF",
        image: "/rustic-chestnut-flour.png",
        tags: ["Senza glutine", "Tradizionale"],
      },
      {
        id: 6,
        name: "Semi di permacultura",
        description: "Semi riproducibili dal nostro giardino, ideali per il vostro giardino di permacultura.",
        price: "4 CHF",
        image: "/placeholder.svg?height=200&width=300&query=seeds",
        tags: ["Riproducibili", "Varietà"],
      },
    ],
    addToCart: "Aggiungi al carrello",
    footerText: "Tutti i prodotti possono essere acquistati direttamente presso la nostra fattoria o al mercato settimanale di Locarno. Per ordini all'ingrosso, contattateci direttamente.",
    contactButton: "Contattateci per gli ordini"
  }
}

export function ProductsSection() {
  const { language } = useLanguage()
  const t = productsTranslations[language]

  return (
    <section id="products" className="py-20 section-alternate">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-4">{t.title}</h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
          <p className="max-w-3xl mx-auto text-muted-foreground">
            {t.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {t.products.map((product) => (
            <Card key={product.id} className="overflow-hidden border-none shadow-md">
              <div className="relative h-48 w-full">
                <LoadingImage src={product.image || "/placeholder.svg"} alt={product.name} fill className="object-cover" />
              </div>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <CardTitle className="text-2xl font-bold">{product.name}</CardTitle>
                  <span className="font-bold text-primary">{product.price}</span>
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                  {product.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="bg-primary/10">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <CardDescription className="mt-2">{product.description}</CardDescription>
              </CardHeader>
              <CardFooter>
                <Button className="w-full">{t.addToCart}</Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="mb-6 text-muted-foreground">
            {t.footerText}
          </p>
          <Button size="lg" variant="outline">
            {t.contactButton}
          </Button>
        </div>
      </div>
    </section>
  )
}
