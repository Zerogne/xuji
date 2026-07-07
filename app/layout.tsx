import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/next'
import '@fontsource-variable/doto'
import './globals.css'

export const metadata: Metadata = {
  title: 'Xuji — Full-Stack Developer & AI Olympiad Finalist',
  description:
    'Full-stack developer and two-time IOAI national finalist from Mongolia. High school student shipping production apps with Next.js, Node, MongoDB and Supabase.',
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
