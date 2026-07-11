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
    default: 'Zona Car Wash – Samouslužna autopraonica',
    template: '%s | Zona Car Wash',
  },
  description:
    'Zona Car Wash – moderna samouslužna autopraonica. Operi auto brzo, kvalitetno i po pristupačnoj cijeni. Otvoreno 24/7.',
  keywords: [
    'autopraonica',
    'samouslužna praonica',
    'car wash',
    'pranje auta',
    'Zona Car Wash',
    'samouslužna autopraonica',
    '24/7 autopraonica',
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
    title: 'Zona Car Wash – Samouslužna autopraonica',
    description:
      'Moderna samouslužna autopraonica. Operi auto brzo, kvalitetno i po pristupačnoj cijeni. Otvoreno 24/7.',
    images: [
      {
        url: '/carwash-exterior.jpg',
        width: 1672,
        height: 941,
        alt: 'Zona Car Wash – samouslužna autopraonica',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Zona Car Wash – Samouslužna autopraonica',
    description:
      'Moderna samouslužna autopraonica. Otvoreno 24/7.',
    images: ['/carwash-exterior.jpg'],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '32x32' },
      { url: '/icon-32x32.png', type: 'image/png', sizes: '32x32' },
      { url: '/icon-192x192.png', type: 'image/png', sizes: '192x192' },
    ],
    apple: '/apple-icon.png',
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
              description: 'Moderna samouslužna autopraonica. Otvoreno 24/7.',
              url: 'https://zonacarwash.ba',
              telephone: '+38762411478',
              email: 'info@zonacarwash.ba',
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'Sarajevska bb',
                addressLocality: 'Gradačac',
                postalCode: '76250',
                addressCountry: 'BA',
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
