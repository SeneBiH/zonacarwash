'use client'

import { useState } from 'react'
import { CheckCircle2, Send, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || ''

export function ContactForm() {
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const form = e.currentTarget
    const formData = new FormData(form)
    formData.append('access_key', WEB3FORMS_KEY)
    formData.append('subject', 'Nova poruka sa Zona Car Wash web stranice')
    formData.append('from_name', 'Zona Car Wash Website')

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      })
      const data = await res.json()

      if (data.success) {
        setSent(true)
        form.reset()
      } else {
        setError('Greška pri slanju. Pokušaj ponovo.')
      }
    } catch {
      setError('Greška pri slanju. Provjeri internet konekciju.')
    } finally {
      setLoading(false)
    }
  }

  if (sent) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-3xl border border-primary/30 bg-primary/5 p-10 text-center">
        <span className="grid size-14 place-items-center rounded-full bg-primary text-primary-foreground">
          <CheckCircle2 className="size-7" />
        </span>
        <h3 className="text-xl font-bold">Poruka poslana!</h3>
        <p className="max-w-sm text-muted-foreground">
          Hvala na poruci. Javit ćemo ti se u najkraćem mogućem roku.
        </p>
        <Button variant="outline" onClick={() => setSent(false)}>
          Pošalji novu poruku
        </Button>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-5 rounded-3xl border border-border bg-card p-6 sm:p-8"
    >
      <input type="hidden" name="botcheck" />

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="name">Ime i prezime</Label>
          <Input id="name" name="name" placeholder="Vaše ime" required />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="phone">Telefon</Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            placeholder="+387 ..."
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          name="email"
          type="email"
          placeholder="vas@email.com"
          required
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="message">Poruka</Label>
        <Textarea
          id="message"
          name="message"
          placeholder="Kako vam možemo pomoći?"
          rows={5}
          required
        />
      </div>

      {error && (
        <p className="text-sm text-destructive">{error}</p>
      )}

      <Button type="submit" size="lg" className="font-semibold" disabled={loading}>
        {loading ? (
          <Loader2 className="size-4 animate-spin" />
        ) : (
          <Send className="size-4" />
        )}
        {loading ? 'Šaljem...' : 'Pošalji poruku'}
      </Button>
    </form>
  )
}
