export const profile = {
  name: 'Xuji',
  realName: 'Bayarbayasgalan.U',
  role: 'Full-Stack Developer',
  location: 'Mongolia',
  timezone: 'GMT+8',
  status: 'Open for freelance',
  tagline:
    'Full-stack developer and AI olympiad finalist. High school student shipping production apps for real clients.',
  email: 'k2naysaa@gmail.com',
  github: 'https://github.com/zerogne',
  instagram: 'https://instagram.com/xuji877',
} as const

export const stats = [
  { value: '$3K+', label: 'Earned freelancing' },
  { value: '1 yr', label: 'Client work' },
  { value: '2×', label: 'IOAI national finalist' },
  { value: '#12', label: 'Team selection, final stage' },
] as const

export type Achievement = {
  event: string
  detail: string
  verdict: string
  accent?: boolean
}

export const achievements: Achievement[] = [
  {
    event: 'International Olympiad in AI',
    detail: 'National finalist — twice qualified',
    verdict: 'FINALIST ×2',
    accent: true,
  },
  {
    event: 'Mongolian IOAI Team Selection',
    detail: 'Final stage of national team selection',
    verdict: 'RANK #12',
    accent: true,
  },
  {
    event: 'Freelance Development',
    detail: 'One year, $3K+ earned, clients shipped',
    verdict: 'ONGOING',
  },
  {
    event: 'XP Digital',
    detail: 'Student developer — production work',
    verdict: 'ACTIVE',
  },
]

export const stack = [
  'Next.js',
  'React',
  'TypeScript',
  'Tailwind CSS',
  'Node.js',
  'Express',
  'MongoDB',
  'Supabase',
  'Cloudinary',
  'Vercel',
] as const
