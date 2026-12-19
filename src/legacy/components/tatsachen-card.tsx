import Image from "next/image"
import { LoadingImage } from "@/components/loading-image"
import Link from "next/link"

interface TatsachenCardProps {
  post: {
    slug: string
    title: string
    excerpt: string
    image?: string
  }
  rotateDirection?: 'left' | 'right'
}

export function TatsachenCard({ post, rotateDirection = 'left' }: TatsachenCardProps) {
  const rotateClass = rotateDirection === 'left' ? 'hover:-rotate-1' : 'hover:rotate-1'

  return (
    <article className={`bg-background rounded-lg overflow-hidden shadow-md transition-all duration-300 hover:shadow-lg ${rotateClass} hover:scale-[1.02] h-full flex flex-col`}>
      <Link href={`/tatsachen/${post.slug}`} className="block">
        <div className="relative h-56">
          <LoadingImage src={post.image || "/placeholder.svg"} alt={post.title} fill className="object-cover" />
        </div>
      </Link>

      <div className="px-6 pt-4 pb-6 flex-grow flex flex-col">
        <Link href={`/tatsachen/${post.slug}`} className="block">
          <h3 className="text-xl font-bold mb-3 hover:text-primary transition-colors">
            {post.title}
          </h3>
        </Link>

        <p className="text-muted-foreground mb-4 flex-grow">{post.excerpt}</p>

        <div className="mt-4">
          <Link
            href={`/tatsachen/${post.slug}`}
            className="text-primary hover:text-primary/80 font-medium transition-colors"
          >
            Weiterlesen →
          </Link>
        </div>
      </div>
    </article>
  )
}
