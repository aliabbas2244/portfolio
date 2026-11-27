import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/** Switches the page palette as themed sections enter the viewport. */
export function useThemeScroll() {
  useEffect(() => {
    const sections = gsap.utils.toArray('[data-theme]')
    if (!sections.length) return undefined

    const setTheme = (theme) => {
      if (document.body.dataset.theme !== theme) document.body.dataset.theme = theme
    }

    setTheme(sections[0].dataset.theme || 'white')

    const context = gsap.context(() => {
      sections.forEach((section) => {
        const theme = section.dataset.theme
        if (!theme) return
        ScrollTrigger.create({
          trigger: section,
          start: 'top 60%',
          end: 'bottom 60%',
          onEnter: () => setTheme(theme),
          onEnterBack: () => setTheme(theme),
        })
      })
    })

    return () => context.revert()
  }, [])
}
