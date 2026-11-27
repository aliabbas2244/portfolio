import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReducedMotion } from '../utils/motion.js'

gsap.registerPlugin(ScrollTrigger)

const defaults = {
  lines: { duration: 0.95, stagger: 0.08, yPercent: 125, ease: 'power3.out' },
  words: { duration: 1, stagger: 0.03, yPercent: 115, ease: 'expo.out' },
  chars: { duration: 0.6, stagger: 0.01, yPercent: 115, ease: 'expo.out' },
}

/**
 * PCMP-style SplitText reveal. Lines, words or characters are masked and
 * slide up from below when the element enters the viewport.
 */
export default function Reveal({
  as: Tag = 'div',
  type = 'lines',
  lines = [],
  className = '',
  scrub = false,
  rotate = false,
  delay = 0,
  children,
}) {
  const root = useRef(null)
  const settings = defaults[type] || defaults.lines

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined
    const element = root.current
    if (!element) return undefined

    const units = element.querySelectorAll('.reveal__unit')
    if (!units.length) return undefined

    const context = gsap.context(() => {
      gsap.fromTo(
        units,
        {
          yPercent: settings.yPercent,
          ...(rotate ? { skewY: 7, rotateX: -15, opacity: 0, transformOrigin: 'top left' } : {}),
        },
        {
          yPercent: 0,
          skewY: 0,
          rotateX: 0,
          opacity: 1,
          duration: settings.duration,
          stagger: settings.stagger,
          delay,
          ease: settings.ease,
          scrollTrigger: scrub
            ? { trigger: element, start: 'top 80%', end: 'top 20%', scrub: true }
            : { trigger: element, start: 'top 72%', once: true },
        },
      )
    }, element)

    return () => context.revert()
  }, [type, scrub, rotate, delay, settings.duration, settings.stagger, settings.yPercent, settings.ease])

  const renderUnits = (line, lineIndex) => {
    if (type === 'chars') {
      return [...line].map((char, index) => (
        <span className="reveal__mask reveal__mask--char" key={`${lineIndex}-${index}`}>
          <span className="reveal__unit">{char === ' ' ? '\u00A0' : char}</span>
        </span>
      ))
    }

    if (type === 'words') {
      return line.split(' ').map((word, index) => (
        <span className="reveal__mask reveal__mask--word" key={`${lineIndex}-${index}`}>
          <span className="reveal__unit">{word}</span>
        </span>
      ))
    }

    return <span className="reveal__unit">{line}</span>
  }

  return (
    <Tag className={`reveal ${className}`} ref={root} aria-label={lines.join(' ') || undefined}>
      <span aria-hidden="true">
        {lines.map((line, index) => (
          <span className="reveal__line" key={`${line}-${index}`}>
            {renderUnits(line, index)}
          </span>
        ))}
        {children}
      </span>
    </Tag>
  )
}
