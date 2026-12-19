'use client'

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useLanguage } from "@/contexts/LanguageContext"

const productsTranslations = {
  de: {
    products: [
      {
        id: 1,
        name: "Kürbislampen",
        description: "Handgefertigte Lampen aus Kürbissen mit kunstvollen Mustern, die magische Lichteffekte erzeugen.",
        price: "105 CHF",
        image: "/pumpkin-lamp.png",
        tags: ["Handgefertigt", "Dekorativ"],
        category: "other",
        slug: "kurbislampen",
      },
      {
        id: 2,
        name: "Naturseife",
        description: "Handgemachte Seifen aus natürlichen Ölen und Kräutern, sanft zur Haut und umweltfreundlich.",
        price: "",
        image: "/natural-soap.jpeg",
        tags: ["Handgemacht", "Natürlich"],
        category: "cosmetics",
        slug: "naturseife",
      },
      {
        id: 6,
        name: "Kastanien",
        description: "Vom Brot der Armen zur Delikatesse",
        price: "",
        image: "/kastanien-korb.jpg",
        tags: ["Glutenfrei", "Traditionell"],
        category: "other",
        slug: "kastanienmehl",
      },
      {
        id: 3,
        name: "Haltbar machen",
        description: "Gemüse durch Fermentieren oder Einkochen haltbar machen",
        price: "",
        image: "/haltbar-machen.jpg",
        tags: ["Saisonal", "Bio"],
        category: "vegetables",
        slug: "bio-gemusekorb",
      },
      {
        id: 4,
        name: "Kräutermischung",
        description: "Handgepflückte Kräuter aus unserem Permakultur-Garten, perfekt für Tees und Küche.",
        price: "",
        image: "/krautergarten.jpg",
        tags: ["Heilkräuter", "Kulinarisch"],
        category: "herbs",
        slug: "krautermischung",
      },
      {
        id: 5,
        name: "Selbstgemachte Marmelade",
        description: "Aus Früchten unseres Obstgartens, mit traditionellen Rezepten zubereitet.",
        price: "",
        image: "/feigenmarmelade.jpg",
        tags: ["Fruchtig", "Hausgemacht"],
        category: "preserves",
        slug: "selbstgemachte-marmelade",
      },
      {
        id: 7,
        name: "Permakultur-Saatgut",
        description: "Wir lassen unser Gemüse oft blühen und gewinnen so Saatgut fürs nächste Jahr",
        price: "",
        image: "/saatgut-trocknen.jpg",
        tags: ["Samenfest", "Vielfalt"],
        category: "other",
        slug: "permakultur-saatgut",
      },
      {
        id: 8,
        name: "Hydrolate",
        description: "Pflanzenwasser aus der Destillation von Heilkräutern, vielseitig einsetzbar.",
        price: "",
        image: "/hydrolate.jpg",
        tags: ["Heilkräuter", "Naturkosmetik"],
        category: "cosmetics",
        slug: "hydrolate",
      },
      {
        id: 9,
        name: "Heilkräuter-Tee",
        description: "Beruhigende Mischung aus Melisse, Lavendel und anderen Kräutern vom Hof.",
        price: "",
        image: "/heilkrauter-trocknen.jpg",
        tags: ["Beruhigend", "Heilend"],
        category: "herbs",
        slug: "heilkrauter-tee",
      },
    ],
    detailsButton: "Details ansehen"
  },
  it: {
    products: [
      {
        id: 1,
        name: "Lampade di zucca",
        description: "Lampade artigianali realizzate con zucche con motivi artistici che creano effetti di luce magici.",
        price: "105 CHF",
        image: "/pumpkin-lamp.png",
        tags: ["Artigianale", "Decorativo"],
        category: "other",
        slug: "kurbislampen",
      },
      {
        id: 2,
        name: "Sapone naturale",
        description: "Saponi fatti a mano con oli naturali ed erbe, delicati sulla pelle ed ecologici.",
        price: "",
        image: "/natural-soap.jpeg",
        tags: ["Fatto a mano", "Naturale"],
        category: "cosmetics",
        slug: "naturseife",
      },
      {
        id: 6,
        name: "Castagne",
        description: "Dal pane dei poveri alla prelibatezza",
        price: "",
        image: "/kastanien-korb.jpg",
        tags: ["Senza glutine", "Tradizionale"],
        category: "other",
        slug: "kastanienmehl",
      },
      {
        id: 3,
        name: "Conservare",
        description: "Conservare le verdure attraverso la fermentazione o la conservazione",
        price: "",
        image: "/haltbar-machen.jpg",
        tags: ["Stagionale", "Bio"],
        category: "vegetables",
        slug: "bio-gemusekorb",
      },
      {
        id: 4,
        name: "Miscela di erbe",
        description: "Erbe raccolte a mano dal nostro giardino di permacultura, perfette per tisane e cucina.",
        price: "",
        image: "/krautergarten.jpg",
        tags: ["Erbe medicinali", "Culinario"],
        category: "herbs",
        slug: "krautermischung",
      },
      {
        id: 5,
        name: "Marmellata fatta in casa",
        description: "Dalla frutta del nostro frutteto, preparata con ricette tradizionali.",
        price: "",
        image: "/feigenmarmelade.jpg",
        tags: ["Fruttato", "Fatto in casa"],
        category: "preserves",
        slug: "selbstgemachte-marmelade",
      },
      {
        id: 7,
        name: "Semi di permacultura",
        description: "Lasciamo spesso fiorire le nostre verdure e così otteniamo semi per l'anno successivo",
        price: "",
        image: "/saatgut-trocknen.jpg",
        tags: ["Riproducibili", "Varietà"],
        category: "other",
        slug: "permakultur-saatgut",
      },
      {
        id: 8,
        name: "Idrolati",
        description: "Acqua vegetale dalla distillazione di erbe medicinali, versatile nell'uso.",
        price: "",
        image: "/hydrolate.jpg",
        tags: ["Erbe medicinali", "Cosmetica naturale"],
        category: "cosmetics",
        slug: "hydrolate",
      },
      {
        id: 9,
        name: "Tisana di erbe medicinali",
        description: "Miscela calmante di melissa, lavanda e altre erbe della fattoria.",
        price: "",
        image: "/heilkrauter-trocknen.jpg",
        tags: ["Calmante", "Curativo"],
        category: "herbs",
        slug: "heilkrauter-tee",
      },
    ],
    detailsButton: "Vedi dettagli"
  }
}

export function ProductsContent() {
  const { language } = useLanguage()
  const t = productsTranslations[language]

  return (
    <section className="py-12 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 justify-items-center">
          {t.products.map((product) => (
            <ProductCard key={product.id} product={product} detailsButton={t.detailsButton} />
          ))}
        </div>
      </div>
    </section>
  )
}

// Kreisrunde Produktkarten-Komponente mit größeren Kreisen und Überschriften
function ProductCard({ product, detailsButton }) {
  return (
    <div className="flex flex-col items-center text-center max-w-[320px]">
      {/* Größerer kreisrunder Bildcontainer mit Link */}
      <Link
        href={`/products/${product.slug}`}
        className="block w-72 h-72 relative rounded-full overflow-hidden shadow-lg mb-5 border-4 border-primary/20 hover:border-primary transition-all duration-300 group"
      >
        <Image src={product.image || "/placeholder.svg"} alt={product.name} fill className="object-cover" />

        {/* Overlay mit Preis beim Hover */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center">
          {product.price && <span className="text-white text-4xl font-bold mb-3">{product.price}</span>}
          <Button className="bg-white text-primary hover:bg-white/90 px-6 py-2 text-lg">{detailsButton}</Button>
        </div>
      </Link>

      {/* Größere Produktüberschrift mit Link */}
      <Link href={`/products/${product.slug}`} className="hover:text-primary transition-colors">
        <h3 className="text-2xl md:text-3xl font-bold mb-2">{product.name}</h3>
      </Link>

      <div className="flex flex-wrap gap-1 justify-center mb-3">
        {product.tags.map((tag) => (
          <Badge key={tag} variant="outline" className="bg-primary/10 text-sm">
            {tag}
          </Badge>
        ))}
      </div>

      <p className="text-base text-muted-foreground">{product.description}</p>
    </div>
  )
}
