import type { ReactNode } from 'react'

type PageHeroProps = {
  eyebrow?: string
  script?: string
  title: ReactNode
  intro?: string
  children?: ReactNode
}

/**
 * Interior page hero — same cream/paper-grid language as the home hero,
 * scaled down so it reads as a page header rather than a landing statement.
 */
export default function PageHero({ eyebrow, script, title, intro, children }: PageHeroProps) {
  return (
    <section className="relative bg-chwf-cream paper-grid overflow-hidden pt-16 pb-16 md:pt-24 md:pb-20">
      <div className="relative max-w-[1440px] mx-auto px-6 lg:px-20">
        {eyebrow && (
          <p className="font-display text-xs text-chwf-red uppercase tracking-[6px] mb-3 animate-fade-up">
            {eyebrow}
          </p>
        )}

        {script && (
          <p className="relative z-50 font-script text-chwf-yellow text-[clamp(2rem,5vw,3.5rem)] leading-none -rotate-2 mb-1 drop-shadow-[3px_3px_0_#0D0D0D] animate-fade-up animation-delay-100">
            {script}
          </p>
        )}

        <h1 className="relative z-10 font-display text-chwf-black uppercase text-[clamp(2.75rem,8vw,7rem)] leading-[0.82] tracking-tight animate-fade-up animation-delay-200">
          {title}
        </h1>

        {intro && (
          <p className="font-sans text-chwf-black/70 text-lg leading-relaxed max-w-xl mt-6 animate-fade-up animation-delay-300">
            {intro}
          </p>
        )}

        {children && <div className="mt-8 animate-fade-up animation-delay-400">{children}</div>}
      </div>
    </section>
  )
}
