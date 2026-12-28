import { Droplets, SprayCan, Sparkles, Wind, Waves } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export type Program = {
  icon: LucideIcon
  name: string
  description: string
}

export const PRICE_PER_MINUTE = '1,00 KM'
export const PRICE_UNIT = '100 sekundi'

export const COINS = '0,10, 0,20 i 0,50 KM te 1, 2 i 5 KM'

export const VACUUM_PRICES = [
  { price: '0,50 KM', time: '1 minuta' },
  { price: '1 KM', time: '5 minuta' },
  { price: '2 KM', time: '10 minuta' },
]

export const PROGRAMS: Program[] = [
  {
    icon: SprayCan,
    name: 'Aktivna pjena',
    description: 'Nanesi je na cijeli auto i ostavi 1 do 2 minute da omekša prljavštinu.',
  },
  {
    icon: Waves,
    name: 'Pranje šamponom',
    description: 'Topla voda sa šamponom pod pritiskom. Vodu grije toplotna pumpa.',
  },
  {
    icon: Droplets,
    name: 'Ispiranje',
    description: 'Osmozna voda. Skida šampon i ne ostavlja mrlje kad se auto osuši.',
  },
  {
    icon: Sparkles,
    name: 'Vosak',
    description: 'Nanesi ga ravnomjerno po cijelom autu, pa kratko isperi osmoznom vodom.',
  },
  {
    icon: Wind,
    name: 'Usisavanje',
    description: 'Dva usisivača za unutrašnjost, tepihe i sjedišta. Plaćaju se posebno.',
  },
]

export type Review = {
  name: string
  text: string
}

// Prave recenzije sa Google profila, prepisane kako su napisane.
export const REVIEWS: Review[] = [
  { name: 'Tarik000', text: 'Najbolja praona u gradu' },
  { name: 'Mejz', text: 'Odlicna praona na pristupacnom mjestu' },
  { name: 'Eldin Osmanović', text: 'Vrhunska praona' },
  { name: 'Edin Mujdanović', text: 'Sapire grijehe!' },
]

export const GOOGLE_RATING = '5,0'
export const GOOGLE_REVIEW_COUNT = 18
export const GOOGLE_MAPS_URL = 'https://maps.app.goo.gl/X25isoMTMhge2ise8'
