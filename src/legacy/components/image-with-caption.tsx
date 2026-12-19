import Image from "next/image"
import { LoadingImage } from "@/components/loading-image"
import { cn } from "@/lib/utils"

interface ImageWithCaptionProps {
  src: string
  alt: string
  caption: string
  priority?: boolean
  className?: string
  imageClassName?: string
}

export function ImageWithCaption({
  src,
  alt,
  caption,
  priority = false,
  className,
  imageClassName,
}: ImageWithCaptionProps) {
  return (
    <figure className={cn("my-8", className)}>
      <div className={cn("relative aspect-video rounded-lg overflow-hidden", imageClassName)}>
        <LoadingImage src={src || "/placeholder.svg"} alt={alt} fill className="object-cover" priority={priority} />
      </div>
      <figcaption className="text-sm text-muted-foreground mt-2 text-center">{caption}</figcaption>
    </figure>
  )
}
