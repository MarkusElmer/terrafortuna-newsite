'use client'

import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { useLanguage } from "@/contexts/LanguageContext"

const translations = {
  de: {
    title: "Permakultur",
    subtitle: "Permakultur ist ein ganzheitliches Designsystem, das mit der Natur arbeitet, anstatt gegen sie. Es verbindet Wissen aus traditionellen und modernen Praktiken, um nachhaltige und resiliente Systeme zu schaffen.",
    flowerTitle: "Die Permakultur-Blume",
    flowerDescription: "Diese Illustration zeigt die verschiedenen Bereiche der Permakultur und wie sie miteinander verbunden sind. Im Zentrum stehen die Prinzipien und die Ethik der Permakultur, die alle Bereiche durchdringen. Die Permakultur ist mehr als nur Gartenbau – sie ist ein ganzheitlicher Ansatz für ein nachhaltiges Leben in allen Lebensbereichen.",
    principlesTitle: "Die 12 Prinzipien der Permakultur",
    principlesSubtitle: "Diese von David Holmgren entwickelten Prinzipien bilden die Grundlage für das Permakultur-Design und helfen uns, nachhaltige Systeme zu schaffen, die mit der Natur im Einklang stehen.",
    principles: [
      { title: "Beobachten und Interagieren", description: "Die Natur ist an Vielfalt, Effizienz und Nachhaltigkeit unübertroffen. Von natürlichen Ökosystemen zu lernen und naturnahe Kreisläufe zu schaffen ist daher das erste Permakultur-Prinzip." },
      { title: "Energie auffangen und speichern", description: "Es gilt in Systeme zu investieren, die uns langfristig mit Dingen versorgen, die wir für ein gutes Leben benötigen. Beispiele hierfür sind ein fruchtbarer Boden, Wasserspeicher, mehrjährige Pflanzen und Saatgut." },
      { title: "Einen Ertrag erzielen", description: "Jedes Permakultur System sollte einen greifbaren Ertrag liefern. Egal, ob es sich um Nahrung, Energie oder Ressourcen handelt. Wenn du zum Beispiel einen Gemüsegarten anlegst ernährst du nicht nur dich selbst sondern bereicherst auch den Boden und die Artenvielfalt." },
      { title: "Selbstregulierung anwenden", description: "Wir müssen unangemessene Aktivitäten einschränken, um sicherzustellen, dass Systeme weiterhin gut funktionieren können." },
      { title: "Erneuerbare Ressourcen nutzen und schätzen", description: "Nutzen Sie den Überfluss der Natur optimal, um unser Konsumverhalten zu reduzieren und die Abhängigkeit von nicht erneuerbaren Ressourcen zu verringern." },
      { title: "Keinen Abfall produzieren", description: "Indem wir alle verfügbaren Ressourcen wertschätzen und nutzen, geht nichts verloren." },
      { title: "Vom Muster zum Detail", description: "Durch die Beobachtung natürlicher Muster können wir komplexe Systeme besser verstehen und gestalten." },
      { title: "Integrieren statt Trennen", description: "Durch die richtige Platzierung von Elementen entstehen Beziehungen, die sich gegenseitig unterstützen." },
      { title: "Kleine und langsame Lösungen nutzen", description: "Kleine und langsame Systeme sind leichter zu pflegen und nutzen lokale Ressourcen besser." },
      { title: "Vielfalt nutzen und schätzen", description: "Vielfalt reduziert Anfälligkeit für verschiedene Bedrohungen und nutzt die einzigartigen Eigenschaften der Umgebung." },
      { title: "Randzonen nutzen", description: "An den Übergängen zwischen Systemen ist die Vielfalt und Produktivität am größten." },
      { title: "Auf Veränderungen kreativ reagieren", description: "Wir können unvermeidliche Veränderungen positiv beeinflussen, indem wir sie sorgfältig beobachten und dann zum richtigen Zeitpunkt eingreifen." }
    ]
  },
  it: {
    title: "Permacultura",
    subtitle: "La permacultura è un sistema di progettazione olistico che lavora con la natura invece che contro di essa. Combina conoscenze da pratiche tradizionali e moderne per creare sistemi sostenibili e resilienti.",
    flowerTitle: "Il fiore della permacultura",
    flowerDescription: "Questa illustrazione mostra le diverse aree della permacultura e come sono interconnesse. Al centro ci sono i principi e l'etica della permacultura che permeano tutte le aree. La permacultura è più del semplice giardinaggio – è un approccio olistico per una vita sostenibile in tutti gli ambiti della vita.",
    principlesTitle: "I 12 principi della permacultura",
    principlesSubtitle: "Questi principi sviluppati da David Holmgren formano la base per il design della permacultura e ci aiutano a creare sistemi sostenibili in armonia con la natura.",
    principles: [
      { title: "Osservare e interagire", description: "La natura è insuperabile in termini di diversità, efficienza e sostenibilità. Imparare dagli ecosistemi naturali e creare cicli vicini alla natura è quindi il primo principio della permacultura." },
      { title: "Catturare e immagazzinare energia", description: "Si tratta di investire in sistemi che ci forniscono a lungo termine cose di cui abbiamo bisogno per una buona vita. Esempi sono un terreno fertile, serbatoi d'acqua, piante perenni e semi." },
      { title: "Ottenere un raccolto", description: "Ogni sistema di permacultura dovrebbe fornire un raccolto tangibile. Che si tratti di cibo, energia o risorse. Se ad esempio crei un orto, non solo nutri te stesso, ma arricchisci anche il suolo e la biodiversità." },
      { title: "Applicare l'autoregolazione", description: "Dobbiamo limitare le attività inappropriate per garantire che i sistemi possano continuare a funzionare bene." },
      { title: "Utilizzare e valorizzare risorse rinnovabili", description: "Utilizza l'abbondanza della natura in modo ottimale per ridurre il nostro comportamento di consumo e diminuire la dipendenza da risorse non rinnovabili." },
      { title: "Non produrre rifiuti", description: "Valorizzando e utilizzando tutte le risorse disponibili, nulla va perso." },
      { title: "Dal modello al dettaglio", description: "Osservando i modelli naturali possiamo comprendere e progettare meglio sistemi complessi." },
      { title: "Integrare invece di separare", description: "Attraverso il corretto posizionamento degli elementi nascono relazioni che si supportano a vicenda." },
      { title: "Utilizzare soluzioni piccole e lente", description: "I sistemi piccoli e lenti sono più facili da mantenere e utilizzano meglio le risorse locali." },
      { title: "Utilizzare e valorizzare la diversità", description: "La diversità riduce la vulnerabilità a varie minacce e utilizza le caratteristiche uniche dell'ambiente." },
      { title: "Utilizzare le zone marginali", description: "Nelle transizioni tra i sistemi la diversità e la produttività sono maggiori." },
      { title: "Reagire creativamente ai cambiamenti", description: "Possiamo influenzare positivamente i cambiamenti inevitabili osservandoli attentamente e intervenendo al momento giusto." }
    ]
  }
}

export default function PermaculturePage() {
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
            <p className="max-w-3xl mx-auto text-muted-foreground">{t.subtitle}</p>
          </div>

          <div className="mb-16">
            <div className="max-w-3xl mx-auto">
              <div className="relative aspect-square">
                <Image
                  src="/pkblume.png"
                  alt={t.flowerTitle}
                  fill
                  className="object-contain"
                  priority
                />
              </div>
              <div className="text-center mt-6">
                <h2 className="text-3xl font-bold mb-4">{t.flowerTitle}</h2>
                <p className="text-muted-foreground max-w-3xl mx-auto">{t.flowerDescription}</p>
              </div>
            </div>
          </div>

          <div className="mb-16">
            <h2 className="text-4xl font-bold mb-8 text-center">{t.principlesTitle}</h2>
            <p className="text-muted-foreground max-w-3xl mx-auto text-center mb-8">{t.principlesSubtitle}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {t.principles.map((principle, index) => (
                <Card key={index} className="border-none shadow-md section-alternate">
                  <CardContent className="p-6">
                    <div className="flex items-center mb-3">
                      <div className="bg-primary/20 w-8 h-8 rounded-full flex items-center justify-center mr-3">
                        <span className="font-bold">{index + 1}</span>
                      </div>
                      <h3 className="text-xl font-bold">{principle.title}</h3>
                    </div>
                    <p className="text-muted-foreground">{principle.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
