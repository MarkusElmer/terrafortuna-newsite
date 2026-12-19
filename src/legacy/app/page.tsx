import { HeroSection } from "@/components/hero-section"
import { MomenteTeaser } from "@/components/momente-teaser"
import { AboutSection } from "@/components/about-section"
import { PermacultureSection } from "@/components/permaculture-section"
import { GallerySection } from "@/components/gallery-section"

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <AboutSection />
      <PermacultureSection />
      <MomenteTeaser />
      <GallerySection />
    </main>
  )
}
