import { BriefcaseBusiness, ChevronRight, Copy, ExternalLink, FileText, GitFork, Mail, type LucideIcon } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { contactDetails, type ContactDetails } from '../content/contact'
import { Availability } from '../ui/Availability'
import type { AppProps } from './registry'

function EmailMethod({ email }: { email: string }) {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'manual'>('idle')
  const manualInput = useRef<HTMLInputElement>(null)
  const mailto = `mailto:${encodeURIComponent(email).replace('%40', '@')}`

  useEffect(() => {
    if (copyStatus === 'manual') {
      manualInput.current?.focus()
      manualInput.current?.select()
    }
  }, [copyStatus])

  async function copyEmail() {
    try {
      if (!navigator.clipboard?.writeText) {
        setCopyStatus('manual')
        return
      }
      await navigator.clipboard.writeText(email)
      setCopyStatus('copied')
    } catch {
      setCopyStatus('manual')
    }
  }

  return <li>
    <div className="contact-row">
      <Mail className="contact-method-icon" size={18} aria-hidden="true" />
      <a className="contact-method-text contact-email" href={mailto}>
        <span className="contact-label">Email</span>
        <span className="contact-address">{email}</span>
      </a>
      <button className="contact-copy" type="button" aria-label="Copy email address" title="Copy email address"
        onClick={copyEmail}>
        <Copy size={16} aria-hidden="true" />
      </button>
    </div>
    <p className={copyStatus === 'idle' ? 'sr-only' : 'contact-copy-status'} role="status">
      {copyStatus === 'copied' && 'Copied'}
      {copyStatus === 'manual' && 'Copy the selected address using your device’s copy command.'}
    </p>
    {copyStatus === 'manual' && <input className="contact-manual-copy" ref={manualInput} type="text"
      aria-label="Email address to copy" readOnly value={email} />}
  </li>
}

interface ProfileLinkProps {
  label: string
  href?: string
  icon: LucideIcon
}

function ProfileLink({ label, href, icon: Icon }: ProfileLinkProps) {
  if (!href) return null
  let url: URL
  try {
    url = new URL(href)
  } catch {
    return null
  }
  if (url.protocol !== 'https:') return null

  return <li>
    <a className="contact-row contact-row-action" href={url.href} target="_blank" rel="noopener noreferrer"
      title={`Open ${label} in a new tab`}>
      <Icon className="contact-method-icon" size={18} aria-hidden="true" />
      <span className="contact-method-text">
        <span className="contact-label">{label}</span>
        <span className="contact-detail">{url.hostname}{url.pathname.replace(/\/$/, '')}</span>
        <span className="sr-only">(opens in a new tab)</span>
      </span>
      <ExternalLink className="contact-action-icon" size={14} aria-hidden="true" />
    </a>
  </li>
}

export function Contact({ open, details = contactDetails }: Pick<AppProps, 'open'> & { details?: ContactDetails }) {
  const email = details.email?.trim()

  return <div className="contact-app">
    <header className="contact-intro">
      <h1>Let's connect.</h1>
      <p className="contact-introduction">Whether it's about work, projects or just saying hello, feel free to reach out.</p>
      <Availability label={details.availability} />
    </header>
    <ul className="contact-methods" aria-label="Contact methods" role="list">
      {email && <EmailMethod key={email} email={email} />}
      <ProfileLink label="GitHub" href={details.githubUrl} icon={GitFork} />
      <ProfileLink label="LinkedIn" href={details.linkedinUrl} icon={BriefcaseBusiness} />
      <li>
        <button className="contact-row contact-row-action" type="button" onClick={() => open('resume')}>
          <FileText className="contact-method-icon" size={18} aria-hidden="true" />
          <span className="contact-method-text">
            <span className="contact-label">Résumé</span>
            <span className="contact-detail">View my CV</span>
          </span>
          <ChevronRight className="contact-action-icon" size={16} aria-hidden="true" />
        </button>
      </li>
    </ul>
  </div>
}
