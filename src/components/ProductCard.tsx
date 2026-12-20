import type { Product } from '../types'
import { asset, categoryKo, formatPrice } from '../lib/products'
import { HeartIcon } from './Icons'

interface ProductCardProps {
  product: Product
  onOpen: (product: Product) => void
  inWish: boolean
  onToggleWish: (slug: string) => void
}

export default function ProductCard({ product, onOpen, inWish, onToggleWish }: ProductCardProps) {
  return (
    <article className="card" data-category={product.category}>
      <div className="card-media-wrap">
        <button
          type="button"
          className="card-media"
          onClick={() => onOpen(product)}
          aria-label={`${product.nameKo} 크게 보기`}
        >
          <img
            className={`card-img${product.blendOnIvory ? ' is-blend' : ''}`}
            src={asset(product.image)}
            alt={`${product.nameKo} (${product.nameEn})`}
            loading="lazy"
            width={1000}
            height={1250}
          />
          <span className="card-no">No.{product.no}</span>
          {product.badge && <span className="card-badge">{product.badge}</span>}
          <span className="card-view">VIEW OBJECT</span>
        </button>
        <span className="price-badge">{formatPrice(product.price, product.currency)}</span>
      </div>

      <div className="card-body">
        <div className="card-meta">
          <span className="card-cat">
            {product.no} — {product.category} · {categoryKo(product.category)}
          </span>
          <button
            type="button"
            className={`card-wish${inWish ? ' is-active' : ''}`}
            onClick={() => onToggleWish(product.slug)}
            aria-pressed={inWish}
            aria-label={inWish ? `${product.nameKo} 관심 리스트에서 빼기` : `${product.nameKo} 관심 리스트에 담기`}
          >
            <HeartIcon size={14} filled={inWish} />
            <span>{inWish ? '담김' : '담기'}</span>
          </button>
        </div>

        <h3 className="card-title">{product.nameEn}</h3>
        <p className="card-ko">{product.nameKo}</p>

        <p className="card-story">
          {product.story.map((line) => (
            <span key={line} className="card-story-line">
              {line}
            </span>
          ))}
        </p>

        <p className="card-material">
          <span>{product.material}</span>
          <span className="dot">·</span>
          <span>{product.shipping.domestic.split(' (')[0]}</span>
        </p>

        <button type="button" className="card-cta" onClick={() => onOpen(product)}>
          자세히 보기 <span aria-hidden="true">→</span>
        </button>
      </div>
    </article>
  )
}
