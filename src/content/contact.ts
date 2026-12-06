import { profile } from './profile'

export interface ContactDetails {
  email?: string
  githubUrl: string
  linkedinUrl?: string
  availability: string
}

export const contactDetails: ContactDetails = {
  email: 'lauyikhei@gmail.com',
  githubUrl: 'https://github.com/oH4yden',
  linkedinUrl: 'https://www.linkedin.com/in/haydenjai/',
  availability: profile.availability,
}
