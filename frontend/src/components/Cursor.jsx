import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { prefersReducedMotion } from '../utils/motion.js'

export default function Cursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const labelRef = useRef(null)

  useEffect(() => {
    const dot = dotRef.current
    const ring = ringRef.current
    const label = labelRef.current

    if (!dot || !ring || !label) return undefined
    if (prefersReducedMotion() || window.matchMedia('(pointer: coarse)').matches) return undefined

    document.documentElement.classList.add('has-custom-cursor')

    gsap.set([dot, ring], { xPercent: -50, yPercent: -50 })

    const ringX = gsap.quickTo(ring, 'x', { duration: 0.45, ease: 'power3.out' })
    const ringY = gsap.quickTo(ring, 'y', { duration: 0.45, ease: 'power3.out' })
    const dotX = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power2.out' })
    const dotY = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power2.out' })

    let visible = false

    const onMove = (event) => {
      if (!visible) {
        visible = true
        gsap.to([dot, ring], { autoAlpha: 1, duration: 0.3 })
      }
      dotX(event.clientX)
      dotY(event.clientY)
      ringX(event.clientX)
      ringY(event.clientY)

      const interactive = event.target instanceof Element ? event.target.closest('[data-cursor]') : null
      const text = interactive?.getAttribute('data-cursor')

      if (text) {
        label.textContent = text
        ring.classList.add('cursor__ring--active')
      } else {
        ring.classList.remove('cursor__ring--active')
      }
    }

    const onLeave = () => {
      visible = false
      gsap.to([dot, ring], { autoAlpha: 0, duration: 0.2 })
    }

    const onDown = () => ring.classList.add('cursor__ring--down')
    const onUp = () => ring.classList.remove('cursor__ring--down')

    window.addEventListener('pointermove', onMove)
    document.addEventListener('mouseleave', onLeave)
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)

    return () => {
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      document.documentElement.classList.remove('has-custom-cursor')
    }
  }, [])

  return (
    <div className="cursor" aria-hidden="true">
      <div className="cursor__dot" ref={dotRef} />
      <div className="cursor__ring" ref={ringRef}>
        <span ref={labelRef} />
      </div>
    </div>
  )
}
