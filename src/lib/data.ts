import {
  Droplets,
  SprayCan,
  Sparkles,
  Wind,
  Waves,
  Brush,
  CircleDot,
  Car,
  Clock,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export type Program = {
  icon: LucideIcon
  name: string
  description: string
  popular?: boolean
}

export const PRICE_PER_MINUTE = '1,00 KM'
export const PRICE_UNIT = '100 sekundi'

export const PROGRAMS: Program[] = [
  {
    icon: SprayCan,
    name: 'Aktivna pjena',
    description: 'Gusta pjena koja otapa prljavštinu i masnoću bez oštećenja laka.',
  },
  {
    icon: Waves,
    name: 'Pranje šamponom',
    description: 'Pjenasta četka sa šamponom za nježno i temeljito pranje.',
    popular: true,
  },
  {
    icon: Droplets,
    name: 'Ispiranje pod pritiskom',
    description: 'Snažan mlaz vode koji uklanja pjenu i zaostalu prljavštinu.',
  },
  {
    icon: Sparkles,
    name: 'Vosak i sjaj',
    description: 'Zaštitni vosak koji daje sjaj i štiti lak od vremenskih uvjeta.',
  },
  {
    icon: CircleDot,
    name: 'Osmoza / demineralizovana voda',
    description: 'Završno ispiranje bez tragova i mrlja – auto se suši bez fleka.',
  },
  {
    icon: Wind,
    name: 'Usisavanje',
    description: 'Snažan usisivač za unutrašnjost, tepihe i sjedišta.',
  },
]

export type Feature = {
  icon: LucideIcon
  title: string
  description: string
}

export const FEATURES: Feature[] = [
  {
    icon: Car,
    title: 'Ti si glavni',
    description:
      'Samouslužno pranje – ti odlučuješ koji program i koliko dugo. Bez čekanja i bez termina.',
  },
  {
    icon: Sparkles,
    title: 'Profesionalna oprema',
    description:
      'Kvalitetni uređaji, provjereni preparati i osmoza voda za savršen rezultat bez tragova.',
  },
  {
    icon: Clock,
    title: 'Otvoreno 24/7',
    description:
      'Dođi kad god ti odgovara – danju ili noću, radnim danom ili vikendom.',
  },
  {
    icon: Brush,
    title: 'Čisto i uredno',
    description:
      'Održavani boksovi, uredan prostor i sve što ti treba na jednom mjestu.',
  },
]

export type Review = {
  name: string
  text: string
  rating: number
}

export const REVIEWS: Review[] = [
  {
    name: 'Adnan H.',
    rating: 5,
    text: 'Najbolja samouslužna praonica u gradu. Oprema uvijek radi, pjena odlična, a auto blista.',
  },
  {
    name: 'Enes S.',
    rating: 5,
    text: 'Super brzo i jeftino. Volim što mogu doći navečer poslije posla. Preporučujem svima.',
  },
  {
    name: 'John D.',
    rating: 5,
    text: 'Osmoza voda je game changer – nema više mrlja na laku. Uredno i profesionalno.',
  },
]
