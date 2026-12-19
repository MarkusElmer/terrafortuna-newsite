"use client"

import { ImageSlideshow } from "@/components/image-slideshow"

// Bilder für die Hero-Slideshow
const heroImages = [
  {
    src: "/panorama-cresto.jpg",
    alt: "Terra Fortuna Panorama - Permakultur-Hof im Tessin mit Bergblick",
  },
  {
    src: "/rustico-hof.jpg",
    alt: "Rustikaler Innenhof mit traditioneller Steinarchitektur und Gartenwerkstatt",
  },
]

export function HeroSection() {
  return (
    <section className="relative pt-20 overflow-hidden h-[80vh]">
      {/* Hintergrundbild mit Slideshow */}
      <div className="absolute inset-0 z-0">
        <ImageSlideshow images={heroImages} interval={7000} fullscreen={true} />
        <div className="absolute inset-0 bg-black/10" /> {/* Sehr leichter Overlay */}
      </div>
      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-center">
        <div className="flex flex-col items-center justify-center text-center"></div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-background to-transparent z-10"></div>
    </section>
  )
}
