import Link from 'next/link'
import { MapPin, Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { CONTACT } from '@/lib/nav'

export function CtaBanner() {
  return (
    <section className="px-4 py-16 sm:px-6 md:py-24">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl bg-secondary text-secondary-foreground">
        <div className="relative flex flex-col items-center gap-6 px-6 py-14 text-center sm:px-10 md:py-20">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-primary/25 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-24 -left-24 size-72 rounded-full bg-primary/15 blur-3xl"
          />
          <h2 className="relative text-balance text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">
            Operi auto <span className="text-primary">danas</span>
          </h2>
          <p className="relative max-w-xl text-pretty text-secondary-foreground/70 sm:text-lg">
            Dođi u Zona Car Wash i vrati sjaj svom autu za par minuta. Otvoreno
            24 sata, svaki dan.
          </p>
          <div className="relative flex flex-col gap-3 sm:flex-row">
            <Button size="lg" className="font-semibold" render={<Link href="/kako-do-nas" />}>
              <MapPin className="size-4" />
              Kako do nas
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-secondary-foreground/25 bg-transparent font-semibold text-secondary-foreground hover:bg-secondary-foreground/10 hover:text-secondary-foreground"
              render={<Link href={CONTACT.phoneHref} />}
            >
              <Phone className="size-4" />
              {CONTACT.phone}
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
