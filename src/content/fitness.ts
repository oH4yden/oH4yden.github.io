import { interests } from './profile'
import { resolveMedia, type MediaEntry } from './media'

const assets = import.meta.glob<string>('../assets/life/fitness/*.{webp,jpg,jpeg,mp4,webm}', {
  eager: true,
  import: 'default',
  query: '?url&no-inline',
})

const fitnessMedia: readonly MediaEntry[] = [
  {
    id: 'bench-press', type: 'video', title: '100 kg Bench Press PR',
    file: 'bench-press.mp4', posterFile: 'bench-press-poster.webp', dimensions: { width: 854, height: 480 },
  },
  {
    id: 'bench-press-110', type: 'video', title: '110 kg Bench Press PR',
    file: 'bench-press-110.mp4', posterFile: 'bench-press-110-poster.webp', dimensions: { width: 480, height: 854 },
  },
  {
    id: 'bench-press-120', type: 'video', title: '120 kg Bench Press PR',
    file: 'bench-press-120.mp4', posterFile: 'bench-press-120-poster.webp', dimensions: { width: 480, height: 854 },
  },
  {
    id: 'squat-clip-1', type: 'video', title: '140 kg Squat PR',
    file: 'squat-clip-1.mp4', posterFile: 'squat-clip-1-poster.webp', dimensions: { width: 854, height: 480 },
  },
  {
    id: 'squat-clip-2', type: 'video', title: '170 kg Squat PR',
    file: 'squat-clip-2.mp4', posterFile: 'squat-clip-2-poster.webp', dimensions: { width: 480, height: 854 },
  },
  {
    id: 'muscle-up', type: 'video', title: 'First Muscle-up',
    file: 'muscle-up.mp4', posterFile: 'muscle-up-poster.webp', dimensions: { width: 480, height: 854 },
  },
  {
    id: 'dragon-flag', type: 'video', title: 'First Dragon Flag',
    file: 'dragon-flag.mp4', posterFile: 'dragon-flag-poster.webp', dimensions: { width: 480, height: 854 },
  },
]
const cover = interests.find(item => item.id === 'fitness')?.photo

export const fitness = {
  introduction: 'I enjoy going to the gym, lifting weights and challenging myself to get stronger. Bench press is one of my favourite exercises.',
  cover: cover && { ...cover, alt: 'A bench press with a loaded barbell and a spotter at the gym.' },
  media: resolveMedia(fitnessMedia, file => assets[`../assets/life/fitness/${file}`]),
}
