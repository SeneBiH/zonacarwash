import Link from 'next/link'
import { MapPin } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { CONTACT } from '@/lib/nav'

export function CtaBanner() {
  return (
    <section className="px-4 py-16 sm:px-6 md:py-24">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 rounded-3xl bg-secondary px-6 py-12 text-secondary-foreground sm:px-10 md:flex-row md:items-center md:justify-between md:py-14">
        <div>
          <h2 className="text-balance text-3xl font-extrabold tracking-tight sm:text-4xl">
            Otvoreno 0 do 24h, svaki dan
          </h2>
          <p className="mt-3 text-secondary-foreground/70 sm:text-lg">{CONTACT.address}</p>
        </div>
        <Button size="lg" className="shrink-0 font-semibold" render={<Link href="/kako-do-nas" />}>
          <MapPin className="size-4" />
          Kako do nas
        </Button>
      </div>
    </section>
  )
}
