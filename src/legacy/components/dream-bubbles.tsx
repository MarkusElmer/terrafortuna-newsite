"use client"

import { LoadingImage } from "@/components/loading-image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useLanguage } from "@/contexts/LanguageContext"

const dreamsTranslations = {
  de: {
    dreams: [
      {
        id: 5,
        title: "Gemüse im Überfluss",
        description: "Selbstversorgung mit eigenem Gemüse durch optimierte Anbaumethoden.",
        image: "/ernte.jpg",
        tags: ["Selbstversorgung", "Bio"],
        slug: "gemuese-im-ueberfluss",
        status: "Laufend",
      },
      {
        id: 6,
        title: "Janis restaurieren",
        description: "unser VW-Bus T2, Jahrgang 1978, braucht eine Rostsanierung",
        image: "/janis.jpg",
        tags: ["Restaurierung", "Nachhaltigkeit"],
        slug: "janis-restaurieren",
        status: "Geplant",
      },
      {
        id: 7,
        title: "Hobbitsauna",
        description: "Eine in den Hang gebaute Sauna im Hobbit-Stil mit natürlichen Materialien.",
        image: "/sauna-planung.jpg",
        tags: ["Wellness", "Erdbau"],
        slug: "hobbitsauna",
        status: "Geplant",
      },
      {
        id: 8,
        title: "Ausbau Rustico",
        description: "Aus dem ehemaligen Stall könnte ein autarkes Tinyhouse werden",
        image: "/gaestehaus-real.jpg",
        tags: ["Gastfreundschaft", "Workshops"],
        slug: "ausbau-rustico",
        status: "Vision",
      },
    ],
    supportButton: "Unterstützen Sie unsere Träume",
    detailsButton: "Details ansehen",
    statusLabels: {
      "Umgesetzt": "Umgesetzt",
      "In Arbeit": "In Arbeit",
      "Laufend": "Laufend",
      "In Planung": "In Planung",
      "Geplant": "Geplant",
      "Vision": "Vision"
    }
  },
  it: {
    dreams: [
      {
        id: 5,
        title: "Verdure in abbondanza",
        description: "Autosufficienza con ortaggi propri attraverso metodi di coltivazione ottimizzati.",
        image: "/ernte.jpg",
        tags: ["Autosufficienza", "Bio"],
        slug: "gemuese-im-ueberfluss",
        status: "In corso",
      },
      {
        id: 6,
        title: "Restaurare Janis",
        description: "il nostro VW-Bus T2, anno 1978, ha bisogno di un risanamento dalla ruggine",
        image: "/janis.jpg",
        tags: ["Restauro", "Sostenibilità"],
        slug: "janis-restaurieren",
        status: "Pianificato",
      },
      {
        id: 7,
        title: "Sauna Hobbit",
        description: "Una sauna costruita nel pendio in stile Hobbit con materiali naturali.",
        image: "/sauna-planung.jpg",
        tags: ["Benessere", "Costruzione in terra"],
        slug: "hobbitsauna",
        status: "Pianificato",
      },
      {
        id: 8,
        title: "Ampliamento Rustico",
        description: "Dall'ex stalla potrebbe diventare una tiny house autosufficiente",
        image: "/gaestehaus-real.jpg",
        tags: ["Ospitalità", "Workshop"],
        slug: "ausbau-rustico",
        status: "Visione",
      },
    ],
    supportButton: "Sostieni i nostri sogni",
    detailsButton: "Vedi dettagli",
    statusLabels: {
      "Umgesetzt": "Realizzato",
      "In Arbeit": "In lavorazione",
      "Laufend": "In corso",
      "In Planung": "In pianificazione",
      "Geplant": "Pianificato",
      "Vision": "Visione"
    }
  }
}

export function DreamBubbles() {
  const { language } = useLanguage()
  const t = dreamsTranslations[language]

  return (
    <section className="py-12 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 justify-items-center">
          {t.dreams.map((dream) => (
            <DreamCard key={dream.id} dream={dream} detailsButton={t.detailsButton} statusLabels={t.statusLabels} />
          ))}
        </div>

        <div className="mt-16 text-center">
          <Button size="lg">
            {t.supportButton}
          </Button>
        </div>
      </div>
    </section>
  )
}

interface Dream {
  id: number
  title: string
  description: string
  image: string
  tags: string[]
  slug: string
  status: string
}

interface DreamCardProps {
  dream: Dream
  detailsButton: string
  statusLabels: Record<string, string>
}

function DreamCard({ dream, detailsButton, statusLabels }: DreamCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "Umgesetzt":
      case "Realizzato":
        return "bg-green-100 text-green-800"
      case "In Arbeit":
      case "In lavorazione":
        return "bg-blue-100 text-blue-800"
      case "Laufend":
      case "In corso":
        return "bg-orange-100 text-orange-800"
      case "In Planung":
      case "In pianificazione":
        return "bg-yellow-100 text-yellow-800"
      case "Geplant":
      case "Pianificato":
        return "bg-purple-100 text-purple-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="flex flex-col items-center text-center max-w-[320px]">
      {/* Kreisrunder Bildcontainer mit Link */}
      <Link
        href={`/dreams/${dream.slug}`}
        className="block w-72 h-72 relative rounded-full overflow-hidden shadow-lg mb-5 border-4 border-primary/20 hover:border-primary transition-all duration-300 group hover:-translate-y-2 hover:scale-105"
      >
        <LoadingImage src={dream.image || "/placeholder.svg"} alt={dream.title} fill className="object-cover" />

        {/* Overlay mit Status beim Hover */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center">
          <span className="text-white text-2xl font-bold mb-3">{dream.status}</span>
          <Button className="bg-white text-primary hover:bg-white/90 px-6 py-2 text-lg">{detailsButton}</Button>
        </div>
      </Link>

      {/* Traumüberschrift mit Link */}
      <Link href={`/dreams/${dream.slug}`} className="hover:text-primary transition-colors">
        <h3 className="text-2xl md:text-3xl font-bold mb-2">{dream.title}</h3>
      </Link>

      <div className="flex flex-wrap gap-1 justify-center mb-3">
        <Badge className={`text-sm ${getStatusColor(dream.status)}`}>{dream.status}</Badge>
        {dream.tags.map((tag: string) => (
          <Badge key={tag} variant="outline" className="bg-primary/10 text-sm">
            {tag}
          </Badge>
        ))}
      </div>

      <p className="text-base text-muted-foreground">{dream.description}</p>
    </div>
  )
}
