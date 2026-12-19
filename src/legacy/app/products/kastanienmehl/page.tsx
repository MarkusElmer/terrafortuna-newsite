'use client'

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft, Heart, Info } from 'lucide-react'
import { ZoomableImage } from "@/components/zoomable-image"
import { useLanguage } from "@/contexts/LanguageContext"

const translations = {
    de: {
        breadcrumb: { home: "Startseite", products: "Produkte", current: "Kastanien" },
        title: "Kastanien",
        description1: "Die Edelkastanie war jahrhundertelang das Hauptnahrungsmittel der Tessiner Bevölkerung – das \"Brot der Armen\". Heute erleben wir eine Renaissance dieser wunderbaren Frucht. Wir sammeln die Kastanien und verarbeiten sie zu Kastanienmehl, Marmelade oder essen sie geröstet oder gekocht.",
        description2: "Kastanien sind nicht nur köstlich, sondern auch sehr gesund. Sie sind reich an komplexen Kohlenhydraten, Ballaststoffen und Vitaminen, dabei aber glutenfrei und fettarm.",
        tags: ["Traditionell", "Glutenfrei", "Lokal"],
        features: ["Mit Liebe gesammelt und verarbeitet", "Saisonales Produkt (Herbst)"],
        usageTitle: "Verwendung:",
        usage: [
            "Geröstet als Marroni",
            "Gekocht als Beilage",
            "Verarbeitet zu Kastanienmehl für Brot und Gebäck",
            "Als Basis für Desserts (Vermicelles)",
            "Als Kastanienflocken im Müsli"
        ],
        notSelling: "Wir verkaufen zur Zeit keine Kastanienprodukte.",
        tabs: { tradition: "Tradition & Geschichte", processing: "Verarbeitung" },
        breadTitle: "Das Brot der Armen",
        breadText1: "Die Kastanie prägt seit der Römerzeit die Landschaft und Kultur des Tessins. In den steilen Tälern, wo Getreideanbau schwierig war, sicherte die Kastanie das Überleben. Ein einziger Baum konnte eine Person durch den Winter bringen.",
        breadText2: "Die \"Selven\" (gepflegte Kastanienhaine) waren Allmenden, die gemeinschaftlich genutzt wurden. Jeder Baum war registriert und gehörte einer Familie. Die Pflege der Bäume und des Waldbodens war eine wichtige Aufgabe im Jahreslauf.",
        breadText3: "Mit dem Einzug der Moderne und neuer Krankheiten (Kastanienrindenkrebs, Gallwespe) ging die Nutzung stark zurück. Viele Haine verwilderten. Wir freuen uns jedes Jahr auf die Kastaniensaison, es macht Spass sie zu sammeln und zuzubereiten.",
        processTitle: "Vom Wald auf den Teller",
        harvestTitle: "Die Ernte",
        harvestText: "Im Oktober fallen die reifen Igel von den Bäumen. Wir sammeln die Früchte von Hand auf. Dabei sortieren wir wurmstichige oder schlechte Kastanien direkt aus.",
        dryingTitle: "Das Trocknen",
        dryingText: "Traditionell wurden Kastanien in \"Grà\" (Dörrhäuschen) über Wochen im Rauch von schwachem Feuer getrocknet. Wir schälen und zerkleinern die Kastanien und trocknen sie an der Sonne oder beim Ofen.",
        roastingTitle: "Das Rösten",
        roastingText: "Nichts geht über frisch geröstete Marroni über dem offenen Feuer! Wir ritzen die Schale ein und rösten sie in einer speziellen Lochpfanne, bis die Schale aufplatzt und das Innere weich und süß ist.",
        flourTitle: "Mehlherstellung",
        flourText: "Für Kastanienmehl werden die getrockneten Kastanien geschält und fein gemahlen. Das Mehl ist glutenfrei, süßlich und eignet sich hervorragend für Kuchen, Brot, Pasta (Tagliatelle) oder Gnocchi.",
        jamTitle: "Kastanienmarmelade",
        jamText: "Die geschälten Kastanien werden im Wasser mit Zucker gekocht und anschliessend püriert. Die cremige Marmelade schmeckt köstlich auf Brot oder als Füllung für Gebäck.",
        backLink: "Zurück zu allen Produkten",
        imageAlts: {
            basket: "Korb voller frisch gesammelter Kastanien",
            drying: "Getrocknete Kastanien",
            roasting: "Kastanien rösten über dem Feuer",
            collecting: "Kastanien sammeln im Wald"
        }
    },
    it: {
        breadcrumb: { home: "Home", products: "Prodotti", current: "Castagne" },
        title: "Castagne",
        description1: "Il castagno è stato per secoli l'alimento principale della popolazione ticinese – il \"pane dei poveri\". Oggi stiamo vivendo una rinascita di questo meraviglioso frutto. Raccogliamo le castagne e le trasformiamo in farina di castagne, marmellata o le mangiamo arrostite o bollite.",
        description2: "Le castagne non sono solo deliziose, ma anche molto salutari. Sono ricche di carboidrati complessi, fibre e vitamine, ma senza glutine e povere di grassi.",
        tags: ["Tradizionale", "Senza glutine", "Locale"],
        features: ["Raccolte e lavorate con amore", "Prodotto stagionale (autunno)"],
        usageTitle: "Utilizzo:",
        usage: [
            "Arrostite come marroni",
            "Bollite come contorno",
            "Trasformate in farina di castagne per pane e dolci",
            "Come base per dessert (Vermicelles)",
            "Come fiocchi di castagne nel muesli"
        ],
        notSelling: "Al momento non vendiamo prodotti a base di castagne.",
        tabs: { tradition: "Tradizione e storia", processing: "Lavorazione" },
        breadTitle: "Il pane dei poveri",
        breadText1: "Il castagno caratterizza il paesaggio e la cultura del Ticino fin dall'epoca romana. Nelle valli ripide, dove la coltivazione di cereali era difficile, il castagno garantiva la sopravvivenza. Un singolo albero poteva sfamare una persona per tutto l'inverno.",
        breadText2: "Le \"Selve\" (castagneti curati) erano beni comuni utilizzati collettivamente. Ogni albero era registrato e apparteneva a una famiglia. La cura degli alberi e del suolo del bosco era un compito importante durante l'anno.",
        breadText3: "Con l'arrivo della modernità e di nuove malattie (cancro della corteccia del castagno, vespa delle galle) l'utilizzo è diminuito notevolmente. Molti castagneti sono stati abbandonati. Ogni anno non vediamo l'ora che arrivi la stagione delle castagne, è divertente raccoglierle e prepararle.",
        processTitle: "Dal bosco al piatto",
        harvestTitle: "La raccolta",
        harvestText: "In ottobre i ricci maturi cadono dagli alberi. Raccogliamo i frutti a mano. Nel farlo, scartiamo direttamente le castagne bacate o cattive.",
        dryingTitle: "L'essiccazione",
        dryingText: "Tradizionalmente le castagne venivano essiccate nei \"Grà\" (casette di essiccazione) per settimane nel fumo di un fuoco debole. Noi sbucciamo e tagliamo le castagne e le essicciamo al sole o vicino al forno.",
        roastingTitle: "L'arrostimento",
        roastingText: "Niente batte i marroni appena arrostiti sul fuoco aperto! Incidiamo la buccia e li arrostiamo in una padella forata speciale, finché la buccia si apre e l'interno diventa morbido e dolce.",
        flourTitle: "Produzione di farina",
        flourText: "Per la farina di castagne, le castagne essiccate vengono sbucciate e macinate finemente. La farina è senza glutine, dolciastra e si presta ottimamente per torte, pane, pasta (tagliatelle) o gnocchi.",
        jamTitle: "Marmellata di castagne",
        jamText: "Le castagne sbucciate vengono cotte in acqua con zucchero e poi frullate. La marmellata cremosa è deliziosa sul pane o come ripieno per dolci.",
        backLink: "Torna a tutti i prodotti",
        imageAlts: {
            basket: "Cesto pieno di castagne appena raccolte",
            drying: "Castagne essiccate",
            roasting: "Arrostire castagne sul fuoco",
            collecting: "Raccogliere castagne nel bosco"
        }
    }
}

export default function KastanienPage() {
    const { language } = useLanguage()
    const t = translations[language]

    return (
        <main className="min-h-screen">
            <div className="pt-20"></div>
            <div className="bg-muted py-3">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center text-sm">
                        <Link href="/" className="text-muted-foreground hover:text-primary">{t.breadcrumb.home}</Link>
                        <span className="mx-2">/</span>
                        <Link href="/products" className="text-muted-foreground hover:text-primary">{t.breadcrumb.products}</Link>
                        <span className="mx-2">/</span>
                        <span className="text-foreground">{t.breadcrumb.current}</span>
                    </div>
                </div>
            </div>

            <section className="py-12 bg-background">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        <div className="space-y-6">
                            <div className="relative aspect-square rounded-lg overflow-hidden shadow-lg">
                                <ZoomableImage src="/kastanien-korb.jpg" alt={t.imageAlts.basket} fill className="object-cover" priority containerClassName="w-full h-full" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="relative aspect-square rounded-lg overflow-hidden shadow-md cursor-pointer">
                                    <ZoomableImage src="/kastanien-trocknen.jpg" alt={t.imageAlts.drying} fill className="object-cover" containerClassName="w-full h-full" />
                                </div>
                                <div className="relative aspect-square rounded-lg overflow-hidden shadow-md cursor-pointer">
                                    <ZoomableImage src="/kastanien-roesten.jpg" alt={t.imageAlts.roasting} fill className="object-cover" containerClassName="w-full h-full" />
                                </div>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div>
                                <h1 className="text-4xl md:text-5xl font-bold mb-2">{t.title}</h1>

                                <div className="prose max-w-none mb-6">
                                    <p>{t.description1}</p>
                                    <p>{t.description2}</p>
                                </div>

                                <div className="flex flex-wrap gap-2 mb-6">
                                    {t.tags.map((tag) => (
                                        <Badge key={tag} variant="outline" className="bg-primary/10 px-3 py-1">{tag}</Badge>
                                    ))}
                                </div>
                                <div className="flex items-center">
                                    <Heart className="h-5 w-5 text-primary mr-3" />
                                    <span>{t.features[0]}</span>
                                </div>
                                <div className="flex items-center">
                                    <Info className="h-5 w-5 text-primary mr-3" />
                                    <span>{t.features[1]}</span>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <h3 className="text-xl font-bold">{t.usageTitle}</h3>
                                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                                    {t.usage.map((item, i) => <li key={i}>{item}</li>)}
                                </ul>
                            </div>

                            <div className="pt-6">
                                <div className="bg-muted p-4 rounded-lg text-center">
                                    <p className="font-medium">{t.notSelling}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-12 bg-background">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <Tabs defaultValue="tradition" className="w-full">
                        <TabsList className="w-full max-w-md mx-auto grid grid-cols-2">
                            <TabsTrigger value="tradition">{t.tabs.tradition}</TabsTrigger>
                            <TabsTrigger value="processing">{t.tabs.processing}</TabsTrigger>
                        </TabsList>
                        <div className="mt-8 bg-muted p-6 rounded-lg shadow-sm">
                            <TabsContent value="tradition">
                                <h3 className="text-2xl font-bold mb-4">{t.breadTitle}</h3>
                                <div className="prose max-w-none">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
                                        <div>
                                            <p>{t.breadText1}</p>
                                            <p className="mt-4">{t.breadText2}</p>
                                            <p className="mt-4">{t.breadText3}</p>
                                        </div>
                                        <div className="relative aspect-square rounded-lg overflow-hidden shadow-lg">
                                            <ZoomableImage src="/kastanien-sammeln.jpg" alt={t.imageAlts.collecting} fill className="object-cover object-bottom" containerClassName="w-full h-full" />
                                        </div>
                                    </div>
                                </div>
                            </TabsContent>
                            <TabsContent value="processing">
                                <h3 className="text-2xl font-bold mb-4">{t.processTitle}</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="bg-background p-4 rounded-lg">
                                        <h4 className="text-xl font-bold mb-2">{t.harvestTitle}</h4>
                                        <p className="text-muted-foreground">{t.harvestText}</p>
                                    </div>
                                    <div className="bg-background p-4 rounded-lg">
                                        <h4 className="text-xl font-bold mb-2">{t.dryingTitle}</h4>
                                        <p className="text-muted-foreground">{t.dryingText}</p>
                                    </div>
                                    <div className="bg-background p-4 rounded-lg">
                                        <h4 className="text-xl font-bold mb-2">{t.roastingTitle}</h4>
                                        <p className="text-muted-foreground">{t.roastingText}</p>
                                    </div>
                                    <div className="bg-background p-4 rounded-lg">
                                        <h4 className="text-xl font-bold mb-2">{t.flourTitle}</h4>
                                        <p className="text-muted-foreground">{t.flourText}</p>
                                    </div>
                                    <div className="bg-background p-4 rounded-lg">
                                        <h4 className="text-xl font-bold mb-2">{t.jamTitle}</h4>
                                        <p className="text-muted-foreground">{t.jamText}</p>
                                    </div>
                                </div>
                                <div className="mt-6 relative aspect-video rounded-lg overflow-hidden shadow-md">
                                    <ZoomableImage src="/kastanien-roesten.jpg" alt={t.imageAlts.roasting} fill className="object-cover" containerClassName="w-full h-full" />
                                </div>
                            </TabsContent>
                        </div>
                    </Tabs>
                </div>
            </section>

            <div className="bg-background py-6">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <Link href="/products" className="inline-flex items-center text-primary hover:text-primary/80 transition-colors">
                        <ArrowLeft className="h-4 w-4 mr-2" />
                        {t.backLink}
                    </Link>
                </div>
            </div>
        </main>
    )
}
