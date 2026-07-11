import type { Metadata } from 'next'
import {
  Car,
  Coins,
  SprayCan,
  Waves,
  Droplets,
  Sparkles,
  Lightbulb,
} from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { SectionHeading } from '@/components/section-heading'
import { CtaBanner } from '@/components/cta-banner'

export const metadata: Metadata = {
  title: 'Kako radi',
  description:
    'Vodič kroz samouslužno pranje u Zona Car Wash Gradačac – 6 jednostavnih koraka uz savjete za najbolji rezultat.',
  openGraph: {
    title: 'Kako radi | Zona Car Wash Gradačac',
    description: 'Vodič kroz samouslužno pranje u 6 jednostavnih koraka uz savjete za najbolji rezultat.',
  },
}

const STEPS = [
  {
    icon: Car,
    title: 'Parkiraj u boks',
    text: 'Uvezi auto u slobodan boks i ugasi motor. Zatvori prozore i skini antenu.',
  },
  {
    icon: Coins,
    title: 'Ubaci žeton ili novac',
    text: 'Aktiviraj automat kovanicom ili novčanicom. Vrijeme počinje odbrojavati.',
  },
  {
    icon: SprayCan,
    title: 'Nanesi aktivnu pjenu',
    text: 'Prekrij cijeli auto pjenom i ostavi je da djeluje 1–2 minute na prljavštinu.',
  },
  {
    icon: Waves,
    title: 'Operi šamponom',
    text: 'Sa šamponom nježno operi lak kružnim pokretima, odozgo prema dole.',
  },
  {
    icon: Droplets,
    title: 'Ispiranje osmoznom vodom',
    text: 'Osmozna voda za završno ispiranje – auto se suši bez tragova i mrlja.',
  },
  {
    icon: Sparkles,
    title: 'Vosak',
    text: 'Nanesi vosak za visoki sjaj i zaštitu boje od vremenskih uvjeta.',
  },
]

const TIPS = [
  'Prvo počni s aktivnom pjenom da omekšaš prljavštinu – nikad ne peri suho.',
  'Peri odozgo prema dole kako prljavština ne bi curila na već oprane dijelove.',
  'Za završetak uvijek koristi osmoznu vodu – sprječava mrlje od kapljica.',
  'Ne peri auto na direktnom suncu ako je karoserija jako zagrijana.',
]

export default function KakoRadiPage() {
  return (
    <>
      <PageHero
        eyebrow="Kako radi"
        title="Pranje u 6 koraka"
        description="Samouslužno pranje je jednostavno. Prati ove korake i tvoj auto će blistati za par minuta."
      />

      <section className="px-4 py-16 sm:px-6 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {STEPS.map(({ icon: Icon, title, text }, i) => (
              <div
                key={title}
                className="group relative flex flex-col gap-4 rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40"
              >
                <div className="flex items-center justify-between">
                  <div className="grid size-12 place-items-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="size-6" />
                  </div>
                  <span className="text-4xl font-extrabold text-primary/20">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="text-lg font-bold">{title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-muted/40 px-4 py-16 sm:px-6 md:py-24">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Redoslijed"
            title="Kojim programom početi?"
            description="Za najbolji rezultat prati ovaj redoslijed programa."
          />
          <ol className="mx-auto mt-10 flex max-w-3xl flex-col gap-3">
            {[
              'Aktivna pjena – omekšava prljavštinu',
              'Pranje šamponom – mikroprah sa toplom vodom',
              'Ispiranje – osmozna voda bez tragova',
              'Vosak – visoki sjaj i zaštita boje',
            ].map((item, i) => (
              <li
                key={item}
                className="flex items-center gap-4 rounded-2xl border border-border bg-card px-5 py-4"
              >
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                  {i + 1}
                </span>
                <span className="font-medium">{item}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 md:py-24">
        <div className="mx-auto max-w-4xl rounded-3xl border border-primary/30 bg-primary/5 p-8 sm:p-10">
          <div className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-xl bg-primary text-primary-foreground">
              <Lightbulb className="size-6" />
            </span>
            <h2 className="text-2xl font-extrabold tracking-tight">
              Savjeti za najbolje pranje
            </h2>
          </div>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {TIPS.map((tip) => (
              <li key={tip} className="flex gap-3">
                <Sparkles className="mt-0.5 size-5 shrink-0 text-primary" />
                <span className="text-sm leading-relaxed text-foreground/90">
                  {tip}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBanner />
    </>
  )
}
