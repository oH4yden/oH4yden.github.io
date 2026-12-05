import { profile } from '../content/profile'

export function Availability() {
  return <p className="availability"><span aria-hidden="true" />{profile.availability}</p>
}
