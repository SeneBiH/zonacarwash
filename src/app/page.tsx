import { Hero } from '@/components/home/hero'
import { Features } from '@/components/home/features'
import { ProgramsPreview } from '@/components/home/programs-preview'
import { Reviews } from '@/components/home/reviews'
import { CtaBanner } from '@/components/cta-banner'

export default function HomePage() {
  return (
    <>
      <Hero />
      <Features />
      <ProgramsPreview />
      <Reviews />
      <CtaBanner />
    </>
  )
}
