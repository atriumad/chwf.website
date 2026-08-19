type CheckerboardProps = {
  /** Square size in px — 28 reads well full-bleed, 16 for tighter bands. */
  size?: number
  /** Square color. Defaults to the brand red. */
  color?: string
  /** Gap color behind the squares. */
  background?: string
  className?: string
}

/** Full-bleed checkerboard strip used to break between color-blocked sections. */
export default function Checkerboard({
  size = 24,
  color = 'var(--color-chwf-red)',
  background = 'var(--color-chwf-cream)',
  className = '',
}: CheckerboardProps) {
  return (
    <div
      className={`checker-strip w-full ${className}`}
      style={
        {
          '--checker-size': `${size}px`,
          '--checker-a': color,
          '--checker-b': background,
        } as React.CSSProperties
      }
      aria-hidden="true"
    />
  )
}
