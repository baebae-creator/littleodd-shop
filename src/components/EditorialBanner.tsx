import { site } from '../config/site'
import { asset } from '../lib/products'
import { ArrowUpRight } from './Icons'

export default function EditorialBanner() {
  const lines = site.editorial.heading.split('\n')
  return (
    <section className="editorial" id="editorial" aria-label="에디토리얼">
      <figure className="editorial-media">
        <img src={asset(site.editorial.image)} alt="에디토리얼 — 선반 위의 화이트 오브제" loading="lazy" />
      </figure>
      <div className="editorial-panel">
        <div className="editorial-index">{site.editorial.index}</div>
        <div className="editorial-copy">
          <p className="eyebrow eyebrow--light">{site.editorial.eyebrow}</p>
          <h2 className="editorial-title">
            {lines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h2>
          <p className="editorial-body">{site.editorial.body}</p>
          <a className="editorial-link" href={site.purchase.smartstoreUrl} target="_blank" rel="noopener noreferrer">
            <span>{site.editorial.ctaLabel}</span>
            <ArrowUpRight size={14} />
          </a>
        </div>
        <p className="editorial-sign">LITTLE ODD. — SELECTED BY EYE, NOT ALGORITHM.</p>
      </div>
    </section>
  )
}
