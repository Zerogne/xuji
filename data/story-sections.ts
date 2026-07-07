export type StorySectionItem = {
  number: string
  title: string
  body: string
  highlight?: boolean
}

export const storySections: StorySectionItem[] = [
  {
    number: '01',
    title: 'Who I Am',
    body: 'Xuji. High school student in Mongolia, full-stack developer at XP Digital. Most people my age are studying for exams — I do that too, then ship client work at night.',
    highlight: true,
  },
  {
    number: '02',
    title: 'The Freelance Year',
    body: 'One year of freelancing. Real clients, real deadlines, real invoices — $3K+ earned before graduating high school. Every project taught me something a classroom never could.',
  },
  {
    number: '03',
    title: 'The Olympiad',
    body: 'Twice a national finalist at the International Olympiad in AI. Placed 12th in the final stage of Mongolian team selection. Competition taught me to think under pressure — clients get the benefit.',
  },
  {
    number: '04',
    title: 'What I Build',
    body: 'Full-stack, end to end. Next.js and Tailwind on the front, Node and Express behind it, MongoDB and Supabase for data, Cloudinary for media. Fast, clean, production-ready.',
  },
  {
    number: '05',
    title: "Where I'm Going",
    body: 'QUT Mechanical Engineering next, dev career in parallel. Software, AI, open-source. Becoming a builder who leaves footprints. Still writing the story.',
  },
  {
    number: '06',
    title: 'Closing Line',
    body: 'A student. A competitor. A builder. Still beginning, pushing forward.',
  },
]
