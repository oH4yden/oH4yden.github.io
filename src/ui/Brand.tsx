import logo from '../assets/haydenos.svg'
import { site } from '../content/site'

export function Logo({ size = 24 }: { size?: number }) {
  return <img className="hayden-logo" src={logo} alt="" width={size} height={size} draggable={false} />
}

export function Brand({ size }: { size?: number }) {
  return <span className="hayden-brand"><Logo size={size} /><span>{site.name}</span></span>
}
