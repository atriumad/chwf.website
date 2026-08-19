import Link from 'next/link'

type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost' | 'pill' | 'pillOutline'

type ButtonProps = {
  variant?: ButtonVariant
  href?: string
  children: React.ReactNode
  className?: string
  type?: 'button' | 'submit' | 'reset'
  onClick?: () => void
  external?: boolean
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-chwf-yellow text-chwf-black hover:bg-yellow-300',
  secondary:
    'border-2 border-chwf-yellow text-chwf-yellow hover:bg-chwf-yellow hover:text-chwf-black',
  danger:
    'bg-chwf-red text-chwf-white hover:bg-red-700',
  ghost:
    'text-current underline-offset-4 hover:underline',
  // Retro-diner sticker pills — hard offset shadow, snap on press
  pill:
    'bg-chwf-yellow text-chwf-black rounded-full border-2 border-chwf-black shadow-[5px_5px_0_0_#0D0D0D] hover:-translate-y-0.5 hover:shadow-[7px_7px_0_0_#0D0D0D] active:translate-y-0 active:shadow-[2px_2px_0_0_#0D0D0D]',
  pillOutline:
    'bg-chwf-cream text-chwf-red rounded-full border-2 border-chwf-red shadow-[5px_5px_0_0_#E8250D] hover:-translate-y-0.5 hover:shadow-[7px_7px_0_0_#E8250D] active:translate-y-0 active:shadow-[2px_2px_0_0_#E8250D]',
}

const base =
  'inline-flex items-center justify-center font-display uppercase tracking-widest text-sm px-10 py-5 transition-all duration-200 cursor-pointer'

export default function Button({
  variant = 'primary',
  href,
  children,
  className = '',
  type = 'button',
  onClick,
  external = false,
}: ButtonProps) {
  const classes = `${base} ${variantClasses[variant]} ${className}`

  if (href) {
    return external ? (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    ) : (
      <Link href={href} className={classes}>
        {children}
      </Link>
    )
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  )
}
