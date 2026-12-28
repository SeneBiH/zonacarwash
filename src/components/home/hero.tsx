import Image from 'next/image'
import Link from 'next/link'
import { Clock, Droplets, MapPin, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <Image
        src="/galerija/praonica-noc.jpg"
        alt="Zona Car Wash – pranje automobila"
        fill
        priority
        className="absolute inset-0 object-cover"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-background via-background/85 to-background/55"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-background/90 to-transparent"
      />

      <div className="relative z-10 mx-auto flex min-h-[calc(100dvh-15rem)] md:min-h-[calc(100dvh-4rem)] max-w-6xl flex-col justify-center px-4 py-20 pb-0 sm:px-6">
        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
          <Droplets className="size-4" />
          Samouslužna autopraonica
        </span>

        <h1 className="mt-6 max-w-3xl text-balance text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
          Tvoj auto zaslužuje{' '}
          <span className="text-primary">savršen sjaj</span>
        </h1>

        <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-foreground/80">
          Zona Car Wash je moderna samouslužna praonica. Ti biraš program,
          ti biraš tempo – mi obezbjeđujemo vrhunsku opremu i čistu vodu.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button
            size="lg"
            className="h-12 px-7 text-base font-semibold"
            render={<Link href="/kako-do-nas" />}
          >
            <MapPin className="size-5" />
            Operi auto danas
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="h-12 border-foreground/20 bg-background/40 px-7 text-base font-semibold backdrop-blur-sm"
            render={<Link href="/cijene" />}
          >
            <Sparkles className="size-5" />
            Pogledaj cijene
          </Button>
        </div>

        <dl className="mt-14 grid max-w-lg grid-cols-3 gap-4">
          {[
            { icon: Clock, value: '24/7', label: 'Otvoreno' },
            { icon: Droplets, value: '5', label: 'Programa' },
            { icon: Sparkles, value: '1 KM', label: '100 sekundi' },
          ].map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex flex-col items-center gap-1 text-center">
              <Icon className="size-5 text-primary" />
              <dd className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                {value}
              </dd>
              <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                {label}
              </dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
