'use client'

import Link from "next/link"
import { ArrowLeft } from 'lucide-react'
import { ZoomableImage } from "@/components/zoomable-image"
import { useLanguage } from "@/contexts/LanguageContext"

const translations = {
    de: {
        backLink: "Zurück zu TatSachen",
        title: "Holzen",
        subtitle: "Eine TatSache die uns das ganze Jahr hindurch beschäftigt.",
        text: "Genug Holz vor der Hütte zu haben ist für uns extrem wichtig. Wir heizen zu 100% mit Holz aus unserem Wald, in beiden Häusern. Wir backen und Kochen zum Teil auch mit Holz. Das gute ist, dass es im Centovalli von nichts mehr gibt als Holz. Wie in vielen Tälern im Tessin sind auch hier die meisten Wiesen verwaldet. Also Holz gibt es genug, aber es gibt viel Arbeit, bis es vom Wald im Ofen ist. Markus fällt in der Regel keine lebenden Bäume da meistens genügend von selbst umfallen. Diese werden dann verkleinert, hoch oder runter geschleppt, gehackt, auf Holzbeigen getrocknet, zum Haus geschleppt und schliesslich verbrannt.",
        allLink: "Alle TatSachen",
        imageAlts: {
            main: "Holzarbeiten",
            cutting: "Markus beim Holzfällen im Wald",
            stock: "Holzvorrat vor der Hütte"
        }
    },
    it: {
        backLink: "Torna a Fatti",
        title: "Fare legna",
        subtitle: "Un fatto che ci tiene occupati tutto l'anno.",
        text: "Avere abbastanza legna davanti alla capanna è estremamente importante per noi. Riscaldiamo al 100% con legna del nostro bosco, in entrambe le case. Cuciniamo e cuociamo in parte anche con la legna. La cosa buona è che nella Centovalli non c'è niente di più della legna. Come in molte valli del Ticino, anche qui la maggior parte dei prati è rimboscata. Quindi c'è abbastanza legna, ma c'è molto lavoro prima che arrivi dal bosco alla stufa. Markus di solito non abbatte alberi vivi poiché di solito ne cadono abbastanza da soli. Questi vengono poi ridotti, trascinati su o giù, tagliati, essiccati su cataste di legna, trascinati a casa e infine bruciati.",
        allLink: "Tutti i Fatti",
        imageAlts: {
            main: "Lavori con la legna",
            cutting: "Markus mentre taglia legna nel bosco",
            stock: "Scorta di legna davanti alla capanna"
        }
    }
}

export default function HolzenPage() {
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
                        <h1 className="text-3xl md:text-6xl font-bold text-foreground mb-4">{t.title}</h1>
                        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">{t.subtitle}</p>
                    </div>

                    <div className="relative h-64 md:h-96 rounded-lg overflow-hidden mb-12">
                        <ZoomableImage src="/holz3.jpg" alt={t.imageAlts.main} fill className="object-cover" containerClassName="w-full h-full" />
                    </div>

                    <div className="prose prose-lg max-w-none">
                        <p>{t.text}</p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-12">
                            <div className="relative h-64 md:h-80 rounded-lg overflow-hidden">
                                <ZoomableImage src="/holz-faellen.jpg" alt={t.imageAlts.cutting} fill className="object-cover" containerClassName="w-full h-full" />
                            </div>
                            <div className="relative h-64 md:h-80 rounded-lg overflow-hidden">
                                <ZoomableImage src="/holz-vor-der-huette.jpg" alt={t.imageAlts.stock} fill className="object-cover" containerClassName="w-full h-full" />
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
