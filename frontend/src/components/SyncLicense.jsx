import Reveal from './Reveal.jsx'
import { siteConfig } from '../config/site.js'

export default function SyncLicense() {
  const { label, titleLines, whatWeOffer, intro, capabilities } = siteConfig.sync

  return (
    <section className="section sync" id="process" data-theme="white">
      <div className="section__inner">
        <span className="chip">{label}</span>
        <Reveal as="h2" type="words" className="sync__title" lines={titleLines} />

        <div className="sync__grid">
          <div className="sync__offer">
            <span className="chip chip--outline">{whatWeOffer}</span>
            <p>{intro}</p>
          </div>
          <ul className="sync__capabilities">
            {capabilities.map((item, index) => (
              <li key={item}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <Reveal as="span" type="lines" lines={[item]} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
