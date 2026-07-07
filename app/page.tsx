'use client'

import Link from 'next/link'
import { storySections } from '@/data/story-sections'
import { projects } from '@/data/projects'
import { achievements, profile, stack, stats } from '@/data/profile'
import {
  HorizontalStoryPanel,
  HorizontalStoryZone,
  PageLayout,
  StorySection,
} from '@/components/layout'

function StackTicker() {
  const items = [...stack, ...stack]
  return (
    <div className="ticker-mask overflow-hidden border-y border-foreground/10 py-5">
      <div className="ticker-track" aria-hidden>
        {items.map((tech, i) => (
          <span
            key={`${tech}-${i}`}
            className="flex items-center gap-10 pr-10 text-xs font-mono uppercase tracking-[0.3em] opacity-50"
          >
            {tech}
            <span className="accent-text">·</span>
          </span>
        ))}
      </div>
      <span className="sr-only">{stack.join(', ')}</span>
    </div>
  )
}

export default function Home() {
  return (
    <PageLayout>
      {/* The mark. Nothing else. */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <div className="dot-grid dot-grid-fade absolute inset-0" aria-hidden />

        <div className="relative text-center px-6">
          <h1 className="text-7xl md:text-9xl font-rouge tracking-wide animate-crack font-semibold">
            XUJI
            <span className="accent-text animate-blink">_</span>
          </h1>
        </div>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4">
          <p className="text-[10px] font-mono tracking-[0.35em] opacity-40">
            SCROLL
          </p>
          <div className="w-px h-10 bg-foreground/40 animate-pulse" />
        </div>
      </section>

      {/* The reveal — who is behind the mark */}
      <section className="border-t border-foreground/10">
        <div className="mx-auto max-w-4xl px-6 py-28 md:py-36">
          <p className="text-xs font-mono tracking-[0.3em] opacity-50">
            BEHIND THE HANDLE
          </p>

          <h2 className="mt-8 font-serif text-5xl md:text-7xl tracking-tight text-balance">
            {profile.realName}
          </h2>

          <p className="mt-8 max-w-2xl text-lg md:text-xl font-light leading-relaxed opacity-75">
            Known online as Xuji. {profile.tagline}
          </p>

          <div className="mt-8 flex items-center gap-3 text-xs font-mono tracking-widest opacity-70">
            <span className="relative flex h-2 w-2">
              <span className="accent-bg absolute inline-flex h-full w-full animate-ping rounded-full opacity-60" />
              <span className="accent-bg relative inline-flex h-2 w-2 rounded-full" />
            </span>
            {profile.status.toUpperCase()} — {profile.location.toUpperCase()} (
            {profile.timezone})
          </div>

          <div className="mt-16 grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label}>
                <div className="font-serif text-4xl md:text-5xl accent-text">
                  {stat.value}
                </div>
                <div className="mt-3 text-[10px] font-mono uppercase tracking-[0.2em] opacity-50">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <StackTicker />

      <HorizontalStoryZone
        sectionCount={storySections.length}
        scrollHeightVh={4}
        bufferVh={2.5}
      >
        {storySections.map((section, index) => (
          <HorizontalStoryPanel key={section.number} isFirst={index === 0}>
            <StorySection
              number={section.number}
              title={section.title}
              highlight={true}
            >
              <p className="mb-0">{section.body}</p>
            </StorySection>
          </HorizontalStoryPanel>
        ))}
      </HorizontalStoryZone>

      <section className="mx-auto max-w-3xl px-6 py-24">
        <div className="mb-10 flex items-center gap-4">
          <span className="text-xs font-mono tracking-[0.25em] opacity-60">
            TRACK RECORD
          </span>
          <div className="h-px flex-1 bg-foreground/15" />
        </div>

        <div className="border border-foreground/15">
          {achievements.map((item, index) => (
            <div
              key={item.event}
              className={`group flex flex-col gap-2 px-6 py-5 transition-colors duration-300 hover:bg-foreground/5 md:flex-row md:items-center md:gap-6 ${
                index > 0 ? 'border-t border-foreground/10' : ''
              }`}
            >
              <span className="text-xs font-mono opacity-40 md:w-8">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className="flex-1">
                <div className="font-serif text-2xl tracking-tight">
                  {item.event}
                </div>
                <div className="mt-1 text-sm opacity-60">{item.detail}</div>
              </div>
              <span
                className={`self-start border px-3 py-1 text-[10px] font-mono tracking-[0.2em] md:self-center ${
                  item.accent
                    ? 'accent-text accent-border'
                    : 'border-foreground/25 opacity-60'
                }`}
              >
                {item.verdict}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-24">
        <div className="mb-10 flex items-center gap-4">
          <span className="text-xs font-mono tracking-[0.25em] opacity-60">
            SELECTED WORK
          </span>
          <div className="h-px flex-1 bg-foreground/15" />
          <Link
            href="/projects"
            className="text-xs font-mono opacity-60 transition-opacity hover:opacity-100 hover:accent-text"
          >
            ALL PROJECTS →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {projects.slice(0, 3).map((project, index) => (
            <Link
              key={project.id}
              href="/projects"
              className="group border border-foreground/10 transition-all duration-300 hover:accent-border overflow-hidden"
            >
              <div className="relative overflow-hidden border-b border-foreground/10">
                <img
                  src={project.image}
                  alt={`${project.title} — interface preview`}
                  className="w-full opacity-70 transition-all duration-500 group-hover:opacity-100 group-hover:scale-[1.02]"
                />
              </div>
              <div className="p-6">
                <span className="text-xs font-mono opacity-40">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-4 font-serif text-3xl tracking-tight transition-colors duration-300 group-hover:accent-text">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed opacity-60">
                  {project.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-t border-foreground/10">
        <div className="mx-auto max-w-3xl px-6 py-28 text-center">
          <p className="text-xs font-mono tracking-[0.3em] opacity-50">
            NEXT ROUND
          </p>
          <h2 className="mt-8 font-serif text-5xl md:text-6xl tracking-tight text-balance">
            Have a project? <span className="italic">Let&apos;s build it.</span>
          </h2>
          <Link
            href="/contact"
            className="mt-12 inline-block border border-foreground/30 px-10 py-4 text-xs font-mono tracking-[0.25em] transition-all duration-300 hover:accent-border hover:accent-text"
          >
            GET IN TOUCH →
          </Link>
        </div>
      </section>
    </PageLayout>
  )
}
