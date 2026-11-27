import Reveal from './Reveal.jsx'
import { siteConfig } from '../config/site.js'

export default function Feature() {
  const { label, lines, body, projects } = siteConfig.feature

  return (
    <section className="section feature" id="feature" data-theme="light-green">
      <div className="section__inner">
        <header className="feature__head">
          <span className="chip">{label}</span>
          <p>{body}</p>
        </header>

        <Reveal as="h2" type="words" className="feature__title" lines={lines} />

        <div className="feature__circle" aria-hidden="true">
          <span className="feature__circle-ring" />
          <span className="feature__circle-ring feature__circle-ring--two" />
          <span className="feature__circle-core">PLAY</span>
        </div>

        <div className="feature__cards">
          {projects.map((project, index) => (
            <a className="feature__card" href={project.url} target="_blank" rel="noreferrer noopener" key={project.title} data-cursor="VISIT">
              <div className="feature__card-media">
                <img src={project.image} alt={`${project.title} preview`} loading="lazy" />
              </div>
              <div className="feature__card-body">
                <span>0{index + 1}</span>
                <div>
                  <h3>{project.title}</h3>
                  <p>{project.text}</p>
                </div>
                <span className="feature__card-arrow" aria-hidden="true">↗</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
