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
    <div className="ticker-mask overflow-hidden border-y border-foreground/10 py-4">
      <div className="ticker-track" aria-hidden>
        {items.map((tech, i) => (
          <span
            key={`${tech}-${i}`}
            className="flex items-center gap-8 pr-8 font-rouge text-2xl tracking-wide opacity-70"
          >
            {tech}
            <span className="accent-text text-sm">✦</span>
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
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <div className="dot-grid dot-grid-fade absolute inset-0" aria-hidden />

        <div className="relative text-center space-y-10 px-6">
          <div className="flex items-center justify-center gap-3 text-xs font-mono tracking-widest opacity-90">
            <span className="relative flex h-2 w-2">
              <span className="accent-bg absolute inline-flex h-full w-full animate-ping rounded-full opacity-60" />
              <span className="accent-bg relative inline-flex h-2 w-2 rounded-full" />
            </span>
            {profile.status.toUpperCase()} — {profile.location.toUpperCase()} (
            {profile.timezone})
          </div>

          <h1 className="text-7xl md:text-9xl font-rouge tracking-wide animate-crack font-semibold">
            {profile.name}
            <span className="accent-text animate-blink">_</span>
          </h1>

          <p className="mx-auto max-w-xl text-base md:text-lg font-light leading-relaxed opacity-80 text-balance">
            {profile.tagline}
          </p>

          <div className="mx-auto grid max-w-2xl grid-cols-2 gap-px bg-foreground/10 border border-foreground/10 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-background px-4 py-5">
                <div className="font-rouge text-2xl md:text-3xl font-semibold accent-text">
                  {stat.value}
                </div>
                <div className="mt-2 text-[10px] font-mono uppercase tracking-widest opacity-50">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col items-center gap-3 pt-2">
            <p className="text-xs font-mono tracking-widest opacity-50">
              SCROLL FOR THE STORY
            </p>
            <div className="w-0.5 h-10 bg-foreground/60 animate-pulse" />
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
          <span className="text-sm font-mono tracking-widest opacity-70">
            SCOREBOARD
          </span>
          <div className="h-px flex-1 bg-foreground/20" />
          <span className="text-xs font-mono opacity-40">
            RESULTS.LOG
          </span>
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
                <div className="font-rouge text-xl tracking-wide font-medium">
                  {item.event}
                </div>
                <div className="mt-1 text-sm opacity-60">{item.detail}</div>
              </div>
              <span
                className={`self-start border px-3 py-1 text-xs font-mono tracking-widest md:self-center ${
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
          <span className="text-sm font-mono tracking-widest opacity-70">
            SELECTED WORK
          </span>
          <div className="h-px flex-1 bg-foreground/20" />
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
              className="group border border-foreground/10 p-6 transition-all duration-300 hover:accent-border"
            >
              <span className="text-xs font-mono opacity-40">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-4 font-rouge text-2xl tracking-wide font-medium transition-colors duration-300 group-hover:accent-text">
                {project.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed opacity-60">
                {project.description}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-t border-foreground/10">
        <div className="mx-auto max-w-3xl px-6 py-24 text-center">
          <p className="text-xs font-mono tracking-widest opacity-50">
            NEXT ROUND
          </p>
          <h2 className="mt-6 font-rouge text-4xl md:text-5xl tracking-wide font-semibold text-balance">
            Have a project? Let&apos;s build it.
          </h2>
          <Link
            href="/contact"
            className="mt-10 inline-block border-2 border-foreground/30 px-10 py-4 text-sm font-mono tracking-widest transition-all duration-300 hover:accent-border hover:accent-text"
          >
            GET IN TOUCH →
          </Link>
        </div>
      </section>
    </PageLayout>
  )
}
