import { Img, type ImgProps } from "@/components/img"
import { cn } from "@/lib/utils"

/** Früher mit Lade-Spinner; jetzt zeigt das Bild selbst einen unscharfen Platzhalter */
export function LoadingImage({ containerClassName, ...props }: ImgProps) {
  return (
    <div className={cn("relative overflow-hidden w-full h-full", containerClassName)}>
      <Img {...props} />
    </div>
  )
}
