'use client'

import { Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  const isDark = mounted ? resolvedTheme === 'dark' : true

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label={
        !mounted
          ? 'Promijeni način prikaza'
          : isDark
            ? 'Prebaci na svijetli način'
            : 'Prebaci na tamni način'
      }
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className="cursor-pointer text-current"
    >
      {mounted ? (
        isDark ? <Sun className="size-5" /> : <Moon className="size-5" />
      ) : (
        <Sun className="size-5" />
      )}
    </Button>
  )
}
