import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { ThemeProvider } from '@/components/theme-provider'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import './globals.css'

const geistSans = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

export const metadata: Metadata = {
  metadataBase: new URL('https://zonacarwash.ba'),
  title: {
    default: 'Zona Car Wash – Samouslužna autopraonica Gradačac',
    template: '%s | Zona Car Wash Gradačac',
  },
  description:
    'Samouslužna autopraonica u industrijskoj zoni u Gradačcu. Tri boksa, topla voda i osmozna voda. 1 KM za 100 sekundi, otvoreno 0 do 24h.',
  keywords: [
    'autopraonica Gradačac',
    'samouslužna praonica Gradačac',
    'car wash Gradačac',
    'pranje auta Gradačac',
    'Zona Car Wash',
    'samouslužna autopraonica',
    'autopraonica industrijska zona',
    '24/7 autopraonica',
    'autopraonica',
    'pranje auta',
    'samouslužna praonica',
  ],
  robots: {
    index: true,
    follow: true,
    'max-snippet': -1,
    'max-image-preview': 'large',
    'max-video-preview': -1,
  },
  openGraph: {
    type: 'website',
    locale: 'bs_BA',
    url: 'https://zonacarwash.ba',
    siteName: 'Zona Car Wash',
    title: 'Zona Car Wash – Samouslužna autopraonica Gradačac',
    description:
      'Samouslužna autopraonica u industrijskoj zoni u Gradačcu. Tri boksa, 1 KM za 100 sekundi, otvoreno 0 do 24h.',
    images: [
      {
        url: '/carwash-exterior.jpg',
        width: 1672,
        height: 941,
        alt: 'Zona Car Wash – samouslužna autopraonica Gradačac',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Zona Car Wash – Samouslužna autopraonica Gradačac',
    description:
      'Samouslužna autopraonica u Gradačcu. Otvoreno 24/7.',
    images: ['/carwash-exterior.jpg'],
  },
  icons: {
    icon: [
      { url: '/icon.png?v=2', type: 'image/png', sizes: '512x512' },
      { url: '/icon-32x32.png?v=2', type: 'image/png', sizes: '32x32' },
      { url: '/icon-192x192.png?v=2', type: 'image/png', sizes: '192x192' },
    ],
    apple: '/apple-touch-icon.png?v=2',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fafafa' },
    { media: '(prefers-color-scheme: dark)', color: '#2b2e33' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="bs"
      className={`bg-background ${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              '@id': 'https://zonacarwash.ba',
              name: 'Zona Car Wash',
              alternateName: 'Zona Car Wash Gradačac',
              description: 'Samouslužna autopraonica u industrijskoj zoni u Gradačcu. Tri boksa, otvoreno 0 do 24h. Aktivna pjena, topli šampon, osmozna voda i vosak.',
              url: 'https://zonacarwash.ba',
              email: 'info@zonacarwash.ba',
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'Industrijska zona, Sarajevska bb',
                addressLocality: 'Gradačac',
                postalCode: '76250',
                addressRegion: 'Tuzlanski kanton',
                addressCountry: 'BA',
              },
              geo: {
                '@type': 'GeoCoordinates',
                latitude: 44.9049,
                longitude: 18.4345,
              },
              areaServed: {
                '@type': 'City',
                name: 'Gradačac',
              },
              openingHoursSpecification: {
                '@type': 'OpeningHoursSpecification',
                dayOfWeek: [
                  'Monday', 'Tuesday', 'Wednesday', 'Thursday',
                  'Friday', 'Saturday', 'Sunday',
                ],
                opens: '00:00',
                closes: '23:59',
              },
              image: 'https://zonacarwash.ba/carwash-exterior.jpg',
              priceRange: '1 KM / 100 sekundi',
              currenciesAccepted: 'BAM',
              paymentAccepted: 'Kovanice',
              sameAs: [
                'https://instagram.com/zonacarwash.ba',
                'https://facebook.com/share/1BR8LqKD8R/?mibextid=wwXlfr',
              ],
            }),
          }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <div className="flex min-h-dvh flex-col">
            <SiteHeader />
            <main className="flex-1">{children}</main>
            <SiteFooter />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
