import { cn } from '@/lib/utils'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost'
  children: React.ReactNode
}

export function Button({
  className,
  variant = 'primary',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        // Base styles
        'px-6 py-3 rounded-2xl font-medium',
        // Transition (DESIGN-09)
        'transition-all duration-300 ease-out',
        // Hover effects (DESIGN-07)
        'hover:scale-[1.02] hover:shadow-lg',
        // Variants
        variant === 'primary' && 'bg-[var(--primary)] text-background hover:bg-[var(--primary-hover)]',
        variant === 'secondary' && 'glass hover:bg-[var(--surface-elevated)]',
        variant === 'ghost' && 'hover:bg-white/5',
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}
