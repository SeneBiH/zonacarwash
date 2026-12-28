import { COINS } from '@/lib/data'

const FACTS = [
  { label: 'Boksova', value: '3' },
  { label: 'Usisivača', value: '2' },
  { label: 'Cijena', value: '1 KM = 100 sekundi' },
  { label: 'Kovanice', value: COINS },
]

export function Features() {
  return (
    <section className="px-4 py-16 sm:px-6 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="text-balance text-3xl font-extrabold tracking-tight sm:text-4xl">
            Praonica u industrijskoj zoni
          </h2>
          <div className="mt-5 space-y-4 text-pretty leading-relaxed text-muted-foreground sm:text-lg">
            <p>
              Tri boksa sa istom opremom: aktivna pjena, šampon, osmozna voda i vosak. Ne trebaš
              termin. Uvezeš auto u slobodan boks, ubaciš kovanice i pereš.
            </p>
            <p>
              Vodu za šampon grije toplotna pumpa, a zimi je u boksovima uključeno podno grijanje.
            </p>
          </div>
        </div>

        <dl className="divide-y divide-border self-start border-y border-border">
          {FACTS.map(({ label, value }) => (
            <div key={label} className="flex items-baseline justify-between gap-6 py-4">
              <dt className="text-muted-foreground">{label}</dt>
              <dd className="text-right font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
