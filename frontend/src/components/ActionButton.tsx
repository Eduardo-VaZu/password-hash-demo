import type { ButtonHTMLAttributes, JSX } from 'react'

type ActionButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  isLoading?: boolean
  variant?: 'primary' | 'secondary'
}

export const ActionButton = ({
  children,
  className = '',
  disabled,
  isLoading = false,
  variant = 'primary',
  ...props
}: ActionButtonProps): JSX.Element => {
  const variantClasses =
    variant === 'primary'
      ? 'bg-ember text-white hover:bg-ember/90'
      : 'border border-ink/10 bg-white/70 text-ink hover:bg-white'

  return (
    <button
      className={[
        'inline-flex h-12 items-center justify-center rounded-2xl px-5 text-sm font-semibold',
        'transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember/30',
        'disabled:cursor-not-allowed disabled:opacity-55',
        variantClasses,
        className,
      ].join(' ')}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? 'Procesando...' : children}
    </button>
  )
}
