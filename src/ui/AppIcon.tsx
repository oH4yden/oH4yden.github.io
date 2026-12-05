import type { CSSProperties, ReactNode } from 'react'
import type { AppDefinition, AppId } from '../apps/registry'

const glyphs: Record<AppId, ReactNode> = {
  welcome: <>
    <ellipse cx="16" cy="16" rx="14" ry="6.5" transform="rotate(-32 16 16)" stroke="#d9c9ff" strokeWidth="1.75" />
    <circle cx="16" cy="16" r="9" fill="#a88cdd" />
    <path d="M3.6 20.6c1.9 3.1 9 2.2 15.9-2.1 6.9-4.3 10.8-10.1 8.9-13.2" stroke="#d9c9ff" strokeWidth="1.75" />
    <path d="M15.5 10.5c.7 3 2 4.3 5 5-3 .7-4.3 2-5 5-.7-3-2-4.3-5-5 3-.7 4.3-2 5-5Z" fill="#f7edff" stroke="none" />
  </>,
  about: <>
    <rect x="2.5" y="7" width="27" height="19" rx="2" fill="#ded4f3" />
    <path d="M3 10a2.5 2.5 0 0 1 2.5-2.5h21A2.5 2.5 0 0 1 29 10v2H3Z" fill="#a68ecd" stroke="none" />
    <path d="M13 6.5h6" stroke="#f6ecff" />
    <circle cx="10.5" cy="15.5" r="2" fill="#695185" stroke="none" />
    <path d="M6.5 22a4 4 0 0 1 8 0Z" fill="#695185" stroke="none" />
    <path d="M18 16h7m-7 4h5" stroke="#695185" />
  </>,
  projects: <>
    <path d="M3 25V7a2 2 0 0 1 2-2h7l3 3h11a2 2 0 0 1 2 2v15Z" fill="var(--folder-back, #668bd0)" />
    <path d="M5 12h23a2 2 0 0 1 2 2.25l-1.5 10A2 2 0 0 1 26.5 26H5a2 2 0 0 1-2-2.25l1.5-10A2 2 0 0 1 5 12Z" fill="var(--folder-front, #a3c4f6)" />
    <path d="m12 16-3 3 3 3m9-6 3 3-3 3m-3.5-7-2 8" stroke="var(--folder-symbol, #294e88)" />
  </>,
  skills: <>
    <path d="M7 4h17l3 3v18l-3 3H7l-2-2V6Z" fill="#a5c8c3" />
    <path d="M5 10H2.5m2.5 6H2.5M5 22H2.5M27 10h2.5M27 16h2.5M27 22h2.5" stroke="#82a5a3" />
    <path d="M10 10h4l2 3m-6 9h5l2-3m3-5h3v-3" stroke="#3c6165" />
    <rect x="14" y="13" width="6" height="6" rx="1" fill="#4f777b" stroke="#3c6165" />
    <circle cx="10" cy="10" r="1.3" fill="#ecf6ef" stroke="none" />
    <circle cx="10" cy="22" r="1.3" fill="#ecf6ef" stroke="none" />
    <circle cx="23" cy="10" r="1.3" fill="#ecf6ef" stroke="none" />
  </>,
  life: <>
    <rect x="6" y="3" width="21" height="26" rx="2" fill="#d397b5" />
    <path d="M6 5a2 2 0 0 1 2-2h3v26H8a2 2 0 0 1-2-2Z" fill="#925e89" stroke="none" />
    <path d="M27 25H9a2 2 0 0 0 0 4h18Z" fill="#f4d9e4" />
    <path d="M20 25v5l2-1.4 2 1.4v-5" fill="#ffcf8d" />
    <rect x="14" y="8" width="9" height="7" rx="1" fill="#f6dbe8" stroke="none" />
    <path d="M16 11.5h5" stroke="#925e89" />
  </>,
  resume: <>
    <path d="M7 2.5h12l6 6V28a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 7 28Z" fill="#f1e3c8" />
    <path d="M19 2.5v6h6" fill="#d7ac79" />
    <path d="M11 11h6" stroke="#79512e" strokeWidth="2" />
    <path d="M11 16h10m-10 4h10m-10 4h7" stroke="#79512e" />
  </>,
  terminal: <>
    <rect x="2.5" y="5.5" width="27" height="21" rx="2" fill="#1b2337" stroke="#a1adc9" />
    <path d="M3.2 7.6c0-.8.6-1.4 1.4-1.4h22.8c.8 0 1.4.6 1.4 1.4v3.8H3.2Z" fill="#596682" stroke="none" />
    <path d="M6 8.8h3" stroke="#e2e9f7" />
    <path d="m8 15 3.5 3L8 21m7 0h7" stroke="#a9e4c2" strokeWidth="1.75" />
  </>,
  gallery: <>
    <rect x="7" y="4" width="21" height="22" rx="1" transform="rotate(10 17.5 15)" fill="#b8a9dd" />
    <rect x="3" y="8" width="21" height="21" rx="1" fill="#eeebf8" />
    <path d="M5.5 10.5h16V24h-16Z" fill="#79afb9" stroke="none" />
    <path d="m5.5 21 5-5 4 4 3-3 4 4v3h-16Z" fill="#396e72" stroke="none" />
    <circle cx="17.5" cy="14" r="1.65" fill="#fff1b3" stroke="none" />
  </>,
  contact: <>
    <rect x="2.5" y="7" width="27" height="18" rx="1.75" fill="#b0cbdc" />
    <path d="m3 24 9.5-9m16.5 9-9.5-9" stroke="#4e6e8a" />
    <path d="m3.5 8 10.8 9a2.7 2.7 0 0 0 3.4 0l10.8-9" fill="#dfedf5" stroke="#4e6e8a" />
  </>,
  settings: <>
    <path d="M13 2.5h6l.7 4 2 .9 3.5-2.3 4.2 4.2-2.3 3.5.9 2 3.5.7v3l-3.5.7-.9 2 2.3 3.5-4.2 4.2-3.5-2.3-2 .9-.7 4h-6l-.7-4-2-.9-3.5 2.3-4.2-4.2 2.3-3.5-.9-2L.5 18.5v-3l3.5-.7.9-2-2.3-3.5 4.2-4.2 3.5 2.3 2-.9Z"
      transform="translate(1.6 .2) scale(.9)" fill="#aeb9d0" />
    <circle cx="16" cy="15.5" r="5.8" fill="#403d59" />
    <circle cx="16" cy="15.5" r="7.4" stroke="#697692" />
  </>,
}

export function AppIcon({ app, size = 38, folderColor }: { app: AppDefinition; size?: number; folderColor?: string }) {
  const folderStyle = folderColor ? {
    '--folder-front': folderColor,
    '--folder-back': `color-mix(in srgb, ${folderColor} 70%, #26273d)`,
    '--folder-symbol': `color-mix(in srgb, ${folderColor} 26%, #1a1a32)`,
  } as CSSProperties : undefined

  return <span className="app-icon" data-app={app.id} aria-hidden="true" style={folderStyle}>
    <svg viewBox="0 0 32 32" width={size} height={size} fill="none" stroke="#302840"
      strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" focusable="false">
      {glyphs[app.id]}
    </svg>
  </span>
}
