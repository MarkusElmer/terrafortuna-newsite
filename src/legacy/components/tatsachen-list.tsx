'use client'

import { TatsachenCard } from "@/components/tatsachen-card"
import { useLanguage } from "@/contexts/LanguageContext"

// Blog-Beiträge
const blogPostsTranslations = {
  de: [
    {
      id: 15,
      title: "Hühner",
      excerpt: "Hühner zu halten, schwebte uns schon lange vor es gibt dabei aber viel zu beachten und bedenken.",
      image: "/images/huehner/1.jpg",
      slug: "huehner",
      featured: false,
    },
    {
      id: 12,
      title: "Sanierung Haus Vignascia",
      excerpt: "Wie wir unsere Küche selbst gebaut haben, das Bad sanieren und einen neuen Holzboden einbauen.",
      image: "/images/vig1.jpg",
      slug: "kueche-selbstbau",
      featured: false,
    },
    {
      id: 13,
      title: "Sanierung Haus Cresto",
      excerpt: "Sanfte Sanierung mit nachhaltigen und wiederverwerteten Materialien. Wir wollen Mit einfachen Mitteln die Wohnlichkeit verbessern.",
      image: "/haus-cresto.jpeg",
      slug: "sanierung-haus-cresto",
      featured: false,
    },
    {
      id: 10,
      title: "Komposttoiletten: Nachhaltige Alternative für Haus und Garten",
      excerpt: "Alles über unsere Erfahrungen mit der einfachsten Komposttoilette",
      image: "/kompotoi.jpg",
      slug: "komposttoiletten-nachhaltige-alternative",
    },
    {
      id: 2,
      title: "Zäune zum Wildtierschutz",
      excerpt: "Wie wir unsere Gärten und Kulturen im Centovalli mit verschiedenen Zauntypen vor Rehen, Hirschen und Wildschweinen schützen.",
      image: "/zaun1.jpg",
      slug: "zaeune-wildtierschutz",
    },
    {
      id: 3,
      title: "Regen- und Abwasser",
      excerpt: "Wie wir Regenwasser sammeln und Grauwasser filtern, um unseren Garten und Pflanzen nachhaltig zu bewässern.",
      image: "/regenwasser.jpg",
      slug: "regen-und-abwasser",
      featured: false,
    },
    {
      id: 11,
      title: "Gewächs- und Tomatenhaus aus alten Fenstern",
      excerpt: "Upcycling-Projekt: Wie wir aus alten Fenstern ein funktionales Gewächshaus für Tomaten und andere wärmeliebende Pflanzen gebaut haben.",
      image: "/gew3.jpeg",
      slug: "gewaechs-und-tomatenhaus-aus-alten-fenstern",
      featured: false,
    },
    {
      id: 4,
      title: "Hangbeete",
      excerpt: "Mit Terrassen und Krainderwänden machen wir steile Bereiche nutzbar",
      image: "/terraced-garden-beds.jpeg",
      slug: "hangbeete-anlegen",
      featured: false,
    },
    {
      id: 5,
      title: "Bodenaufbau zum Gemüseanbau",
      excerpt: "Wie wir mit Mulch, Kompost, Schafwolle, Kalk und Mist den Boden aufbauen",
      image: "/straw-mulch-garden.jpeg",
      slug: "mulchen-gesunder-boden",
      featured: false,
    },
    {
      id: 6,
      title: "Pilzzucht auf Baumstämmen und im Garten",
      excerpt: "Vom Shiitake auf Baumstämmen bis zum Riesen-Träuschling im Gartenbeet",
      image: "/shiitake-mushrooms.jpeg",
      slug: "baumstaemme-mit-pilzen-beimpfen",
      featured: false,
    },
    {
      id: 7,
      title: "Holzen",
      excerpt: "Eine TatSache die uns das ganze Jahr hindurch beschäftigt",
      image: "/holz3.jpg",
      slug: "holzen",
      featured: false,
    },
    {
      id: 14,
      title: "Wettbewerb Kindergarten und Tagesstruktur Wil",
      excerpt: "Teilnahme am Architekturwettbewerb",
      image: "/images/5kiga.png",
      slug: "wettbewerb-kindergarten-wil",
      featured: false,
    },
  ],
  it: [
    {
      id: 15,
      title: "Galline",
      excerpt: "Tenere delle galline era un'idea che avevamo da molto tempo, ma ci sono molte cose da considerare e a cui pensare.",
      image: "/images/huehner/1.jpg",
      slug: "huehner",
      featured: false,
    },
    {
      id: 12,
      title: "Ristrutturazione Casa Vignascia",
      excerpt: "Come abbiamo costruito la nostra cucina da soli, ristrutturato il bagno e installato un nuovo pavimento in legno.",
      image: "/images/vig1.jpg",
      slug: "kueche-selbstbau",
      featured: false,
    },
    {
      id: 13,
      title: "Ristrutturazione Casa Cresto",
      excerpt: "Ristrutturazione delicata con materiali sostenibili e riciclati. Vogliamo migliorare la vivibilità con mezzi semplici.",
      image: "/haus-cresto.jpeg",
      slug: "sanierung-haus-cresto",
      featured: false,
    },
    {
      id: 10,
      title: "Toilette a compost: Alternativa sostenibile per casa e giardino",
      excerpt: "Tutto sulle nostre esperienze con la toilette a compost più semplice",
      image: "/kompotoi.jpg",
      slug: "komposttoiletten-nachhaltige-alternative",
    },
    {
      id: 2,
      title: "Recinzioni per la protezione dalla fauna selvatica",
      excerpt: "Come proteggiamo i nostri orti e colture nella Centovalli con diversi tipi di recinzioni da caprioli, cervi e cinghiali.",
      image: "/zaun1.jpg",
      slug: "zaeune-wildtierschutz",
    },
    {
      id: 3,
      title: "Acqua piovana e acque grigie",
      excerpt: "Come raccogliamo l'acqua piovana e filtriamo le acque grigie per irrigare in modo sostenibile il nostro giardino e le piante.",
      image: "/regenwasser.jpg",
      slug: "regen-und-abwasser",
      featured: false,
    },
    {
      id: 11,
      title: "Serra e casa dei pomodori da vecchie finestre",
      excerpt: "Progetto di upcycling: Come abbiamo costruito una serra funzionale per pomodori e altre piante amanti del calore da vecchie finestre.",
      image: "/gew3.jpeg",
      slug: "gewaechs-und-tomatenhaus-aus-alten-fenstern",
      featured: false,
    },
    {
      id: 4,
      title: "Aiuole a terrazza",
      excerpt: "Con terrazze e muri di sostegno rendiamo utilizzabili le aree ripide",
      image: "/terraced-garden-beds.jpeg",
      slug: "hangbeete-anlegen",
      featured: false,
    },
    {
      id: 5,
      title: "Costruzione del suolo per la coltivazione di ortaggi",
      excerpt: "Come costruiamo il suolo con pacciame, compost, lana di pecora, calce e letame",
      image: "/straw-mulch-garden.jpeg",
      slug: "mulchen-gesunder-boden",
      featured: false,
    },
    {
      id: 6,
      title: "Coltivazione di funghi su tronchi e in giardino",
      excerpt: "Dallo Shiitake sui tronchi al fungo gigante nell'aiuola del giardino",
      image: "/shiitake-mushrooms.jpeg",
      slug: "baumstaemme-mit-pilzen-beimpfen",
      featured: false,
    },
    {
      id: 7,
      title: "Fare legna",
      excerpt: "Un fatto che ci tiene occupati tutto l'anno",
      image: "/holz3.jpg",
      slug: "holzen",
      featured: false,
    },
    {
      id: 14,
      title: "Wettbewerb Kindergarten und Tagesstruktur Wil",
      excerpt: "Teilnahme am Architekturwettbewerb",
      image: "/images/5kiga.png",
      slug: "wettbewerb-kindergarten-wil",
      featured: false,
    },
  ]
}

export function TatsachenList() {
  const { language } = useLanguage()
  const blogPosts = blogPostsTranslations[language]

  return (
    <div>
      {/* Alle Posts im gleichen Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogPosts.map((post, index) => (
          <TatsachenCard
            key={post.id}
            post={post}
            rotateDirection={index % 2 === 0 ? 'right' : 'left'}
          />
        ))}
      </div>
    </div>
  )
}
