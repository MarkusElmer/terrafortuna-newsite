'use client'

import { ProductsContent } from "@/components/products-content"
import { useLanguage } from "@/contexts/LanguageContext"

const translations = {
  de: {
    title: "Unsere Produkte",
    description: "Was wir so alles herstellen aus den Erträgen unseres Gartens und der Umgebung. Die Lampen stehen bereits zum Verkauf, die übrigen Produkte stellen wir momentan nur für uns selbst her."
  },
  it: {
    title: "I nostri prodotti",
    description: "Cosa produciamo dai raccolti del nostro giardino e dei dintorni. Le lampade sono già in vendita, gli altri prodotti li produciamo al momento solo per noi stessi."
  }
}

export default function ProductsPage() {
  const { language } = useLanguage()
  const t = translations[language]

  return (
    <main className="min-h-screen">
      <div className="pt-20"></div> {/* Abstand für den fixen Header */}
      <div className="bg-background py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4">{t.title}</h1>
            <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
            <p className="max-w-3xl mx-auto text-muted-foreground">
              {t.description}
            </p>
          </div>
        </div>
      </div>
      <ProductsContent />
    </main>
  )
}
