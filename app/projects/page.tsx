'use client'

import { PageLayout } from '@/components/layout'
import { projects } from '@/data/projects'

export default function Projects() {
  return (
    <PageLayout
      footerContainerClassName="max-w-4xl mx-auto px-6 py-20 border-t border-foreground/10"
      footerClassName="flex flex-col md:flex-row items-center justify-between gap-4 text-sm opacity-60"
    >
      <section className="relative w-full overflow-hidden pt-44 pb-20">
        <div className="dot-grid dot-grid-fade absolute inset-0" aria-hidden />
        <div className="relative mx-auto max-w-4xl px-6">
          <div className="mb-6 flex items-center gap-3 text-xs font-mono tracking-widest opacity-60">
            <span className="accent-text">✦</span>
            {String(projects.length).padStart(2, '0')} PROJECTS SHIPPED
          </div>
          <h1 className="text-6xl md:text-7xl font-rouge tracking-wide font-semibold">
            Projects
            <span className="accent-text animate-blink">_</span>
          </h1>
          <p className="mt-6 max-w-xl text-base font-light leading-relaxed opacity-70">
            Client work and personal builds — education platforms, e-commerce,
            AI workflows. Every one shipped to production.
          </p>
        </div>
      </section>

      <main className="max-w-4xl mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="border border-foreground/10 p-6 hover:accent-border transition-all duration-300 group"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xs font-mono opacity-40 group-hover:accent-text group-hover:opacity-100 transition-all duration-300">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="flex-1 h-px bg-foreground/10" />
              </div>
              <h3 className="font-rouge text-2xl mb-3 tracking-wide font-medium group-hover:accent-text transition-colors duration-300">
                {project.title}
              </h3>
              <p className="text-sm leading-relaxed opacity-70 mb-4">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-mono px-2 py-1 border border-foreground/10 opacity-50 group-hover:opacity-70 transition-opacity duration-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>
    </PageLayout>
  )
}
