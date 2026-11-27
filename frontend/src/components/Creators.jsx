import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import Reveal from './Reveal.jsx'
import { siteConfig } from '../config/site.js'
import { prefersReducedMotion } from '../utils/motion.js'

export default function Creators() {
  const root = useRef(null)
  const { label, intro, items } = siteConfig.creators

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined
    const context = gsap.context(() => {
      gsap.from('.creator', {
        y: 60,
        autoAlpha: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.creators__grid', start: 'top 82%', once: true },
      })
    }, root)
    return () => context.revert()
  }, [])

  return (
    <section className="section creators" id="creators" data-theme="dark-green" ref={root}>
      <div className="section__inner">
        <header className="creators__head">
          <div>
            <span className="chip">{label}</span>
            <Reveal as="h2" type="lines" lines={['A DIVERSE ROSTER OF']} className="creators__title" />
          </div>
          <p>{intro}</p>
        </header>

        <div className="creators__grid">
          {items.map((item, index) => (
            <article className="creator" key={item.name}>
              <div className="creator__media">
                <img src={item.image} alt="" loading="lazy" />
              </div>
              <div className="creator__meta">
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{item.name}</h3>
                <p>{item.role}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
