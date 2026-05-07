import type { ButtonHTMLAttributes } from 'react'

interface GoldButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'solid' | 'outline'
}

const baseClasses =
  'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition duration-300'

const variantClasses: Record<NonNullable<GoldButtonProps['variant']>, string> = {
  solid:
    'bg-gradient-to-r from-gold-300 via-gold-500 to-gold-300 text-navy-950 shadow-gold hover:brightness-110 hover:scale-105 active:scale-100',
  outline:
    'border border-white/50 text-white hover:bg-white/10 hover:border-white/80',
}

function GoldButton({ variant = 'solid', className = '', ...props }: GoldButtonProps) {
  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      {...props}
    />
  )
}

export default GoldButton
