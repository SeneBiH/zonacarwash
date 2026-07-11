import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Clock, MapPin, Navigation, Phone } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { SectionHeading } from '@/components/section-heading'
import { Button } from '@/components/ui/button'
import { CONTACT } from '@/lib/nav'

export const metadata: Metadata = {
  title: 'Kako do nas',
  description:
    'Lokacija, radno vrijeme i navigacija do samouslužne autopraonice Zona Car Wash u Gradačcu.',
}

const MAPS_URL = 'https://maps.app.goo.gl/X25isoMTMhge2ise8'
const MAP_EMBED = 'https://www.google.com/maps?cid=8616730472740420195&output=embed'

export default function KakoDoNasPage() {
  return (
    <>
      <PageHero
        eyebrow="Kako do nas"
        title="Lako nas pronađeš"
        description="Nalazimo se u industrijskoj zoni u Gradačcu s dovoljno prostora. Evo kako do nas i kada smo otvoreni."
      />

      <section className="px-4 py-16 sm:px-6 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div className="overflow-hidden rounded-3xl border border-border">
            <iframe
              title="Mapa lokacije Zona Car Wash"
              src={MAP_EMBED}
              className="h-[320px] w-full sm:h-[440px] lg:h-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="flex flex-col gap-4">
            <div className="rounded-2xl border border-border bg-card p-6">
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-xl bg-primary/10 text-primary">
                  <MapPin className="size-6" />
                </span>
                <h3 className="text-lg font-bold">Adresa</h3>
              </div>
              <p className="mt-3 text-muted-foreground">{CONTACT.address}</p>
            </div>

            <div className="rounded-2xl border border-border bg-card p-6">
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-xl bg-primary/10 text-primary">
                  <Clock className="size-6" />
                </span>
                <h3 className="text-lg font-bold">Radno vrijeme</h3>
              </div>
              <p className="mt-3 font-semibold text-primary">Otvoreno 24/7</p>
              <p className="text-sm text-muted-foreground">{CONTACT.hours}</p>
            </div>

            <div className="rounded-2xl border border-border bg-card p-6">
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-xl bg-primary/10 text-primary">
                  <Phone className="size-6" />
                </span>
                <h3 className="text-lg font-bold">Telefon</h3>
              </div>
              <Link
                href={CONTACT.phoneHref}
                className="mt-3 inline-block text-muted-foreground transition-colors hover:text-primary"
              >
                {CONTACT.phone}
              </Link>
            </div>

            <Button size="lg" className="mt-2 font-semibold" render={
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
              />
            }>
              <Navigation className="size-5" />
              Pokreni navigaciju
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-muted/40 px-4 py-16 sm:px-6 md:py-24">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Prepoznaj nas"
            title="Ovako izgleda naša praonica"
            description="Da nas lakše prepoznaš kada dođeš."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src="/carwash-exterior.jpg"
                alt="Vanjski izgled autopraonice Zona Car Wash"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src="/carwash-exterior.jpg"
                alt="Boks za pranje u autopraonici Zona Car Wash"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
