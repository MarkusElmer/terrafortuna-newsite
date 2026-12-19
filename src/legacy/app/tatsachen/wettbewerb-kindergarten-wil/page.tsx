'use client'

import Link from "next/link"
import { ArrowLeft } from 'lucide-react'
import { ZoomableImage } from "@/components/zoomable-image"
import { useLanguage } from "@/contexts/LanguageContext"

const translations = {
    de: {
        backLink: "Zurück zu TatSachen",
        title: "Architekturwettbewerb Neubau Doppelkindergarten und Tagesstuktur Wil",
        text_1: "Oft werde ich gefragt, ob ich meinen alten Beruf, Hochbauzeichnerin nicht vermisse. Die Antwort ist Jein. Das meiste vermisse ich nicht aber das Zeichnen, Planen und Gestalten von Räumen und Häusern fasziniert mich nach wie vor. Heute interessiert mich ausschliesslich nachhaltige Architektur mit natürlichen Materialien und so wenig überflüssige Technik wie möglich. Diesem Interesse folgend habe ich meine Vorstellung von nachhaltiger Architektur in einem Architekturwettbewerb auf Papier gebracht. Es war ein Neubau für einen Doppelkindergarten und eine Tagesstruktur wo die Kinder Mittagessen und Hausaufgaben machen können. Es war sehr spannend herauszufinden, was es bereits alles gibt.",
        text_2: "Wie z.B. dieses Merkblatt, vom Bundesamt für Wohnungswesen, wo mehrere Komposttoiletten -Systeme in Städtischem Gebiet, in Mehrfamilienhäusern, verbaut wurden und ein Erfahrungsbericht erstellt wurde.",
        link_1_text: "Merkblatt Komposttoiletten (PDF)",
        text_3: "Auch beim Bauen mit Lehm gibt es viel zu entdecken wie z.B. hier:",
        link_2_text: "www.lehmag.ch",
        text_4: "wo der Baustellenaushub zu Lehmsteinen wird, die dann im Haus verbaut werden.",
        allLink: "Alle TatSachen",
        imageAlts: {
            img1: "Wettbewerb Plan 1",
            img2: "Wettbewerb Plan 2",
            img3: "Wettbewerb Plan 3",
            img4: "Wettbewerb Plan 4",
        }
    },
    it: {
        backLink: "Torna a Fatti",
        title: "Concorso di architettura Nuovo asilo doppio e struttura diurna Wil",
        text_1: "Spesso mi chiedono se non mi manca la mia vecchia professione di disegnatrice edile. La risposta è nì. La maggior parte non mi manca, ma disegnare, progettare e arredare spazi e case mi affascina ancora come prima. Oggi mi interessa esclusivamente l'architettura sostenibile con materiali naturali e meno tecnologia superflua possibile. Seguendo questo interesse ho messo su carta la mia idea di architettura sostenibile in un concorso di architettura. Si trattava di una nuova costruzione per un asilo doppio e una struttura diurna dove i bambini possono pranzare e fare i compiti. È stato molto emozionante scoprire cosa esiste già.",
        text_2: "Come ad esempio questo foglio informativo dell'Ufficio federale delle abitazioni, dove sono stati installati diversi sistemi di toilette a compost in aree urbane, in condomini, ed è stato redatto un rapporto sulle esperienze.",
        link_1_text: "Foglio informativo Toilette a Compost (PDF)",
        text_3: "Anche nella costruzione con argilla c'è molto da scoprire come ad esempio qui:",
        link_2_text: "www.lehmag.ch",
        text_4: "dove lo scavo del cantiere diventa mattoni di argilla che vengono poi utilizzati nella casa.",
        allLink: "Tutti i Fatti",
        imageAlts: {
            img1: "Piano concorso 1",
            img2: "Piano concorso 2",
            img3: "Piano concorso 3",
            img4: "Piano concorso 4",
        }
    }
}

export default function WettbewerbPage() {
    const { language } = useLanguage()
    const t = translations[language]

    return (
        <div className="min-h-screen bg-background">
            <div className="container mx-auto px-4 py-8">
                <Link href="/tatsachen" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 mb-8 transition-colors">
                    <ArrowLeft className="w-4 h-4" />
                    {t.backLink}
                </Link>

                <article className="max-w-4xl mx-auto">
                    <div className="text-center mb-12">
                        <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-4">{t.title}</h1>
                    </div>

                    <div className="prose prose-lg max-w-none">
                        <p>{t.text_1}</p>
                        <p>
                            {t.text_2}{" "}
                            <a href="https://www.cooperative-equilibre.ch/wp/wp-content/uploads/2021/06/mep-dossier-sanitaires-v-8pp-ALL-200521.pdf" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                                {t.link_1_text}
                            </a>
                        </p>
                        <p>
                            {t.text_3}{" "}
                            <a href="https://www.lehmag.ch" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                                {t.link_2_text}
                            </a>{" "}
                            {t.text_4}
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-12">
                            <div className="relative h-64 md:h-80 rounded-lg overflow-hidden">
                                <ZoomableImage src="/images/5kiga-1.png" alt={t.imageAlts.img1} fill className="object-cover" containerClassName="w-full h-full" enableDeepZoom={true} />
                            </div>
                            <div className="relative h-64 md:h-80 rounded-lg overflow-hidden">
                                <ZoomableImage src="/images/5kiga-2.png" alt={t.imageAlts.img2} fill className="object-cover" containerClassName="w-full h-full" enableDeepZoom={true} />
                            </div>
                            <div className="relative h-64 md:h-80 rounded-lg overflow-hidden">
                                <ZoomableImage src="/images/5kiga-3.png" alt={t.imageAlts.img3} fill className="object-cover" containerClassName="w-full h-full" enableDeepZoom={true} />
                            </div>
                            <div className="relative h-64 md:h-80 rounded-lg overflow-hidden">
                                <ZoomableImage src="/images/5kiga-4.png" alt={t.imageAlts.img4} fill className="object-cover" containerClassName="w-full h-full" enableDeepZoom={true} />
                            </div>
                        </div>
                    </div>

                    <div className="mt-12 pt-8 border-t border-border">
                        <Link href="/tatsachen#top" className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors text-lg font-medium">
                            <ArrowLeft className="w-5 h-5" />
                            {t.allLink}
                        </Link>
                    </div>
                </article>
            </div>
        </div>
    )
}
