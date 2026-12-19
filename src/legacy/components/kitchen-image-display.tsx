import { LoadingImage } from "@/components/loading-image"

export function KitchenImageDisplay() {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-6 text-center">Unsere selbstgebaute Küche</h2>

      <div className="relative aspect-video rounded-lg overflow-hidden shadow-lg mb-6">
        <LoadingImage
          src="/kueche1.jpg"
          alt="Selbstgebaute Küche aus Holz mit Regal und bedruckter Alu- Dibond Platte als Rückwand"
          fill
          className="object-cover"
          priority
        />
      </div>

      <div className="text-center">
        <p className="text-lg text-muted-foreground">
          Selbstgebaute Küche aus Holz mit Regal und bedruckter Alu- Dibond Platte als Rückwand
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        <div className="relative aspect-video rounded-lg overflow-hidden shadow-md">
          <LoadingImage
            src="/kueche2.jpg"
            alt="Bauprozess der Küche mit Holzgerüst und Wandverkleidung"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative aspect-video rounded-lg overflow-hidden shadow-md">
          <LoadingImage
            src="/kueche3.jpg"
            alt="Detailansicht der fertigen Küche mit dem kupfernen Boilerteil als Spüle"
            fill
            className="object-cover"
          />
        </div>
      </div>

      <div className="mt-6 text-center">
        <p className="text-sm text-muted-foreground">
          Links: Bauprozess der Küche mit Holzgerüst und Wandverkleidung
          <br />
          Rechts: Detailansicht der fertigen Küche mit dem kupfernen Boilerteil als Spüle
        </p>
      </div>
    </div>
  )
}
