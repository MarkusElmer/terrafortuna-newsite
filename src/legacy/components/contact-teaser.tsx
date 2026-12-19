import Link from "next/link"
import { Button } from "@/components/ui/button"
import { MapPin, Phone, Mail } from "lucide-react"

export function ContactTeaser() {
  return (
    <section id="contact" className="py-20 section-alternate">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-5xl md:text-6xl font-bold mb-4">Kontaktieren Sie uns</h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
          <p className="max-w-3xl mx-auto text-muted-foreground mb-8">
            Haben Sie Fragen zu unserem Hof oder Interesse an einem Besuch? Nehmen Sie Kontakt mit uns auf! Wir freuen
            uns auf Ihre Nachricht.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto mb-12">
          <div className="bg-background p-6 rounded-lg shadow-md flex flex-col items-center text-center">
            <MapPin className="h-10 w-10 text-primary mb-4" />
            <h3 className="text-2xl font-bold mb-2">Adresse</h3>
            <p className="text-muted-foreground">
              Terra Fortuna
              <br />
              Via Example 123
              <br />
              6600 Locarno, Tessin
            </p>
          </div>

          <div className="bg-background p-6 rounded-lg shadow-md flex flex-col items-center text-center">
            <Phone className="h-10 w-10 text-primary mb-4" />
            <h3 className="text-2xl font-bold mb-2">Telefon</h3>
            <p className="text-muted-foreground">
              +41 123 456 789
              <br />
              Mo-Fr: 9:00 - 17:00
              <br />
              Sa: 10:00 - 15:00
            </p>
          </div>

          <div className="bg-background p-6 rounded-lg shadow-md flex flex-col items-center text-center">
            <Mail className="h-10 w-10 text-primary mb-4" />
            <h3 className="text-2xl font-bold mb-2">E-Mail</h3>
            <p className="text-muted-foreground">
              info@terrafortuna.ch
              <br />
              Wir antworten in der Regel
              <br />
              innerhalb von 24 Stunden
            </p>
          </div>
        </div>

        <div className="text-center">
          <Link href="/contact">
            <Button size="lg" className="px-8">
              Zum Kontaktformular
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
