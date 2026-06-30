import type { JSX, ReactNode } from 'react'

type StatusBannerProps = {
  children: ReactNode
  tone?: 'info' | 'success' | 'error'
}

const toneClasses: Record<NonNullable<StatusBannerProps['tone']>, string> = {
  info: 'border-clay/25 bg-clay/10 text-ink',
  success: 'border-moss/25 bg-moss/15 text-ink',
  error: 'border-ember/20 bg-ember/10 text-ink',
}

export const StatusBanner = ({
  children,
  tone = 'info',
}: StatusBannerProps): JSX.Element => {
  return (
    <div className={['rounded-2xl border px-4 py-3 text-sm leading-6', toneClasses[tone]].join(' ')}>
      {children}
    </div>
  )
}
