import Image from 'next/image'
import Link from 'next/link'
import { MapPin } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <Image
        src="/galerija/praonica-noc.jpg"
        alt="Autopraonica Zona Car Wash noću"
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
        <h1 className="max-w-3xl text-balance text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
          Samouslužna autopraonica{' '}
          <span className="text-primary">u Gradačcu</span>
        </h1>

        <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-foreground/80">
          Tri boksa, topla voda za šampon i osmozna voda za ispiranje.
          Otvoreno 0 do 24h, svaki dan.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button
            size="lg"
            className="h-12 px-7 text-base font-semibold"
            render={<Link href="/kako-do-nas" />}
          >
            <MapPin className="size-5" />
            Kako do nas
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="h-12 border-foreground/20 bg-background/40 px-7 text-base font-semibold backdrop-blur-sm"
            render={<Link href="/cijene" />}
          >
            Cijene
          </Button>
        </div>

        <dl className="mt-14 grid max-w-lg grid-cols-3 gap-4">
          {[
            { value: '3', label: 'Boksa' },
            { value: '0–24h', label: 'Svaki dan' },
            { value: '1 KM', label: '100 sekundi' },
          ].map(({ value, label }) => (
            <div key={label} className="flex flex-col-reverse gap-1">
              <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                {label}
              </dt>
              <dd className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
