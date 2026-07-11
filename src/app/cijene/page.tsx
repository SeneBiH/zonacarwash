import type { Metadata } from 'next'
import { Coins, Gift, Timer } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { SectionHeading } from '@/components/section-heading'
import { CtaBanner } from '@/components/cta-banner'
import { PROGRAMS, PRICE_PER_MINUTE, PRICE_UNIT } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Cijene',
  description:
    'Cijena po 100 sekundi, dostupni programi i načini plaćanja u samouslužnoj autopraonici Zona Car Wash Gradačac.',
  openGraph: {
    title: 'Cijene | Zona Car Wash Gradačac',
    description: 'Cijena po 100 sekundi, dostupni programi i načini plaćanja. Samouslužna autopraonica u Gradačcu.',
  },
}

const PAYMENTS = [
  { icon: Coins, label: 'Kovanice' },
]

export default function CijenePage() {
  return (
    <>
      <PageHero
        eyebrow="Cijene"
        title="Jednostavno i pošteno"
        description="Plaćaš samo vrijeme koje koristiš. Bez skrivenih troškova, bez pretplate – dođi, operi i idi."
      />

      <section className="px-4 py-16 sm:px-6 md:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col items-center gap-6 rounded-3xl border border-primary/30 bg-primary/5 px-6 py-12 text-center">
            <span className="grid size-14 place-items-center rounded-2xl bg-primary text-primary-foreground">
              <Timer className="size-7" />
            </span>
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
              Svi programi su uključeni u istu cijenu. Ti biraš koliko
              dugo ćeš prati i koje programe ćeš koristiti.
            </p>
          </div>
        </div>
      </section>

      <section className="px-4 pb-16 sm:px-6 md:pb-24">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Programi"
            title="Dostupni programi"
            description="Kombinuj programe kako želiš – sve po istoj cijeni."
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {PROGRAMS.map(({ icon: Icon, name, description, popular }) => (
              <div
                key={name}
                className="relative flex flex-col gap-4 rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40"
              >
                {popular && (
                  <span className="absolute right-4 top-4 rounded-full bg-primary px-2.5 py-0.5 text-[0.65rem] font-bold uppercase tracking-wider text-primary-foreground">
                    Popularno
                  </span>
                )}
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
              Načini plaćanja
            </h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Automat prima kovanice.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-3">
              {PAYMENTS.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="flex flex-col items-center gap-2 rounded-2xl border border-border bg-card p-5 text-center"
                >
                  <Icon className="size-6 text-primary" />
                  <span className="text-sm font-medium">{label}</span>
                </li>
              ))}
            </ul>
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
              Uskoro nagrađujemo naše vjerne korisnike – svako pranje te
              približava besplatnom pranju. Prati nas za novosti.
            </p>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  )
}
