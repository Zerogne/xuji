'use client'

import { useState, useEffect } from 'react'
import { PageLayout } from '@/components/layout'
import { profile } from '@/data/profile'

export default function Contact() {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isHovering) {
        setMousePosition({ x: e.clientX, y: e.clientY })
      }
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [isHovering])

  const contactCards = [
    {
      id: 'email',
      label: 'EMAIL',
      value: profile.email,
      href: `mailto:${profile.email}`,
      sub: 'Fastest way to reach me',
    },
    {
      id: 'github',
      label: 'GITHUB',
      value: 'zerogne',
      href: profile.github,
      sub: 'View my code',
    },
    {
      id: 'instagram',
      label: 'INSTAGRAM',
      value: 'xuji877',
      href: profile.instagram,
      sub: 'Follow along',
    },
  ]

  return (
    <PageLayout
      footerContainerClassName="max-w-2xl mx-auto px-6 py-20 border-t border-foreground/10"
      footerClassName="flex flex-col md:flex-row items-center justify-between gap-4 text-sm opacity-60"
    >
      <section className="relative w-full overflow-hidden pt-44 pb-20">
        <div className="dot-grid dot-grid-fade absolute inset-0" aria-hidden />
        <div className="relative mx-auto max-w-4xl px-6">
          <div className="mb-6 flex items-center gap-3 text-xs font-mono tracking-widest opacity-60">
            <span className="relative flex h-2 w-2">
              <span className="accent-bg absolute inline-flex h-full w-full animate-ping rounded-full opacity-60" />
              <span className="accent-bg relative inline-flex h-2 w-2 rounded-full" />
            </span>
            {profile.status.toUpperCase()} — {profile.location.toUpperCase()} (
            {profile.timezone})
          </div>
          <h1 className="text-6xl md:text-7xl font-rouge tracking-wide font-semibold">
            Contact
            <span className="accent-text animate-blink">_</span>
          </h1>
          <p className="mt-6 max-w-xl text-base font-light leading-relaxed opacity-70">
            Have a project, a collab, or just a question? Pick a channel —
            I usually reply within a day.
          </p>
        </div>
      </section>

      <main className="max-w-4xl mx-auto px-6 pb-24">
        <div className="space-y-16">
          <div
            className="relative"
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
          >
            <div className="relative border-2 border-foreground/30 p-12 overflow-hidden group cursor-pointer hover:accent-border transition-colors duration-500">
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: isHovering
                    ? `radial-gradient(circle 220px at ${mousePosition.x}px ${mousePosition.y}px, oklch(0.72 0.14 242 / 0.12), transparent)`
                    : 'transparent',
                }}
              />
              <div className="relative text-center space-y-4">
                <div className="text-4xl md:text-5xl font-rouge tracking-wide font-medium opacity-90 group-hover:opacity-100 transition-opacity">
                  Let&apos;s Build Together
                </div>
                <div className="flex items-center justify-center gap-2 mt-6">
                  <div className="w-2 h-2 accent-bg rounded-full animate-pulse" />
                  <div
                    className="w-2 h-2 accent-bg rounded-full animate-pulse"
                    style={{ animationDelay: '0.2s' }}
                  />
                  <div
                    className="w-2 h-2 accent-bg rounded-full animate-pulse"
                    style={{ animationDelay: '0.4s' }}
                  />
                </div>
                <div className="text-xs font-mono opacity-60 mt-4 group-hover:opacity-80 transition-opacity">
                  From first message to shipped product
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {contactCards.map((card) => (
              <a
                key={card.id}
                href={card.href}
                target={card.id !== 'email' ? '_blank' : undefined}
                rel={card.id !== 'email' ? 'noopener noreferrer' : undefined}
                onMouseEnter={() => setHoveredCard(card.id)}
                onMouseLeave={() => setHoveredCard(null)}
                className="group relative border-2 border-foreground/30 hover:accent-border p-8 transition-all duration-300 hover:scale-105"
              >
                <div
                  className="absolute inset-0 border-2 border-foreground/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    transform:
                      hoveredCard === card.id
                        ? 'translate(4px, 4px)'
                        : 'translate(0, 0)',
                  }}
                />
                <div className="relative">
                  <div className="text-xs font-mono opacity-60 mb-4 group-hover:accent-text group-hover:opacity-100 transition-all">
                    {card.label}
                  </div>
                  <div className="text-lg font-mono opacity-80 group-hover:opacity-100 transition-opacity mb-2 break-all">
                    {card.value}
                  </div>
                  <div className="text-xs font-mono opacity-40 group-hover:opacity-60 transition-opacity mt-4">
                    {card.sub}
                  </div>
                </div>
              </a>
            ))}
          </div>

          <div className="pt-12 border-t border-foreground/30">
            <div className="text-center space-y-4">
              <div className="text-xs font-mono opacity-60">AVAILABLE FOR</div>
              <div className="flex flex-wrap justify-center gap-4 text-sm font-mono opacity-80">
                {[
                  'Freelance builds',
                  'Full-stack contracts',
                  'AI integrations',
                  'Collaborations',
                ].map((item) => (
                  <span
                    key={item}
                    className="px-4 py-2 border border-foreground/20 hover:accent-border hover:accent-text transition-colors duration-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </PageLayout>
  )
}
