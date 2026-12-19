import { Img } from "@/components/img"

interface ImageSlideshowProps {
  images: { src: string; alt: string; caption?: string }[]
  interval?: number
  className?: string
  fullscreen?: boolean
}

/** Bilder liegen übereinander; src/scripts/site.ts blendet sie im Intervall um */
export function ImageSlideshow({ images, interval = 5000, className = "", fullscreen = false }: ImageSlideshowProps) {
  return (
    <div data-slideshow={interval} className={`relative ${fullscreen ? "h-full w-full" : ""} ${className}`}>
      {images.map((image, index) => (
        <figure key={index} className="h-full" data-slide={index} data-active={index === 0 ? "" : undefined}>
          <div className={`absolute inset-0 transition-opacity duration-700 ${index === 0 ? "opacity-100 z-10" : "opacity-0 z-0"}`}>
            <div className={`relative ${fullscreen ? "h-full" : "aspect-square"} w-full`}>
              <Img
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover"
                priority={index === 0}
                sizes={fullscreen ? "100vw" : "(min-width: 1024px) 50vw, 100vw"}
              />
            </div>
          </div>
          {image.caption && (
            <figcaption className={`text-sm text-muted-foreground mt-2 text-center absolute bottom-[-2rem] left-0 right-0 ${index === 0 ? "" : "hidden"}`}>
              {image.caption}
            </figcaption>
          )}
        </figure>
      ))}
    </div>
  )
}
