import { Footer } from "@/components/footer"
import { KitchenImageDisplay } from "@/components/kitchen-image-display"

export const metadata = {
  title: "Küchen-Bilder | Terra Fortuna",
  description: "Unsere selbstgebaute Küche aus Holz mit Buddha-Relief",
}

export default function KitchenDisplayPage() {
  return (
    <main className="min-h-screen">
      <div className="pt-20"></div>
      <section className="py-12 bg-background">
        <KitchenImageDisplay />
      </section>
      <Footer />
    </main>
  )
}
