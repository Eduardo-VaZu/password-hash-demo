import type { HTMLAttributes, JSX, PropsWithChildren } from 'react'

type PanelProps = PropsWithChildren<HTMLAttributes<HTMLDivElement>>

export const Panel = ({ children, className = '', ...props }: PanelProps): JSX.Element => {
  return (
    <section
      className={[
        'rounded-[2rem] border border-ink/10 bg-white/80 p-6 shadow-panel backdrop-blur',
        'sm:p-8',
        className,
      ].join(' ')}
      {...props}
    >
      {children}
    </section>
  )
}
