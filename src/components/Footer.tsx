import { site } from '../config/site'
import { countByCategory } from '../lib/products'

interface FooterProps {
  onSelectCategory: (key: string) => void
}

export default function Footer({ onSelectCategory }: FooterProps) {
  return (
    <footer className="site-footer" id="about">
      <div className="footer-top">
        <div className="footer-brand">
          <p className="eyebrow eyebrow--light">ABOUT</p>
          <p className="footer-brand-name">{site.brand.name}</p>
          <p className="footer-tagline">{site.tagline}</p>
          <p className="footer-about">{site.footer.about}</p>
        </div>

        <div className="footer-cols">
          <div className="footer-col">
            <h3>SHOP</h3>
            <ul>
              {site.categories
                .filter((c) => c.key !== 'ALL')
                .map((c) => (
                  <li key={c.key}>
                    <button type="button" onClick={() => onSelectCategory(c.key)}>
                      {c.label} <span className="muted">— {c.ko}</span>
                    </button>
                  </li>
                ))}
            </ul>
          </div>
          <div className="footer-col">
            <h3>HELP</h3>
            <ul>
              <li>
                <a href="#collection">이용 안내</a>
              </li>
              <li>
                <span>
                  {site.shipping.domesticLabel} — {site.shipping.domesticValue}
                </span>
              </li>
              <li>
                <span>
                  {site.shipping.overseasLabel} — {site.shipping.overseasValue}
                </span>
              </li>
              <li>
                <a href={site.purchase.smartstoreUrl} target="_blank" rel="noopener noreferrer">
                  스마트스토어 바로가기 ↗
                </a>
              </li>
            </ul>
          </div>
          <div className="footer-col">
            <h3>INFO</h3>
            <ul>
              {site.footer.info.map((row) => (
                <li key={row.label}>
                  <span>{row.label}</span> — {row.value}
                </li>
              ))}
              <li>
                <span>전체 상품</span> — {countByCategory('ALL')}점
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-wordmark" aria-hidden="true">
        LITTLE ODD.
      </div>

      <div className="footer-bottom">
        <span>{site.footer.copyright}</span>
        <span className="footer-note">PROTOTYPE SHOWROOM — NOT FOR COMMERCE USE YET.</span>
      </div>
    </footer>
  )
}
