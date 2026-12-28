import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { PROGRAMS, PRICE_PER_MINUTE, PRICE_UNIT } from '@/lib/data'

export function ProgramsPreview() {
  return (
    <section className="bg-muted/40 px-4 py-16 sm:px-6 md:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <div className="relative order-last aspect-[4/3] overflow-hidden rounded-3xl lg:order-first">
          <Image
            src="/galerija/boksovi-noc.jpg"
            alt="Osvijetljeni boksovi za pranje u autopraonici Zona Car Wash"
            fill
            className="object-cover"
          />
          <div className="absolute bottom-4 left-4 rounded-2xl bg-background/90 px-5 py-3 backdrop-blur-sm">
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Cijena
            </p>
            <p className="text-2xl font-extrabold text-primary">
              {PRICE_PER_MINUTE}
              <span className="text-sm font-medium text-foreground/60"> / {PRICE_UNIT}</span>
            </p>
          </div>
        </div>

        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-primary">
            Programi
          </span>
          <h2 className="mt-4 text-balance text-3xl font-extrabold tracking-tight sm:text-4xl">
            Sve što ti treba za čist auto
          </h2>
          <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
            Biraj između više programa i plaćaj samo vrijeme koje koristiš.
            Jednostavno, brzo i pošteno.
          </p>

          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {PROGRAMS.map((p) => (
              <li key={p.name} className="flex items-center gap-3">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-primary/15 text-primary">
                  <Check className="size-3.5" />
                </span>
                <span className="text-sm font-medium">{p.name}</span>
              </li>
            ))}
          </ul>

          <Button size="lg" className="mt-8 font-semibold" render={<Link href="/cijene" />}>
            Pogledaj sve cijene
            <ArrowRight className="size-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}
