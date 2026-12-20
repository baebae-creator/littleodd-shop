import { site } from '../config/site'
import { asset, products } from '../lib/products'
import { ArrowDown } from './Icons'

interface HeroProps {
  onShop: () => void
}

export default function Hero({ onShop }: HeroProps) {
  const [line1, line2] = site.hero.display.split('\n')
  return (
    <section className="hero" aria-label="소개">
      <div className="hero-copy">
        <p className="eyebrow">{site.hero.eyebrow}</p>
        <h1 className="hero-title">
          <span className="hero-title-line">{line1}</span>
          {line2 && <span className="hero-title-line is-italic">{line2}</span>}
        </h1>
        <p className="hero-ko">{site.tagline}</p>
        <p className="hero-body">{site.hero.body}</p>
        <div className="hero-actions">
          <button type="button" className="text-link" onClick={onShop}>
            <span>SHOP THE COLLECTION</span>
            <ArrowDown size={13} />
          </button>
          <a className="text-link text-link--muted" href="#lookbook">
            <span>VIEW LOOKBOOK</span>
          </a>
        </div>
        <div className="hero-footnote">
          <span>OBJECTS — {String(products.length).padStart(2, '0')}</span>
          <span className="dot">·</span>
          <span>FREE SHIPPING</span>
          <span className="dot">·</span>
          <span>3–4 DAYS TO DOOR</span>
        </div>
      </div>

      <figure className="hero-media">
        <img src={asset(site.hero.image)} alt="LITTLE ODD. 이번 주의 셀렉션 — 화이트 세라믹 오브제" />
        <figcaption>{site.hero.imageCaption}</figcaption>
      </figure>
    </section>
  )
}
