import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Reveal from './Reveal.jsx'
import { siteConfig } from '../config/site.js'
import { prefersReducedMotion } from '../utils/motion.js'

gsap.registerPlugin(ScrollTrigger)

export default function Services() {
  const root = useRef(null)
  const { label, items } = siteConfig.services

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined
    const context = gsap.context(() => {
      gsap.utils.toArray('.service__media').forEach((media) => {
        gsap.fromTo(
          media,
          { clipPath: 'inset(0% 20% round 8px)' },
          {
            clipPath: 'inset(0% 0% round 8px)',
            ease: 'none',
            scrollTrigger: {
              trigger: media,
              start: 'top 88%',
              end: 'top 45%',
              scrub: true,
            },
          },
        )
      })
    }, root)
    return () => context.revert()
  }, [])

  return (
    <section className="section services" id="services" data-theme="off-white" ref={root}>
      <div className="section__inner">
        <span className="chip">{label}</span>

        <div className="services__list">
          {items.map((item, index) => (
            <article className="service" key={item.number}>
              <div className="service__media">
                <img src={item.image} alt="" loading="lazy" />
                <span className="service__index">{item.number} / 04</span>
              </div>

              <div className="service__copy">
                <Reveal as="h3" type="words" lines={[item.title]} className="service__title" delay={index * 0.05} />
                <p>{item.body}</p>
                <span className="service__rule" aria-hidden="true" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
