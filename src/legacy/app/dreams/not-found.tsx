'use client'

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Sparkles } from 'lucide-react'
import { useLanguage } from "@/contexts/LanguageContext"

const translations = {
    de: {
        title: "Dieser Traum wird noch geträumt",
        subtitle: "Wir arbeiten noch an diesem Projekt – Lass dich überraschen!",
        description: "Dieser Traum befindet sich noch in Planung. Wir freuen uns darauf, ihn bald mit dir zu teilen.",
        backButton: "Zurück zu allen Träumen"
    },
    it: {
        title: "Questo sogno è ancora in fase di sogno",
        subtitle: "Stiamo ancora lavorando a questo progetto – Lasciati sorprendere!",
        description: "Questo sogno è ancora in fase di pianificazione. Non vediamo l'ora di condividerlo con te presto.",
        backButton: "Torna a tutti i sogni"
    }
}

export default function DreamNotFound() {
    const { language } = useLanguage()
    const t = translations[language]

    return (
        <main className="min-h-screen flex items-center justify-center bg-background">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-2xl mx-auto text-center">
                    <div className="mb-8 flex justify-center">
                        <div className="relative">
                            <Sparkles className="h-24 w-24 text-primary animate-pulse" />
                        </div>
                    </div>

                    <h1 className="text-4xl md:text-5xl font-bold mb-4">{t.title}</h1>
                    <p className="text-xl text-muted-foreground mb-6">{t.subtitle}</p>
                    <p className="text-muted-foreground mb-8">{t.description}</p>

                    <Link href="/dreams">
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
