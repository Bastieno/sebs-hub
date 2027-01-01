import type { Metadata } from 'next'
import { Archivo, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
})

const archivo = Archivo({
  subsets: ['latin', 'latin-ext'],
  axes: ['wdth'],
  variable: '--font-archivo',
})

// Each home page sets its own title and description.
export const metadata: Metadata = {
  metadataBase: new URL('https://sebs-hub.vercel.app'),
  title: "Seb's Hub",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${jakarta.variable} ${archivo.variable}`} suppressHydrationWarning>
      <body className="antialiased font-[family-name:var(--font-jakarta)]">
        {children}
      </body>
    </html>
  )
}
