import type { JSX } from 'react'

const flowStages = [
  {
    title: '1. Contrasena',
    body: 'Usuario escribe texto plano solo por unos instantes.',
  },
  {
    title: '2. Salt unico',
    body: 'Argon2id mezcla salt aleatorio para evitar hashes repetidos.',
  },
  {
    title: '3. Hash irreversible',
    body: 'Salida larga y estable que no sirve para recuperar contrasena.',
  },
  {
    title: '4. Base de datos',
    body: 'Sistema almacena solo hash, algoritmo y fecha.',
  },
]

export const HashExplanation = (): JSX.Element => {
  return (
    <section className="space-y-6">
      <div className="max-w-2xl space-y-3">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-ink/45">
          Flujo educativo
        </p>
        <h2 className="font-display text-3xl text-ink sm:text-4xl">
          Contrasena + salt {'->'} Argon2id {'->'} hash irreversible {'->'} base de datos
        </h2>
        <p className="text-base leading-7 text-ink/65">
          Durante login, backend no descifra nada. Solo pregunta al algoritmo si la contrasena
          ingresada produce coincidencia con hash almacenado.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-4">
        {flowStages.map((stage) => (
          <article
            key={stage.title}
            className="rounded-[1.75rem] border border-ink/10 bg-white/70 p-5 shadow-panel"
          >
            <p className="text-sm font-semibold text-ember">{stage.title}</p>
            <p className="mt-3 text-sm leading-6 text-ink/70">{stage.body}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
