'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Menu, Phone, X } from 'lucide-react'
import { Logo } from '@/components/logo'
import { ThemeToggle } from '@/components/theme-toggle'
import { Button } from '@/components/ui/button'
import { NAV_LINKS, CONTACT } from '@/lib/nav'
import { cn } from '@/lib/utils'

function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  if (!mounted || !open) return null

  return createPortal(
    <div
      className="fixed left-0 right-0 top-16 z-[9999] rounded-b-2xl shadow-lg md:hidden"
      style={{ backgroundColor: '#2b2e33' }}
    >
      <nav
        className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-6"
        aria-label="Mobilna navigacija"
      >
        {NAV_LINKS.map((link) => {
          const active = pathname === link.href
          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
              className={cn(
                'rounded-lg px-4 py-3 text-lg font-semibold transition-colors',
                active
                  ? 'bg-primary/20 text-primary'
                  : 'text-white/80 hover:bg-white/10',
              )}
            >
              {link.label}
            </Link>
          )
        })}
        <Button
          size="lg"
          className="mt-4 font-semibold"
          render={<Link href={CONTACT.phoneHref} onClick={onClose} />}
        >
          <Phone className="size-4" />
          {CONTACT.phone}
        </Button>
      </nav>
    </div>,
    document.body
  )
}

export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-[9999] w-full border-b transition-colors',
          scrolled
            ? 'border-border bg-background/85 backdrop-blur-md'
            : 'border-transparent bg-background/40 backdrop-blur-sm',
        )}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <Logo />

          <nav className="hidden items-center gap-1 md:flex" aria-label="Glavna navigacija">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'relative rounded-md px-3 py-2 text-sm font-medium transition-colors',
                    active
                      ? 'text-primary'
                      : 'text-foreground/70 hover:text-foreground',
                  )}
                >
                  {link.label}
                  {active && (
                    <span className="absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-primary" />
                  )}
                </Link>
              )
            })}
          </nav>

          <div className="flex items-center gap-1.5">
            <ThemeToggle />
            <Button
              size="sm"
              className="hidden font-semibold sm:inline-flex"
              render={<Link href={CONTACT.phoneHref} />}
            >
              <Phone className="size-4" />
              Nazovi
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="cursor-pointer md:hidden"
              aria-label="Otvori meni"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-6" /> : <Menu className="size-6" />}
            </Button>
          </div>
        </div>
      </header>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  )
}
