import type { Metadata } from 'next'
import { anton, barlowCondensed, inter, yellowtail } from '@/lib/fonts'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'
import SmoothScroll from '@/components/providers/SmoothScroll'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'Chick-in Waffle | No Shortcuts. Just Real Food.',
    template: '%s | Chick-in Waffle',
  },
  description:
    "Kansas City's boldest chicken & waffle spot. Hand-breaded tenders, loaded waffles, and 8 signature sauces. Download the app for rewards.",
  openGraph: {
    siteName: 'Chick-in Waffle',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${barlowCondensed.variable} ${inter.variable} ${yellowtail.variable}`}
    >
      <body className="bg-chwf-black text-chwf-white font-sans antialiased">
        <SmoothScroll />
        <Nav />
        <main className="pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
