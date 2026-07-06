import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '../utils/format'

type BanglaButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'ghost'
  fullWidth?: boolean
}

export function BanglaButton({
  children,
  className,
  variant = 'primary',
  fullWidth = true,
  ...props
}: BanglaButtonProps) {
  return (
    <button
      className={cn(
        'rounded-[18px] px-5 py-3.5 text-sm font-semibold transition active:scale-[0.99]',
        fullWidth && 'w-full',
        variant === 'primary' &&
          'bg-gradient-to-r from-emerald-600 via-teal-600 to-sky-600 text-white shadow-[0_12px_25px_rgba(17,130,119,0.28)]',
        variant === 'secondary' &&
          'border border-emerald-100 bg-emerald-50 text-emerald-700',
        variant === 'ghost' && 'bg-slate-100 text-slate-700',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}
