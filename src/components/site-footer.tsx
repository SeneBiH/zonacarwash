import Link from 'next/link'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { FacebookIcon, InstagramIcon } from '@/components/social-icons'
import { Logo } from '@/components/logo'
import { NAV_LINKS, CONTACT } from '@/lib/nav'

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-secondary text-secondary-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-1">
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-secondary-foreground/70">
            Samouslužna autopraonica u Gradačcu, industrijska zona. Operi svoj auto brzo, kvalitetno i po
            pristupačnoj cijeni – kad god ti odgovara. Otvoreno 24/7.
          </p>
          <div className="mt-5 flex items-center gap-3">
            <Link
              href={CONTACT.instagram}
              aria-label="Instagram"
              className="grid size-10 place-items-center rounded-full bg-secondary-foreground/10 transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              <InstagramIcon className="size-5" />
            </Link>
            <Link
              href={CONTACT.facebook}
              aria-label="Facebook"
              className="grid size-10 place-items-center rounded-full bg-secondary-foreground/10 transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              <FacebookIcon className="size-5" />
            </Link>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-primary">
            Navigacija
          </h3>
          <ul className="mt-4 space-y-3 text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-secondary-foreground/70 transition-colors hover:text-secondary-foreground"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-primary">
            Kontakt
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-secondary-foreground/70">
            <li>
              <Link href={CONTACT.phoneHref} className="flex items-center gap-2.5 hover:text-secondary-foreground">
                <Phone className="size-4 shrink-0 text-primary" />
                {CONTACT.phone}
              </Link>
            </li>
            <li>
              <Link href={CONTACT.emailHref} className="flex items-center gap-2.5 hover:text-secondary-foreground">
                <Mail className="size-4 shrink-0 text-primary" />
                {CONTACT.email}
              </Link>
            </li>
            <li className="flex items-center gap-2.5">
              <MapPin className="size-4 shrink-0 text-primary" />
              {CONTACT.address}
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-primary">
            Radno vrijeme
          </h3>
          <div className="mt-4 flex items-start gap-2.5 text-sm text-secondary-foreground/70">
            <Clock className="size-4 shrink-0 text-primary" />
            <div>
              <p className="font-semibold text-secondary-foreground">Otvoreno 24/7</p>
              <p>{CONTACT.hours}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-secondary-foreground/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-secondary-foreground/60 sm:flex-row sm:px-6">
          <p>© {new Date().getFullYear()} Zona Car Wash. Sva prava zadržana.</p>
          <p>Napravljeno s pažnjom za vaš auto.</p>
        </div>
      </div>
    </footer>
  )
}
