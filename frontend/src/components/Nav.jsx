import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { siteConfig } from '../config/site.js'
import { prefersReducedMotion } from '../utils/motion.js'

gsap.registerPlugin(ScrollTrigger)

const links = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Creators', href: '#creators' },
  { label: 'Feature', href: '#feature' },
  { label: 'Contact', href: '#contact' },
]

const splitChars = (text) => [...text].map((char, index) => ({ char: char === ' ' ? '\u00A0' : char, index }))

export default function Nav() {
  const root = useRef(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    root.current?.classList.toggle('hdr--open', open)
    return () => {
      document.body.classList.remove('menu-open')
      root.current?.classList.remove('hdr--open')
    }
  }, [open])

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined
    const element = root.current
    const context = gsap.context(() => {
      ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: (self) => {
          if (self.scroll() < 60) element.classList.remove('hdr--hidden')
          else if (self.direction === 1) element.classList.add('hdr--hidden')
          else element.classList.remove('hdr--hidden')
        },
      })
    }, element)
    return () => context.revert()
  }, [])

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined
    const element = root.current
    if (!element) return undefined

    const chars = element.querySelectorAll('.hdr__char')
    const rules = element.querySelectorAll('.hdr__rule')

    if (!open) {
      gsap.killTweensOf([chars, rules])
      gsap.set(chars, { yPercent: 115 })
      gsap.set(rules, { clipPath: 'inset(0 100% 0 0)' })
      return undefined
    }

    const context = gsap.context(() => {
      gsap.fromTo(
        chars,
        { yPercent: 115 },
        { yPercent: 0, duration: 0.6, stagger: 0.015, ease: 'expo.out', delay: 0.1 },
      )
      gsap.fromTo(
        rules,
        { clipPath: 'inset(0 100% 0 0)' },
        { clipPath: 'inset(0 0% 0 0)', duration: 0.7, stagger: 0.06, ease: 'expo.out', delay: 0.15 },
      )
      gsap.fromTo(
        element.querySelectorAll('.hdr__mail, .hdr__socials'),
        { autoAlpha: 0, y: 16 },
        { autoAlpha: 1, y: 0, duration: 0.6, delay: 0.4, ease: 'power3.out' },
      )
    }, element)

    return () => context.revert()
  }, [open])

  const goTo = (event, href) => {
    event.preventDefault()
    setOpen(false)
    const target = document.querySelector(href)
    if (!target) return
    if (window.__lenis) window.__lenis.scrollTo(target, { offset: -20, duration: 1.4 })
    else target.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className="hdr" ref={root}>
      <div className="hdr__bar">
        <a className="hdr__brand" href="#top" onClick={(event) => goTo(event, '#top')} data-cursor="TOP">
          <span className="hdr__dot" />
          <span>{siteConfig.brand}</span>
        </a>

        <div className="hdr__right">
          <span className="hdr__locale">EN / Remote</span>
          <button
            className="hdr__menu"
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            data-cursor={open ? 'CLOSE' : 'MENU'}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <div className="hdr__panel" aria-hidden={!open}>
        <nav className="hdr__nav" aria-label="Main navigation">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={(event) => goTo(event, link.href)} className="hdr__link" data-cursor="GO">
              <span className="hdr__num">{String(links.indexOf(link) + 1).padStart(2, '0')}</span>
              <span className="hdr__label">
                {splitChars(link.label).map(({ char, index }) => (
                  <span className="hdr__char-mask" key={index}>
                    <span className="hdr__char">{char}</span>
                  </span>
                ))}
              </span>
              <span className="hdr__arrow" aria-hidden="true">↗</span>
            </a>
          ))}
        </nav>

        <hr className="hdr__rule" />
        <div className="hdr__foot">
          <a className="hdr__mail" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          <ul className="hdr__socials">
            {siteConfig.socials.map((social) => (
              <li key={social.label}>
                <a href={social.url} target="_blank" rel="noreferrer noopener">{social.label} ↗</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  )
}
