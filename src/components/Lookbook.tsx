import { site } from '../config/site'
import { asset, findProductBySlug, lookbook } from '../lib/products'
import type { Product } from '../types'
import { ArrowUpRight } from './Icons'

interface LookbookProps {
  onOpenProduct: (product: Product) => void
}

export default function Lookbook({ onOpenProduct }: LookbookProps) {
  return (
    <section className="lookbook" id="lookbook" aria-label="인스타그램 룩북">
      <div className="lookbook-head">
        <p className="eyebrow">INSTAGRAM — {site.instagram.handle}</p>
        <h2 className="lookbook-title">{site.instagram.title}</h2>
        <p className="lookbook-body">{site.instagram.body}</p>
      </div>

      <ul className="lookbook-grid">
        {lookbook.posts.map((post) => {
          const product = findProductBySlug(post.slug)
          return (
            <li key={post.image} className="lookbook-cell">
              <button
                type="button"
                className="lookbook-tile"
                onClick={() => product && onOpenProduct(product)}
                aria-label={product ? `${product.nameKo} 보기` : post.caption}
                disabled={!product}
              >
                <img src={asset(post.image)} alt={post.caption} loading="lazy" width={800} height={800} />
                <span className="lookbook-overlay">
                  <span className="lookbook-tag">{post.tag}</span>
                  <span className="lookbook-caption">{post.caption}</span>
                  <span className="lookbook-more">VIEW OBJECT</span>
                </span>
              </button>
            </li>
          )
        })}
      </ul>

      <div className="lookbook-foot">
        <p className="muted">{site.instagram.footerNote}</p>
        <a
          className="text-link text-link--muted"
          href={site.instagram.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>FOLLOW {site.instagram.handle}</span>
          <ArrowUpRight size={13} />
        </a>
      </div>
    </section>
  )
}
