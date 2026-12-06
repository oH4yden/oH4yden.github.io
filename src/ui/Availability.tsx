import { profile } from '../content/profile'

export function Availability({ label = profile.availability }: { label?: string } = {}) {
  return <p className="availability"><span aria-hidden="true" />{label}</p>
}
