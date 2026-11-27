import Reveal from './Reveal.jsx'
import { siteConfig } from '../config/site.js'

export default function City() {
  const { label, lines, lines2, body, image } = siteConfig.city

  return (
    <section className="section city" data-theme="dark-green">
      <div className="city__bg animate-bg-fade-zoom" style={{ backgroundImage: `url(${image})` }} aria-hidden="true" />
      <div className="city__shade" aria-hidden="true" />

      <div className="section__inner city__inner">
        <span className="chip">{label}</span>
        <Reveal as="h2" type="words" className="city__title" lines={[...lines, ...lines2]} />
        <p>{body}</p>
      </div>
    </section>
  )
}
