import { Img, srcsets, type ImgProps } from "@/components/img"
import { cn } from "@/lib/utils"

type Props = ImgProps & { enableDeepZoom?: boolean }

/** Bild mit Lightbox: Klick öffnet die grosse Ansicht (siehe src/scripts/site.ts) */
export function ZoomableImage({ src, alt, className, containerClassName, enableDeepZoom, ...props }: Props) {
  const s = typeof src === "string" ? src : src.src
  const set = srcsets(s)
  return (
    <button
      type="button"
      data-zoom={set?.webp ?? s}
      data-zoom-avif={set?.avif}
      data-zoom-src={set?.largest ?? s}
      data-zoom-deep={enableDeepZoom ? "" : undefined}
      aria-label={alt}
      className={cn("block text-left cursor-zoom-in relative overflow-hidden rounded-lg group w-full h-full", containerClassName)}
    >
      <Img src={src} alt={alt} className={cn("transition-transform duration-500 group-hover:scale-105", className)} {...props} />
      <span className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
    </button>
  )
}
