import type { AppId, AppLaunchOptions } from '../apps/registry'

export interface ProfileImage {
  src: string
  alt: string
  position?: string
}

export const profile = {
  givenName: 'Hayden',
  name: 'Hayden Lau',
  role: 'Computer Science graduate',
  university: 'University of Auckland',
  hometown: 'Hong Kong',
  availability: 'Open to opportunities',
  avatar: null as ProfileImage | null,
}

export const biography = [
  "Hey, I'm Hayden! I grew up in Hong Kong and moved to New Zealand, where I completed my Computer Science degree at the University of Auckland in 2026.",
  "I'm particularly interested in cybersecurity, cloud infrastructure and databases. During my final-year capstone, I mainly worked on database design and AWS deployment.",
  "I've also been experimenting with AI-assisted development using Codex, which is how this website came together.",
  'Outside of tech, I enjoy going to the gym, playing maimai and travelling.',
  "I'm currently looking for my first role in tech.",
]

export const interestTags = [
  'Cybersecurity', 'Cloud Infrastructure', 'Databases', 'AI-assisted Development', 'Fitness', 'Rhythm Games',
]

export const education = {
  degree: 'Bachelor of Science',
  subject: 'Computer Science',
  completedYear: 2026,
  areas: [
    'Software Development',
    'Computer Systems and Operating Systems',
    'Databases and Data Management',
    'Algorithms and Problem Solving',
    'Statistical Modelling',
    'Software Project Development',
  ],
}

export const capstone = {
  name: 'ACCA Capstone Platform',
  team: 'Stratos',
  year: 2026,
  teamSize: 6,
  focus: 'Database and Cloud Development',
  description: 'A collaboration platform designed for Australasian Computer Science capstone educators to share course information, resources and teaching practices.',
}

interface JourneyChapter {
  id: string
  label: string
  title: string
  description: string
  icon: 'globe' | 'compass' | 'graduation' | 'project' | 'degree' | 'star'
  current?: boolean
  action?: { label: string; app: AppId; options?: AppLaunchOptions }
}

export const journey: JourneyChapter[] = [
  {
    id: 'hong-kong', label: profile.hometown, title: 'Growing up in Hong Kong', icon: 'globe',
    description: `I was born in ${profile.hometown} and spent my early years there.`,
  },
  {
    id: 'new-zealand', label: 'New Zealand', title: 'Moving to New Zealand', icon: 'compass',
    description: 'I moved to New Zealand, got used to a new place and met new people.',
  },
  {
    id: 'university', label: profile.university, title: 'Studying Computer Science', icon: 'graduation',
    description: 'At university, I learned about software development, computing systems, databases and problem-solving.',
  },
  {
    id: 'capstone', label: `${capstone.year} · ACCA Capstone`, title: 'My final-year capstone', icon: 'project',
    description: `I worked in a team of ${capstone.teamSize} on a collaboration platform for Australasian Computer Science capstone educators. I focused on database design, cloud infrastructure, deployment and system validation.`,
    action: { label: 'Open Projects', app: 'projects', options: { projectId: 'acca' } },
  },
  {
    id: 'degree', label: `${education.completedYear} · Degree completion`, title: 'Finishing university', icon: 'degree',
    description: `I completed my ${education.degree} in ${education.subject} at the ${profile.university}.`,
  },
  {
    id: 'next', label: "What's next?", title: 'Looking for my first role in tech', icon: 'star', current: true,
    description: 'I’m continuing to learn by working on projects like HaydenOS as I look for my first role.',
  },
]

interface Interest {
  id: string
  title: string
  description: string
  accent: string
  photo?: { src: string; position: string }
  destination: { app: AppId; options?: AppLaunchOptions }
}

const interestPhotos = import.meta.glob<string>('../assets/interests/*.webp', {
  eager: true,
  import: 'default',
  query: '?url',
})

function interestPhoto(filename: string, position = '50% 50%'): Interest['photo'] {
  const src = interestPhotos[`../assets/interests/${filename}`]
  return src ? { src, position } : undefined
}

export const interests: readonly Interest[] = [
  {
    id: 'fitness',
    title: 'Gym & Fitness',
    description: 'I enjoy lifting weights, going to the gym and challenging myself to get stronger.',
    accent: 'var(--status-dot)',
    photo: interestPhoto('gym.webp'),
    destination: { app: 'life', options: { hobbyId: 'fitness' } },
  },
  {
    id: 'rhythm',
    title: 'Rhythm Games',
    description: 'I mainly play maimai and enjoy improving my scores.',
    accent: 'var(--accent-secondary)',
    photo: interestPhoto('maimai.webp'),
    destination: { app: 'life', options: { hobbyId: 'maimai' } },
  },
  {
    id: 'travel',
    title: 'Travel',
    description: 'I love travelling, exploring new places and trying different things.',
    accent: '#ffd2a0',
    photo: interestPhoto('travel.webp'),
    destination: { app: 'life', options: { hobbyId: 'travel' } },
  },
  {
    id: 'technology',
    title: 'Technology & Personal Projects',
    description: 'I like building things, trying new tools and working on projects like HaydenOS.',
    accent: 'var(--accent)',
    photo: interestPhoto('technology.webp'),
    destination: { app: 'projects' },
  },
  {
    id: 'volleyball',
    title: 'Volleyball',
    description: 'I enjoy playing volleyball and spending time on the court.',
    accent: 'var(--status-dot)',
    photo: interestPhoto('volleyball.webp'),
    destination: { app: 'life', options: { hobbyId: 'volleyball' } },
  },
]
