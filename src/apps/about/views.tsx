import { useId } from 'react'
import { ChevronDown, CodeXml, Compass, Dumbbell, FolderCode, Globe2, GraduationCap, Heart, Layers3, Music2, ScrollText, Star } from 'lucide-react'
import { biography, capstone, education, interests, interestTags, journey, profile } from '../../content/profile'
import { Availability } from '../../ui/Availability'
import { ProfileAvatar } from '../../ui/ProfileAvatar'
import type { AppProps } from '../registry'

type ViewProps = Pick<AppProps, 'open'>

export function Overview({ open }: ViewProps) {
  return <>
    <header className="about-identity">
      <ProfileAvatar size={104} />
      <div className="about-identity-copy">
        <h1>{profile.name}</h1>
        <p className="about-role">{profile.role}</p>
        <p className="about-university"><GraduationCap size={17} aria-hidden="true" />{profile.university}</p>
        <Availability />
      </div>
    </header>
    <div className="about-actions">
      <button className="glass-button primary-button" onClick={() => open('projects')}><FolderCode size={16} aria-hidden="true" />View my projects</button>
      <button className="glass-button" onClick={() => open('resume')}><ScrollText size={16} aria-hidden="true" />View my résumé</button>
      <button className="glass-button" onClick={() => open('life')}><Heart size={16} aria-hidden="true" />Explore my life</button>
    </div>
    <div className="about-biography">
      <h2>A little about me</h2>
      {biography.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      <ul className="about-tags" aria-label="Interest tags">{interestTags.map(tag => <li key={tag}>{tag}</li>)}</ul>
    </div>
  </>
}

const chapterIcons = { globe: Globe2, compass: Compass, graduation: GraduationCap, project: Layers3, degree: ScrollText, star: Star }

export function Journey({ open }: ViewProps) {
  const group = useId()

  return <>
    <h1>My Journey</h1>
    <ol className="about-journey">
      {journey.map((chapter, index) => {
        const Icon = chapterIcons[chapter.icon]
        const action = chapter.action
        return <li key={chapter.id} aria-current={chapter.current ? 'step' : undefined}>
          <span className="about-milestone" aria-hidden="true"><Icon size={17} /></span>
          <details name={group} open={index === 0 || undefined}>
            <summary>
              <span className="about-chapter">
                <span className="about-chapter-label">{chapter.label}{chapter.current && <span className="about-current">Current</span>}</span>
                <strong>{chapter.title}</strong>
              </span>
              <ChevronDown className="about-disclosure" size={17} aria-hidden="true" />
            </summary>
            <div className="about-chapter-body">
              <p>{chapter.description}</p>
              {action && <button className="glass-button" onClick={() => open(action.app)}>{action.label}</button>}
            </div>
          </details>
        </li>
      })}
    </ol>
  </>
}

export function Education({ open }: ViewProps) {
  return <>
    <h1>Education</h1>
    <div className="about-degree">
      <GraduationCap className="about-degree-icon" size={30} strokeWidth={1.65} aria-hidden="true" />
      <div>
        <h2>{profile.university}</h2>
        <p>{education.degree} in {education.subject}</p>
        <p className="about-degree-year">Completed in {education.completedYear}</p>
      </div>
    </div>
    <section className="about-content-section">
      <h2>Areas of study</h2>
      <ul className="about-tags">{education.areas.map(area => <li key={area}>{area}</li>)}</ul>
    </section>
    <section className="about-capstone" aria-label="Featured academic experience">
      <h2>{capstone.name}</h2>
      <p>{capstone.description}</p>
      <dl>
        <div><dt>Team</dt><dd>{capstone.team}</dd></div>
        <div><dt>Year</dt><dd>{capstone.year}</dd></div>
        <div><dt>Team size</dt><dd>{capstone.teamSize}</dd></div>
        <div><dt>Focus</dt><dd>{capstone.focus}</dd></div>
      </dl>
      <button className="glass-button" onClick={() => open('projects')}><FolderCode size={16} aria-hidden="true" />Open Projects</button>
    </section>
  </>
}

const interestIcons = { fitness: Dumbbell, rhythm: Music2, travel: Compass, technology: CodeXml }

export function Interests({ open }: ViewProps) {
  return <>
    <h1>Interests</h1>
    <ul className="about-interests">
      {interests.map(interest => {
        const Artwork = interestIcons[interest.id]
        return <li key={interest.id} data-interest={interest.id}>
          <Artwork className="about-interest-art" size={25} strokeWidth={1.65} aria-hidden="true" />
          <div><h2>{interest.title}</h2><p>{interest.description}</p></div>
        </li>
      })}
    </ul>
    <div className="about-actions">
      <button className="glass-button primary-button" onClick={() => open('life')}><Heart size={16} aria-hidden="true" />Open My Life</button>
      <button className="glass-button" onClick={() => open('projects')}><FolderCode size={16} aria-hidden="true" />Open Projects</button>
    </div>
  </>
}
