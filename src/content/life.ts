import { interests } from './profile'
import { fitness } from './fitness'

export interface HobbyCover {
  src: string
  alt: string
  position: string
}

interface HobbyOverview {
  description: string
  cover?: HobbyCover
}

interface Hobby {
  id: string
  name: string
  summary: string
  overview: HobbyOverview
}

function fromInterest(id: string, alt: string): HobbyOverview {
  const interest = interests.find(item => item.id === id)
  if (!interest) throw new Error(`Unknown interest: ${id}`)
  return {
    description: interest.description,
    cover: interest.photo && { ...interest.photo, alt },
  }
}

const hobbyEntries = [
  {
    id: 'fitness', name: 'Gym & Fitness',
    summary: 'Training, lifting and gym memories.',
    overview: { description: fitness.introduction, cover: fitness.cover },
  },
  {
    id: 'maimai', name: 'maimai',
    summary: 'Favourite songs, scores and achievements.',
    overview: fromInterest('rhythm', 'An illuminated maimai arcade machine with a circular result screen.'),
  },
  {
    id: 'volleyball', name: 'Volleyball',
    summary: 'Time on the court and favourite highlights.',
    overview: fromInterest('volleyball', 'Players jumping at the net during an indoor volleyball game.'),
  },
  {
    id: 'travel', name: 'Travel',
    summary: 'Exploring new places and making memories.',
    overview: fromInterest('travel', 'A snowboard overlooking a snowy slope and forested hills.'),
  },
] as const satisfies readonly Hobby[]

export type HobbyId = (typeof hobbyEntries)[number]['id']
export const hobbies: readonly (Hobby & { id: HobbyId })[] = hobbyEntries
