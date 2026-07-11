import Link from 'next/link'
import Image from 'next/image'
import { cn } from '@/lib/utils'

export function Logo({
  className,
  onNavigate,
}: {
  className?: string
  onNavigate?: () => void
}) {
  return (
    <Link
      href="/"
      onClick={onNavigate}
      className={cn('group flex items-center gap-2.5', className)}
      aria-label="Zona Car Wash – početna"
    >
      <Image
        src="/logo.png"
        alt="Zona Car Wash"
        width={44}
        height={48}
        className="h-11 w-auto transition-transform group-hover:scale-105"
      />
      <span className="flex flex-col leading-none">
        <span className="text-lg font-extrabold tracking-tight">
          ZONA
        </span>
        <span className="text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-primary">
          Car Wash
        </span>
      </span>
    </Link>
  )
}
