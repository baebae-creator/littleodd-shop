import { useEffect } from 'react'
import { site } from '../config/site'
import { asset, categoryKo, formatPrice, purchaseUrl } from '../lib/products'
import type { Product } from '../types'
import { ArrowUpRight, CloseIcon, HeartIcon } from './Icons'

interface ProductDetailProps {
  product: Product
  inWish: boolean
  onToggleWish: (slug: string) => void
  onClose: () => void
}

export default function ProductDetail({ product, inWish, onToggleWish, onClose }: ProductDetailProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const href = purchaseUrl(product)

  return (
    <div className="modal-root" role="dialog" aria-modal="true" aria-label={`${product.nameKo} 상세`}>
      <div className="modal-backdrop" onClick={onClose} aria-hidden="true" />

      <div className="modal-panel">
        <div className="modal-top">
          <span className="modal-top-label">
            {site.brand.name} — No.{product.no} / {product.category}
          </span>
          <button type="button" className="modal-close" onClick={onClose} aria-label="닫기">
            <span>CLOSE</span>
            <CloseIcon size={14} />
          </button>
        </div>

        <div className="modal-scroll">
          <div className="modal-grid">
            <div className="modal-media">
              <figure className="modal-figure">
                <img
                  className={product.blendOnIvory ? 'is-blend' : undefined}
                  src={asset(product.image)}
                  alt={`${product.nameKo} — ${product.nameEn}`}
                />
              </figure>
              {product.detailImage && (
                <figure className="modal-figure modal-figure--detail">
                  <img src={asset(product.detailImage)} alt={`${product.nameKo} 디테일 컷`} loading="lazy" />
                  <figcaption>DETAIL — CURATED IN SEOUL</figcaption>
                </figure>
              )}
            </div>

            <div className="modal-info">
              <p className="eyebrow">
                No.{product.no} — {product.category} · {categoryKo(product.category)}
              </p>
              <h2 className="modal-title">{product.nameEn}</h2>
              <p className="modal-ko">{product.nameKo}</p>
              <p className="modal-price">{formatPrice(product.price, product.currency)}</p>
              <p className="modal-lead">{product.lead}</p>

              <div className="modal-section">
                <h3 className="section-label">CURATION NOTE</h3>
                <p className="modal-note">{product.curationNote}</p>
              </div>

              <dl className="spec-list">
                <div className="spec-row">
                  <dt>소재</dt>
                  <dd>{product.material}</dd>
                </div>
                <div className="spec-row">
                  <dt>사이즈</dt>
                  <dd>{product.size}</dd>
                </div>
                <div className="spec-row">
                  <dt>원산지</dt>
                  <dd>{product.origin}</dd>
                </div>
                <div className="spec-row">
                  <dt>발송</dt>
                  <dd>{product.shipping.domestic}</dd>
                </div>
              </dl>

              <div className="shipping-box">
                <h3 className="section-label">SHIPPING</h3>
                <div className="shipping-row">
                  <span>{site.shipping.domesticLabel}</span>
                  <strong>{site.shipping.domesticValue}</strong>
                </div>
                <div className="shipping-row">
                  <span>{site.shipping.overseasLabel}</span>
                  <span>{site.shipping.overseasValue}</span>
                </div>
                <p className="shipping-notice">{site.shipping.notice}</p>
              </div>

              <div className="modal-actions">
                <a className="btn-primary" href={href} target="_blank" rel="noopener noreferrer">
                  <span>{site.purchase.ctaLabel}</span>
                  <ArrowUpRight size={15} />
                </a>
                <button
                  type="button"
                  className={`btn-ghost${inWish ? ' is-active' : ''}`}
                  onClick={() => onToggleWish(product.slug)}
                  aria-pressed={inWish}
                >
                  <HeartIcon size={15} filled={inWish} />
                  <span>{inWish ? '관심 리스트에서 빼기' : '관심 리스트에 담기'}</span>
                </button>
                <p className="micro-copy">{site.purchase.note}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
