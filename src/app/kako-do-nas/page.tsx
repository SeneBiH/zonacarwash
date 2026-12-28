import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Clock, MapPin, Navigation } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { SectionHeading } from '@/components/section-heading'
import { Button } from '@/components/ui/button'
import { CONTACT } from '@/lib/nav'

export const metadata: Metadata = {
  title: 'Kako do nas',
  description:
    'Lokacija, radno vrijeme i navigacija do samouslužne autopraonice Zona Car Wash u Gradačcu.',
  openGraph: {
    title: 'Kako do nas | Zona Car Wash Gradačac',
    description: 'Lokacija, radno vrijeme i navigacija do samouslužne autopraonice u Gradačcu, industrijska zona.',
  },
}

const MAPS_URL = 'https://maps.app.goo.gl/X25isoMTMhge2ise8'
const MAP_EMBED = 'https://www.google.com/maps?cid=8616730472740420195&output=embed'

const PHOTOS = [
  { src: '/galerija/praonica-noc.jpg', alt: 'Autopraonica Zona Car Wash noću, pogled sa ulaza' },
  { src: '/carwash-exterior.jpg', alt: 'Autopraonica Zona Car Wash po danu, tri boksa za pranje' },
  { src: '/galerija/boksovi-noc.jpg', alt: 'Osvijetljeni boksovi za pranje u autopraonici Zona Car Wash' },
  { src: '/galerija/usisivac.jpg', alt: 'Usisivač u autopraonici Zona Car Wash', position: 'object-bottom' },
]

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
          <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
            <video
              className="col-span-2 mx-auto aspect-[9/16] w-full max-w-sm rounded-2xl bg-black object-cover lg:col-span-1 lg:row-span-2 lg:max-w-none"
              src="/galerija/zona-car-wash.mp4"
              poster="/galerija/video-poster.jpg"
              aria-label="Video autopraonice Zona Car Wash"
              controls
              playsInline
              preload="none"
            />
            {PHOTOS.map(({ src, alt, position }) => (
              <div
                key={src}
                className="relative aspect-square overflow-hidden rounded-2xl lg:aspect-auto"
              >
                <Image
                  src={src}
                  alt={alt}
                  fill
                  sizes="(min-width: 1152px) 370px, (min-width: 1024px) 33vw, 50vw"
                  className={`object-cover ${position ?? ''}`}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
