import type { Metadata } from 'next'
import { PageHero } from '@/components/page-hero'
import { SectionHeading } from '@/components/section-heading'
import { CtaBanner } from '@/components/cta-banner'

export const metadata: Metadata = {
  title: 'Kako radi',
  description:
    'Preporučeni redoslijed programa u samouslužnoj autopraonici Zona Car Wash Gradačac: pjena, šampon, osmozna voda, vosak.',
  openGraph: {
    title: 'Kako radi | Zona Car Wash Gradačac',
    description: 'Preporučeni redoslijed programa i savjeti za pranje u samouslužnoj autopraonici.',
  },
}

const BEFORE = [
  'Uvezi auto u slobodan boks, ugasi motor i zatvori prozore.',
  'Ubaci kovanice u aparat. Za 1 KM dobiješ 100 sekundi, a vrijeme odmah kreće.',
]

const STEPS = [
  { title: 'Aktivna pjena', text: 'Ostavi 1 do 2 minute i blago isperi četkom.' },
  { title: 'Pranje šamponom', text: 'Temeljno operi pod pritiskom.' },
  { title: 'Ispiranje osmoznom vodom', text: 'Potpuno skini šampon.' },
  { title: 'Vosak', text: 'Nanesi ravnomjerno.' },
  { title: 'Ispiranje osmoznom vodom', text: 'Kratko završno ispiranje nakon voska.' },
]

const DIRTY = ['Ispiranje', 'Pjena', 'Šampon', 'Ispiranje', 'Vosak', 'Ispiranje']

export default function KakoRadiPage() {
  return (
    <>
      <PageHero
        title="Kako oprati auto"
        description="Redoslijed programa koji preporučujemo, i jedna izmjena kad je auto baš prljav."
      />

      <section className="px-4 py-16 sm:px-6 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Prije pranja</h2>
            <ul className="mt-5 space-y-3 leading-relaxed text-muted-foreground">
              {BEFORE.map((item) => (
                <li key={item} className="border-l-2 border-primary pl-4">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              Preporučeni redoslijed
            </h2>
            <ol className="mt-5 divide-y divide-border border-y border-border">
              {STEPS.map(({ title, text }, i) => (
                <li key={i} className="flex gap-5 py-5">
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary font-extrabold text-primary-foreground">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-bold">{title}</h3>
                    <p className="mt-1 text-muted-foreground">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-muted/40 px-4 py-16 sm:px-6 md:py-24">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            align="left"
            title="Kad je auto baš prljav"
            description="Ako ima blata, debele prašine, soli ili pijeska, prvo ga kratko isperi. Ostalo ide istim redom."
          />
          <ol className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-4">
            {DIRTY.map((step, i) => (
              <li key={i} className="flex items-center gap-3">
                <span className="flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-3 font-semibold">
                  <span className="text-primary">{i + 1}</span>
                  {step}
                </span>
                {i < DIRTY.length - 1 && (
                  <span aria-hidden className="text-muted-foreground">
                    →
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 md:py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Zimi</h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground sm:text-lg">
            Voda za šampon je topla, grije je toplotna pumpa. U boksovima je podno grijanje, pa
            možeš prati i kad je napolju hladno.
          </p>
        </div>
      </section>

      <CtaBanner />
    </>
  )
}
