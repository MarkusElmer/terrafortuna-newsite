import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Img } from "@/components/img"

// Seite für unbekannte Adressen (404). nginx liefert sie für DE und IT aus, darum zweisprachig.
export function NotFound() {
  return (
    <main className="min-h-[70vh] flex items-center justify-center bg-background py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <div className="mb-8 flex justify-center">
            <Img src="/images/logo.png" alt="" width={220} height={220} sizes="220px" priority className="snail-404 h-[220px] w-auto" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Hoppla, da haben wir nichts gefunden</h1>
          <p className="text-xl text-muted-foreground mb-2">Diese Seite gibt es nicht (mehr). Vielleicht ist die Schnecke damit davongekrochen.</p>
          <p className="text-muted-foreground mb-10" lang="it">Ops, qui non abbiamo trovato niente – questa pagina non esiste (più).</p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link href="/" data-lang-link="de"><Button size="lg">Zur Startseite</Button></Link>
            <Link href="/it/"><Button size="lg" variant="outline">Alla pagina iniziale</Button></Link>
          </div>
        </div>
      </div>
    </main>
  )
}
