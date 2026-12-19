'use client'

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Sprout } from 'lucide-react'
import { useLanguage } from "@/contexts/LanguageContext"

const translations = {
    de: {
        title: "Diese Seite ist in Arbeit",
        subtitle: "Wir arbeiten noch an diesem Produkt – Schau bald wieder vorbei!",
        description: "Dieses Produkt befindet sich noch in der Entwicklung. Wir freuen uns darauf, es dir bald präsentieren zu können.",
        backButton: "Zurück zu allen Produkten"
    },
    it: {
        title: "Questa pagina è in lavorazione",
        subtitle: "Stiamo ancora lavorando a questo prodotto – Torna presto!",
        description: "Questo prodotto è ancora in fase di sviluppo. Non vediamo l'ora di presentartelo presto.",
        backButton: "Torna a tutti i prodotti"
    }
}

export default function ProductNotFound() {
    const { language } = useLanguage()
    const t = translations[language]

    return (
        <main className="min-h-screen flex items-center justify-center bg-background">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-2xl mx-auto text-center">
                    <div className="mb-8 flex justify-center">
                        <div className="relative">
                            <Sprout className="h-24 w-24 text-primary animate-pulse" />
                        </div>
                    </div>

                    <h1 className="text-4xl md:text-5xl font-bold mb-4">{t.title}</h1>
                    <p className="text-xl text-muted-foreground mb-6">{t.subtitle}</p>
                    <p className="text-muted-foreground mb-8">{t.description}</p>

                    <Link href="/products">
                        <Button size="lg" className="gap-2">
                            <ArrowLeft className="h-4 w-4" />
                            {t.backButton}
                        </Button>
                    </Link>
                </div>
            </div>
        </main>
    )
}
