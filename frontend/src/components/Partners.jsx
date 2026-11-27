import { siteConfig } from '../config/site.js'

export default function Partners() {
  const { label, names } = siteConfig.partners

  return (
    <section className="partners" data-theme="off-white">
      <div className="partners__inner">
        <span className="chip">{label}</span>
        <div className="partners__logos">
          {names.map((name, index) => (
            <span className="partners__logo animate-bg-fade-zoom" key={name} style={{ animationDelay: `${index * 0.08}s` }}>
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
