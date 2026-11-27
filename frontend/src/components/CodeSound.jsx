import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { siteConfig } from '../config/site.js'
import { prefersReducedMotion } from '../utils/motion.js'

const spots = [
  { left: '4%', top: '12%', tilt: -7 },
  { left: '27%', top: '8%', tilt: 5 },
  { left: '58%', top: '10%', tilt: -4 },
  { left: '82%', top: '14%', tilt: 7 },
  { left: '7%', top: '34%', tilt: 6 },
  { left: '88%', top: '38%', tilt: -6 },
  { left: '3%', top: '66%', tilt: -5 },
  { left: '80%', top: '70%', tilt: 5 },
  { left: '15%', top: '84%', tilt: 4 },
  { left: '45%', top: '88%', tilt: -6 },
  { left: '68%', top: '82%', tilt: 7 },
  { left: '92%', top: '60%', tilt: -4 },
]

function makeNoiseBuffer(ctx) {
  const length = Math.floor(ctx.sampleRate * 0.08)
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate)
  const data = buffer.getChannelData(0)
  for (let i = 0; i < length; i += 1) data[i] = Math.random() * 2 - 1
  return buffer
}

/**
 * PCMP's first-screen "Click for Sound" interaction, rebuilt as developer
 * hardware: floating code tokens that react to the pointer with synthesized
 * mechanical-key / component clicks. No audio files or autoplay.
 */
export default function CodeSound() {
  const root = useRef(null)
  const cue = useRef(null)
  const chips = useRef([])
  const cueMove = useRef(null)
  const audio = useRef(null)
  const enabled = useRef(false)
  const lastIndex = useRef(-1)
  const lastPlayed = useRef(0)
  const activeCue = useRef(null)
  const [isOn, setIsOn] = useState(false)

  const { cue: cueLabel, active: activeLabel, tokens } = siteConfig.sound

  const playClick = useCallback((index = 0, strength = 1) => {
    const system = audio.current
    if (!system || system.ctx.state !== 'running') return

    const { ctx, master, noiseBuffer } = system
    const now = ctx.currentTime
    const pitch = index % tokens.length

    const noise = ctx.createBufferSource()
    noise.buffer = noiseBuffer

    const band = ctx.createBiquadFilter()
    band.type = 'bandpass'
    band.frequency.value = 1400 + pitch * 170
    band.Q.value = 1.1

    const noiseGain = ctx.createGain()
    noiseGain.gain.setValueAtTime(0.0001, now)
    noiseGain.gain.exponentialRampToValueAtTime(0.13 * strength, now + 0.002)
    noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055)

    noise.connect(band)
    band.connect(noiseGain)
    noiseGain.connect(master)
    noise.start(now)
    noise.stop(now + 0.07)

    const tick = ctx.createOscillator()
    tick.type = 'square'
    tick.frequency.value = 88 + pitch * 11

    const tickGain = ctx.createGain()
    tickGain.gain.setValueAtTime(0.0001, now)
    tickGain.gain.exponentialRampToValueAtTime(0.032 * strength, now + 0.002)
    tickGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.028)

    tick.connect(tickGain)
    tickGain.connect(master)
    tick.start(now)
    tick.stop(now + 0.035)
  }, [tokens.length])

  const activate = useCallback(async (index = 0) => {
    if (!audio.current) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext
      if (!AudioContextClass) return

      const ctx = new AudioContextClass()
      const master = ctx.createGain()
      master.gain.value = 0.55

      const compressor = ctx.createDynamicsCompressor()
      compressor.threshold.value = -18
      compressor.ratio.value = 10
      compressor.attack.value = 0.002
      compressor.release.value = 0.12

      master.connect(compressor)
      compressor.connect(ctx.destination)

      audio.current = { ctx, master, noiseBuffer: makeNoiseBuffer(ctx) }
    }

    if (audio.current.ctx.state === 'suspended') await audio.current.ctx.resume()

    enabled.current = true
    setIsOn(true)
    gsap.to(cue.current, { autoAlpha: 0, duration: 0.35, ease: 'power2.out' })

    playClick(index, 1.15)
    activeCue.current = gsap.delayedCall(0.075, () => playClick(index + 1, 0.65))
  }, [playClick])

  const hit = useCallback((index, strength = 0.7) => {
    if (prefersReducedMotion()) return
    const chip = chips.current[index]
    if (!chip) return

    const tilt = spots[index].tilt
    const kick = index % 2 === 0 ? 3 : -3

    gsap.killTweensOf(chip)
    gsap.to(chip, {
      y: -16 * strength,
      scale: 1 + 0.08 * strength,
      rotation: tilt + kick * strength,
      duration: 0.16,
      ease: 'power3.out',
    })
    gsap.to(chip, {
      y: 0,
      scale: 1,
      rotation: tilt,
      duration: 0.65,
      delay: 0.16,
      ease: 'elastic.out(1, 0.45)',
    })

    chip.classList.add('codesound__chip--hot')
    gsap.delayedCall(0.34, () => chip.classList.remove('codesound__chip--hot'))
  }, [])

  useEffect(() => {
    const cueEl = cue.current
    if (!cueEl) return undefined

    gsap.set(cueEl, {
      xPercent: -50,
      yPercent: -50,
      x: window.innerWidth / 2,
      y: window.innerHeight * 0.78,
      autoAlpha: 1,
    })

    cueMove.current = {
      x: gsap.quickTo(cueEl, 'x', { duration: 0.28, ease: 'power3.out' }),
      y: gsap.quickTo(cueEl, 'y', { duration: 0.28, ease: 'power3.out' }),
    }

    chips.current.forEach((chip, index) => {
      if (chip) gsap.set(chip, { rotation: spots[index].tilt })
    })

    return () => {
      gsap.killTweensOf([cueEl, ...chips.current.filter(Boolean)])
      activeCue.current?.kill()
      if (audio.current) {
        audio.current.ctx.close().catch(() => {})
        audio.current = null
      }
    }
  }, [])

  useEffect(() => {
    const onMove = (event) => {
      const bounds = root.current?.getBoundingClientRect()
      if (!bounds) return

      const inside =
        event.clientX >= bounds.left &&
        event.clientX <= bounds.right &&
        event.clientY >= bounds.top &&
        event.clientY <= bounds.bottom

      if (!inside) {
        if (!enabled.current) gsap.to(cue.current, { autoAlpha: 0, duration: 0.2 })
        lastIndex.current = -1
        return
      }

      cueMove.current?.x(event.clientX)
      cueMove.current?.y(event.clientY)
      if (!enabled.current) gsap.to(cue.current, { autoAlpha: 1, duration: 0.2 })

      const index = Math.min(
        tokens.length - 1,
        Math.max(0, Math.floor(((event.clientX - bounds.left) / bounds.width) * tokens.length)),
      )

      if (index === lastIndex.current) return
      lastIndex.current = index
      hit(index, 0.65)

      const now = Date.now()
      if (enabled.current && now - lastPlayed.current > 55) {
        playClick(index, 0.72)
        lastPlayed.current = now
      }
    }

    const onDown = (event) => {
      const bounds = root.current?.getBoundingClientRect()
      if (!bounds) return
      const inside =
        event.clientX >= bounds.left &&
        event.clientX <= bounds.right &&
        event.clientY >= bounds.top &&
        event.clientY <= bounds.bottom
      if (!inside) return
      if (event.target instanceof Element && event.target.closest('.hdr')) return

      const index = Math.min(
        tokens.length - 1,
        Math.max(0, Math.floor(((event.clientX - bounds.left) / bounds.width) * tokens.length)),
      )
      activate(index)
      hit(index, 1.15)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown)

    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
    }
  }, [activate, hit, playClick, tokens.length])

  return (
    <>
      <div className="codesound" ref={root} aria-hidden="true" data-sound={isOn ? 'on' : 'off'}>
        {tokens.map((token, index) => (
          <span
            className="codesound__chip"
            key={token}
            ref={(element) => { chips.current[index] = element }}
            style={{ left: spots[index].left, top: spots[index].top }}
          >
            {token}
          </span>
        ))}
      </div>

      <div className="codesound__cue" ref={cue} aria-hidden="true">
        <span className="codesound__cue-dot" />
        <span>{isOn ? activeLabel : cueLabel}</span>
        <span className="codesound__caret" />
      </div>
    </>
  )
}
