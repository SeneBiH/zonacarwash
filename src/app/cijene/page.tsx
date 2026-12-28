import type { Metadata } from 'next'
import { Gift } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { SectionHeading } from '@/components/section-heading'
import { CtaBanner } from '@/components/cta-banner'
import { COINS, PROGRAMS, PRICE_PER_MINUTE, PRICE_UNIT, VACUUM_PRICES } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Cijene',
  description:
    '1 KM za 100 sekundi pranja, svi programi u istoj cijeni. Cijene usisivača i kovanice koje aparat prima.',
  openGraph: {
    title: 'Cijene | Zona Car Wash Gradačac',
    description: '1 KM za 100 sekundi pranja, svi programi u istoj cijeni. Cijene usisivača i kovanice.',
  },
}

export default function CijenePage() {
  return (
    <>
      <PageHero
        title="Cijene"
        description="Plaćaš vrijeme koje koristiš. Svi programi su u istoj cijeni."
      />

      <section className="px-4 py-16 sm:px-6 md:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col items-center gap-6 rounded-3xl border border-primary/30 bg-primary/5 px-6 py-12 text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">
              Cijena po 100 sekundi
            </p>
            <p className="text-5xl font-extrabold tracking-tight sm:text-6xl">
              {PRICE_PER_MINUTE}
              <span className="text-2xl font-medium text-muted-foreground">
                {' '}
                / {PRICE_UNIT}
              </span>
            </p>
            <p className="max-w-md text-pretty leading-relaxed text-muted-foreground">
              Programe mijenjaš kad hoćeš, a vrijeme teče isto. Kad istekne,
              ubaci još kovanica i nastavi.
            </p>
          </div>
        </div>
      </section>

      <section className="px-4 pb-16 sm:px-6 md:pb-24">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            title="Programi"
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {PROGRAMS.map(({ icon: Icon, name, description }) => (
              <div
                key={name}
                className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-6"
              >
                <div className="grid size-12 place-items-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="size-6" />
                </div>
                <h3 className="text-lg font-bold">{name}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-muted/40 px-4 py-16 sm:px-6 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              Usisivači
            </h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Imamo dva usisivača. Plaćaju se posebno, na samom usisivaču.
            </p>
            <dl className="mt-6 divide-y divide-border border-y border-border">
              {VACUUM_PRICES.map(({ price, time }) => (
                <div key={price} className="flex justify-between gap-6 py-3">
                  <dt className="font-semibold">{price}</dt>
                  <dd className="text-muted-foreground">{time}</dd>
                </div>
              ))}
            </dl>

            <h2 className="mt-12 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Plaćanje
            </h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Aparat u boksu prima kovanice od {COINS}.
            </p>
          </div>

          <div className="flex flex-col justify-center rounded-3xl border border-dashed border-primary/40 bg-primary/5 p-8">
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-xl bg-primary/15 text-primary">
                <Gift className="size-6" />
              </span>
              <span className="rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
                Uskoro
              </span>
            </div>
            <h3 className="mt-5 text-xl font-bold">Program lojalnosti</h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">
              Spremamo nagrade za stalne mušterije. Prati nas na Instagramu ili
              Facebooku za novosti.
            </p>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  )
}
