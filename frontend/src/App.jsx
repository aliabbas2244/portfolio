import { useEffect } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useSmoothScroll } from './hooks/useSmoothScroll.js'
import { useThemeScroll } from './hooks/useThemeScroll.js'
import Nav from './components/Nav.jsx'
import Cursor from './components/Cursor.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Services from './components/Services.jsx'
import Partners from './components/Partners.jsx'
import SyncLicense from './components/SyncLicense.jsx'
import Playlists from './components/Playlists.jsx'
import Creators from './components/Creators.jsx'
import Feature from './components/Feature.jsx'
import City from './components/City.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  useSmoothScroll()
  useThemeScroll()

  useEffect(() => {
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
  }, [])

  return (
    <>
      <Cursor />
      <Nav />

      <main>
        <Hero />

        <div className="page-flow">
          <About />
          <Services />
          <Partners />
          <SyncLicense />
          <Playlists />
          <Creators />
          <Feature />
          <City />
          <Contact />
        </div>
      </main>

      <Footer />
    </>
  )
}
