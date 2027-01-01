'use client'

// Stranice se prave unaprijed (static), pa bi godina iz servera ostala ona iz builda.
// Ovdje se računa u browseru posjetioca.
export function CurrentYear() {
  return <span suppressHydrationWarning>{new Date().getFullYear()}</span>
}
