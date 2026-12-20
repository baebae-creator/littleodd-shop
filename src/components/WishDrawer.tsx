import { useEffect } from 'react'
import { site } from '../config/site'
import { asset, formatPrice, products } from '../lib/products'
import type { Product } from '../types'
import { ArrowUpRight, CloseIcon } from './Icons'

interface WishDrawerProps {
  slugs: string[]
  onClose: () => void
  onRemove: (slug: string) => void
  onOpenProduct: (product: Product) => void
}

export default function WishDrawer({ slugs, onClose, onRemove, onOpenProduct }: WishDrawerProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const items = slugs
    .map((slug) => products.find((p) => p.slug === slug))
    .filter((p): p is Product => Boolean(p))

  const total = items.reduce((sum, p) => sum + p.price, 0)

  return (
    <div className="drawer-root" role="dialog" aria-modal="true" aria-label="관심 리스트">
      <div className="drawer-backdrop" onClick={onClose} aria-hidden="true" />
      <aside className="drawer-panel">
        <div className="drawer-head">
          <div>
            <p className="eyebrow">WISH LIST</p>
            <h2 className="drawer-title">
              관심 리스트 <span className="drawer-count">{items.length}</span>
            </h2>
          </div>
          <button type="button" className="icon-close" onClick={onClose} aria-label="관심 리스트 닫기">
            <CloseIcon size={18} />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="drawer-empty">
            <p className="drawer-empty-title">아직 담아둔 오브제가 없어요.</p>
            <p className="muted">
              마음에 드는 물건의 하트를 누르면 여기에 모아 둘 수 있어요. 결제는 스마트스토어에서 진행됩니다.
            </p>
            <button type="button" className="btn-ghost" onClick={onClose}>
              컬렉션 둘러보기
            </button>
          </div>
        ) : (
          <>
            <ul className="wish-list">
              {items.map((p) => (
                <li key={p.id} className="wish-item">
                  <button type="button" className="wish-thumb" onClick={() => onOpenProduct(p)} aria-label={`${p.nameKo} 보기`}>
                    <img className={p.blendOnIvory ? 'is-blend' : undefined} src={asset(p.image)} alt="" loading="lazy" />
                  </button>
                  <div className="wish-main">
                    <span className="search-item-cat">
                      No.{p.no} — {p.category}
                    </span>
                    <p className="wish-title">{p.nameEn}</p>
                    <p className="wish-ko">{p.nameKo}</p>
                    <p className="wish-price">{formatPrice(p.price, p.currency)}</p>
                  </div>
                  <button
                    type="button"
                    className="wish-remove"
                    onClick={() => onRemove(p.slug)}
                    aria-label={`${p.nameKo} 관심 리스트에서 빼기`}
                  >
                    <CloseIcon size={13} />
                  </button>
                </li>
              ))}
            </ul>

            <div className="drawer-foot">
              <div className="wish-total">
                <span>합계 ({items.length}점)</span>
                <strong>{formatPrice(total, 'KRW')}</strong>
              </div>
              <p className="drawer-note">
                관심 리스트는 참고용이에요. 실제 주문과 결제는 스마트스토어에서 하나씩 진행됩니다.
              </p>
              <a className="btn-primary" href={site.purchase.smartstoreUrl} target="_blank" rel="noopener noreferrer">
                <span>{site.purchase.ctaLabel}</span>
                <ArrowUpRight size={15} />
              </a>
              <p className="micro-copy">{site.purchase.note}</p>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}
