import type { CSSProperties, ImgHTMLAttributes } from 'react'
import manifest from '../../generated/images.json'
import { cn } from '@/lib/utils'

type Entry = {
  src?: string
  base?: string
  w?: number
  h?: number
  widths?: number[]
  alpha?: boolean
  ph?: string
}

const images = manifest as Record<string, Entry>

export type ImgProps = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'width' | 'height'> & {
  src: string | { src: string }
  alt: string
  width?: number | string
  height?: number | string
  /** Füllt den (relativ positionierten) Container wie next/image `fill` */
  fill?: boolean
  /** Bild sofort und mit Vorrang laden (z.B. erstes Bild oben auf der Seite) */
  priority?: boolean
  /** Für Zoom: auch die grösste Variante anbieten */
  quality?: number
  unoptimized?: boolean
  placeholder?: string
  containerClassName?: string
}

export function imageEntry(src: string): Entry | undefined {
  return images[src]
}

/** srcset-Strings und grösste Variante, z.B. für die Lightbox */
export function srcsets(src: string) {
  const e = images[src]
  if (!e?.base || !e.widths) return undefined
  const ws = e.widths
  return {
    avif: ws.map((w) => `${e.base}-${w}.avif ${w}w`).join(', '),
    webp: ws.map((w) => `${e.base}-${w}.webp ${w}w`).join(', '),
    largest: `${e.base}-${ws[ws.length - 1]}.webp`,
    fallback: `${e.base}-${ws.find((w) => w >= 1024) ?? ws[ws.length - 1]}.webp`,
  }
}

/**
 * Responsives Bild: <picture> mit AVIF und WebP in mehreren Breiten.
 * Der Browser wählt anhand von `sizes` und der Pixeldichte die passende Datei.
 */
export function Img({
  src: srcProp,
  alt,
  width,
  height,
  fill,
  priority,
  sizes,
  className,
  style,
  loading,
  quality: _quality,
  unoptimized: _unoptimized,
  placeholder: _placeholder,
  containerClassName: _containerClassName,
  ...rest
}: ImgProps) {
  const src = typeof srcProp === 'string' ? srcProp : srcProp.src
  const e = images[src]
  const lazy = !priority && loading !== 'eager'

  const fillStyle: CSSProperties = fill
    ? { position: 'absolute', inset: 0, width: '100%', height: '100%' }
    : {}

  // Kein Manifest-Eintrag (SVG, GIF oder unbekannt): normales Bild
  if (!e?.base || !e.widths) {
    return (
      <img
        src={e?.src ?? src}
        alt={alt}
        width={width}
        height={height}
        loading={lazy ? 'lazy' : 'eager'}
        decoding="async"
        className={className}
        style={{ ...fillStyle, ...style }}
        {...rest}
      />
    )
  }

  const set = srcsets(src)!
  // "auto" lässt den Browser die tatsächliche Anzeigebreite nehmen (nur bei lazy erlaubt)
  const fallbackSizes = sizes ?? (fill ? '(min-width: 1024px) 50vw, 100vw' : width ? `${width}px` : '100vw')
  const finalSizes = lazy ? `auto, ${fallbackSizes}` : fallbackSizes

  const contain = /object-contain/.test(className ?? '')
  const phStyle: CSSProperties =
    e.ph && !contain
      ? { backgroundImage: `url(${e.ph})`, backgroundSize: 'cover', backgroundPosition: 'center' }
      : {}

  return (
    <picture>
      <source type="image/avif" srcSet={set.avif} sizes={finalSizes} />
      <img
        src={set.fallback}
        srcSet={set.webp}
        sizes={finalSizes}
        alt={alt}
        width={width ?? (fill ? undefined : e.w)}
        height={height ?? (fill ? undefined : e.h)}
        loading={lazy ? 'lazy' : 'eager'}
        decoding="async"
        {...(priority ? { fetchPriority: 'high' as const } : {})}
        className={cn(className)}
        style={{ ...phStyle, ...fillStyle, ...style }}
        {...rest}
      />
    </picture>
  )
}
