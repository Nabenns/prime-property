import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
  display: 'swap',
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
  display: 'swap',
})

const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000'

export const metadata: Metadata = {
  metadataBase: new URL(APP_URL),
  title: {
    default: 'Prime Property — Ruko & Villa Premium di Medan',
    template: '%s | Prime Property',
  },
  description:
    'Agency property premium di Medan. Kurasi ruko & villa eksklusif dengan data tabular, harga transparan, dan pendampingan agent profesional.',
  keywords: [
    'Prime Property',
    'agen properti Medan',
    'ruko Medan',
    'villa Medan',
    'properti Krakatau',
    'properti Helvetia',
  ],
  authors: [{ name: 'Prime Property' }],
  openGraph: {
    title: 'Prime Property — Ruko & Villa Premium di Medan',
    description:
      'Kurasi ruko & villa eksklusif di kawasan strategis Medan. Data lengkap, transparan, siap dipakai.',
    url: APP_URL,
    siteName: 'Prime Property',
    locale: 'id_ID',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#1a1a1a' },
  ],
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  )
}
