import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { siteConfig } from '../config/site.js'
import { prefersReducedMotion } from '../utils/motion.js'

export default function Playlists() {
  const root = useRef(null)
  const list = useRef(null)
  const preview = useRef(null)
  const image = useRef(null)
  const quick = useRef(null)
  const { label, intro, items } = siteConfig.playlists

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined
    const element = preview.current
    gsap.set(element, { autoAlpha: 0, clipPath: 'inset(0% 0% 100% 0%)' })
    quick.current = {
      x: gsap.quickTo(element, 'x', { duration: 0.45, ease: 'power3.out' }),
      y: gsap.quickTo(element, 'y', { duration: 0.45, ease: 'power3.out' }),
    }
    return () => {
      gsap.killTweensOf(element)
      quick.current = null
    }
  }, [])

  const onMove = (event) => {
    if (!quick.current || !list.current) return
    const bounds = list.current.getBoundingClientRect()
    quick.current.x(event.clientX - bounds.left - 120)
    quick.current.y(event.clientY - bounds.top - 120)
  }

  const onEnter = (index) => {
    if (!image.current || !preview.current || prefersReducedMotion()) return
    image.current.src = items[index].image
    gsap.killTweensOf(preview.current)
    gsap.set(preview.current, {
      autoAlpha: 1,
      clipPath: 'inset(0% 0% 100% 0%)',
      zIndex: 20,
    })
    gsap.to(preview.current, {
      clipPath: 'inset(0% 0% 0% 0%)',
      duration: 0.5,
      ease: 'power4.out',
    })
  }

  const onLeave = () => {
    if (!preview.current || prefersReducedMotion()) return
    gsap.killTweensOf(preview.current)
    gsap.to(preview.current, {
      clipPath: 'inset(0% 0% 100% 0%)',
      duration: 0.4,
      ease: 'power4.inOut',
      onComplete: () => gsap.set(preview.current, { autoAlpha: 0, zIndex: 0 }),
    })
  }

  return (
    <section className="section playlists" id="work" data-theme="dark-green" ref={root}>
      <div className="section__inner">
        <header className="playlists__head">
          <span className="chip">{label}</span>
          <p>{intro}</p>
        </header>

        <div className="playlists__list" ref={list} onMouseMove={onMove} onMouseLeave={onLeave}>
          <div className="playlists__preview" ref={preview} aria-hidden="true">
            <img ref={image} src={items[0].image} alt="" />
          </div>

          {items.map((item, index) => (
            <a
              className="playlist"
              href={item.url}
              target="_blank"
              rel="noreferrer noopener"
              key={item.title}
              onMouseEnter={() => onEnter(index)}
              data-cursor="OPEN"
            >
              <span className="playlist__num">0{index + 1}</span>
              <span className="playlist__main">
                <span className="playlist__title">{item.title}</span>
                <span className="playlist__sub">{item.subtitle}</span>
              </span>
              <span className="playlist__meta">{item.meta}</span>
              <span className="playlist__arrow" aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
