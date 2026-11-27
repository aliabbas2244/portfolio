import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Reveal from './Reveal.jsx'
import CodeSound from './CodeSound.jsx'
import { siteConfig } from '../config/site.js'
import { prefersReducedMotion } from '../utils/motion.js'

gsap.registerPlugin(ScrollTrigger)

export default function Hero() {
  const root = useRef(null)

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined
    const element = root.current
    const context = gsap.context(() => {
      gsap.to(element, {
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: document.querySelector('.page-flow'),
          start: 'top bottom',
          end: 'top 35%',
          scrub: true,
        },
      })

      gsap.fromTo(
        '.hero__meta, .hero__note, .hero__explore',
        { autoAlpha: 0, y: 24 },
        { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.1, ease: 'power3.out', delay: 0.35 },
      )
    }, element)

    return () => context.revert()
  }, [])

  return (
    <section className="hero" id="top" ref={root} data-theme="dark-green">
      <CodeSound />

      <div className="hero__inner">
        <div className="hero__meta">
          <span>{siteConfig.brand} · Portfolio</span>
          <span>{siteConfig.location}</span>
        </div>

        <Reveal
          as="h1"
          type="words"
          className={`hero__title${siteConfig.heroAccentLine === 2 ? ' hero__title--accent-third' : ''}`}
          lines={siteConfig.heroLines}
        />

        <div className="hero__bottom">
          <p className="hero__note">{siteConfig.intro}</p>
          <a
            className="hero__explore"
            href="#about"
            data-cursor="EXPLORE"
            onClick={(event) => {
              event.preventDefault()
              const target = document.querySelector('#about')
              if (window.__lenis) window.__lenis.scrollTo(target, { duration: 1.4 })
              else target?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            <span>Explore</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      <div className="hero__circle" aria-hidden="true">
        <span className="hero__circle-ring" />
        <span className="hero__circle-ring hero__circle-ring--two" />
      </div>
    </section>
  )
}
