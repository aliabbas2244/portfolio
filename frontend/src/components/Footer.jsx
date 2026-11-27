import { siteConfig } from '../config/site.js'

export default function Footer() {
  const scrollTop = () => {
    if (window.__lenis) window.__lenis.scrollTo(0, { duration: 1.6 })
    else window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="footer" data-theme="dark-green">
      <div className="footer__top">
        <div className="footer__mark" aria-hidden="true">
          <span className="footer__ring" />
          <span className="footer__ring footer__ring--two" />
          <span>{siteConfig.name.split(' ').map((part) => part[0]).join('')}</span>
        </div>
        <button type="button" onClick={scrollTop} data-cursor="TOP">Back to top ↑</button>
      </div>

      <div className="footer__wordmark" aria-hidden="true">{siteConfig.footerWordmark}</div>

      <div className="footer__bottom">
        <span>© {new Date().getFullYear()} {siteConfig.name} — Designed & built with intent</span>
        <ul>
          {siteConfig.socials.map((social) => (
            <li key={social.label}>
              <a href={social.url} target="_blank" rel="noreferrer noopener" data-cursor="VISIT">{social.label} ↗</a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
