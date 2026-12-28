import type { Metadata } from 'next'
import Link from 'next/link'
import { Mail, MapPin } from 'lucide-react'
import { FacebookIcon, InstagramIcon } from '@/components/social-icons'
import { PageHero } from '@/components/page-hero'
import { SectionHeading } from '@/components/section-heading'
import { ContactForm } from '@/components/contact-form'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { CONTACT } from '@/lib/nav'
import { COINS } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Kontakt',
  description:
    'Kontakt autopraonice Zona Car Wash Gradačac: email, društvene mreže i česta pitanja.',
  openGraph: {
    title: 'Kontakt | Zona Car Wash Gradačac',
    description: 'Email, društvene mreže i česta pitanja.',
  },
}

const FAQ = [
  {
    q: 'Trebam li rezervisati termin?',
    a: 'Ne. Otvoreni smo 0 do 24h, svaki dan. Uvezi auto u slobodan boks.',
  },
  {
    q: 'Kako se plaća pranje?',
    a: `Kovanicama, u aparatu u boksu. Prima ${COINS}.`,
  },
  {
    q: 'Koliko traje jedno pranje?',
    a: 'U prosjeku 5 do 10 minuta, ovisno o veličini i prljavosti vozila. Plaćaš 1 KM za 100 sekundi.',
  },
  {
    q: 'Mogu li oprati i unutrašnjost?',
    a: 'Da, imamo dva usisivača. 1 KM je 5 minuta, a 2 KM 10 minuta.',
  },
  {
    q: 'Ostaju li mrlje od vode?',
    a: 'Za završno ispiranje je osmozna voda, koja ne ostavlja mrlje kad se auto osuši.',
  },
  {
    q: 'Može li se prati zimi?',
    a: 'Da. Voda za šampon je topla, a u boksovima je podno grijanje.',
  },
]

const CONTACT_CARDS = [
  { icon: Mail, label: 'Email', value: CONTACT.email, href: CONTACT.emailHref },
  { icon: MapPin, label: 'Adresa', value: CONTACT.address, href: '/kako-do-nas' },
]

export default function KontaktPage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <PageHero
        title="Kontakt"
        description="Imaš pitanje ili prijedlog? Pošalji poruku ili piši na email."
      />

      <section className="px-4 py-16 sm:px-6 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div className="flex flex-col gap-4">
            {CONTACT_CARDS.map(({ icon: Icon, label, value, href }) => (
              <Link
                key={label}
                href={href}
                className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/40"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="size-6" />
                </span>
                <span className="flex flex-col">
                  <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    {label}
                  </span>
                  <span className="font-semibold">{value}</span>
                </span>
              </Link>
            ))}

            <div className="rounded-2xl border border-border bg-card p-5">
              <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Društvene mreže
              </span>
              <div className="mt-3 flex gap-3">
                <Link
                  href={CONTACT.instagram}
                  aria-label="Instagram"
                  className="grid size-11 place-items-center rounded-xl bg-muted transition-colors hover:bg-primary hover:text-primary-foreground"
                >
                  <InstagramIcon className="size-5" />
                </Link>
                <Link
                  href={CONTACT.facebook}
                  aria-label="Facebook"
                  className="grid size-11 place-items-center rounded-xl bg-muted transition-colors hover:bg-primary hover:text-primary-foreground"
                >
                  <FacebookIcon className="size-5" />
                </Link>
              </div>
            </div>
          </div>

          <ContactForm />
        </div>
      </section>

      <section className="bg-muted/40 px-4 py-16 sm:px-6 md:py-24">
        <div className="mx-auto max-w-3xl">
          <SectionHeading
            title="Česta pitanja"
          />
          <Accordion className="mt-10 rounded-2xl border border-border bg-card px-5">
            {FAQ.map((item, i) => (
              <AccordionItem key={item.q} value={`item-${i}`}>
                <AccordionTrigger className="cursor-pointer py-5 text-base font-semibold">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  <p>{item.a}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </>
  )
}
