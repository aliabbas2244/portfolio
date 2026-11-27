import Reveal from './Reveal.jsx'
import { siteConfig } from '../config/site.js'

export default function About() {
  const { label, lines, note } = siteConfig.about

  return (
    <section className="section about" id="about" data-theme="white">
      <div className="section__inner">
        <span className="chip">{label}</span>

        <Reveal as="h2" type="words" className="about__statement" lines={lines} />

        <div className="about__foot">
          <p className="about__note">{note}</p>
          <div className="about__seal" aria-hidden="true">
            <span className="about__seal-ring" />
            <span>AA</span>
          </div>
        </div>
      </div>
    </section>
  )
}
