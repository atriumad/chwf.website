import fs from 'node:fs'
import path from 'node:path'
import Image from 'next/image'

type DishImageProps = {
  src: string
  alt: string
  sizes?: string
  className?: string
}

/**
 * Food photo with a branded fallback.
 *
 * Menu photography is still being shot, so any missing file renders a bold
 * diner-stripe plate instead of a broken image. Drop the real JPG into
 * `public/` and this swaps to the optimized photo with no code change.
 */
export default function DishImage({ src, alt, sizes, className = '' }: DishImageProps) {
  const exists = fs.existsSync(path.join(process.cwd(), 'public', src))

  if (exists) {
    return <Image src={src} alt={alt} fill sizes={sizes} className={`object-cover ${className}`} />
  }

  return (
    <div
      className="absolute inset-0 flex items-center justify-center bg-chwf-black"
      style={{
        backgroundImage:
          'repeating-linear-gradient(45deg, #E8250D 0 18px, #0D0D0D 18px 36px)',
      }}
      role="img"
      aria-label={alt}
    >
      <span className="font-display uppercase text-chwf-cream/70 text-center text-[10px] tracking-[3px] bg-chwf-black/80 px-4 py-2">
        Photo coming soon
      </span>
    </div>
  )
}
