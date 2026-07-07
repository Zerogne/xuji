import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/next'
import '@fontsource-variable/doto'
import '@fontsource-variable/inter'
import '@fontsource-variable/jetbrains-mono'
import '@fontsource/instrument-serif'
import '@fontsource/instrument-serif/400-italic.css'
import './globals.css'

export const metadata: Metadata = {
  title: 'Xuji — Bayarbayasgalan.U, Full-Stack Developer',
  description:
    'Bayarbayasgalan.U (Xuji) — full-stack developer and two-time IOAI national finalist from Mongolia. High school student shipping production apps with Next.js, Node, MongoDB and Supabase.',
  icons: {
    icon: '/icon.svg',
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
