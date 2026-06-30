import type { InputHTMLAttributes, JSX } from 'react'

type FieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string
  helperText?: string
}

export const Field = ({ label, helperText, id, className = '', ...props }: FieldProps): JSX.Element => {
  const inputId = id ?? props.name

  return (
    <label className="block space-y-2" htmlFor={inputId}>
      <span className="text-sm font-medium text-ink">{label}</span>
      <input
        id={inputId}
        className={[
          'h-12 w-full rounded-2xl border border-ink/10 bg-sand/70 px-4 text-sm text-ink',
          'placeholder:text-ink/40 focus:border-ember/40 focus:outline-none focus:ring-2 focus:ring-ember/20',
          'disabled:cursor-not-allowed disabled:opacity-60',
          className,
        ].join(' ')}
        {...props}
      />
      {helperText ? <span className="block text-sm text-ink/55">{helperText}</span> : null}
    </label>
  )
}
