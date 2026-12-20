import { useEffect, useMemo, useRef, useState } from 'react'
import type { Product } from '../types'
import { asset, formatPrice, searchProducts } from '../lib/products'
import { CloseIcon, SearchIcon } from './Icons'

interface SearchOverlayProps {
  onClose: () => void
  onOpenProduct: (product: Product) => void
}

const SUGGESTIONS = ['글라스', '조개', '자개', '머그', '대리석', '화병', '백조', '린넨']

export default function SearchOverlay({ onClose, onOpenProduct }: SearchOverlayProps) {
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement | null>(null)

  useEffect(() => {
    const t = window.setTimeout(() => inputRef.current?.focus(), 60)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.clearTimeout(t)
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  const results = useMemo(() => searchProducts(query), [query])

  return (
    <div className="search-overlay" role="dialog" aria-modal="true" aria-label="상품 검색">
      <div className="search-top">
        <span className="search-top-label">SEARCH — LITTLE ODD.</span>
        <button type="button" className="icon-close" onClick={onClose} aria-label="검색 닫기">
          <CloseIcon size={18} />
        </button>
      </div>

      <div className="search-inner">
        <form
          className="search-form"
          role="search"
          onSubmit={(e) => {
            e.preventDefault()
          }}
        >
          <SearchIcon size={22} className="search-form-icon" />
          <input
            ref={inputRef}
            type="search"
            className="search-input"
            placeholder="찾고 있는 오브제를 적어 주세요 (예: 글라스, 자개)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="상품 검색어"
            autoComplete="off"
          />
          {query && (
            <button type="button" className="search-clear" onClick={() => setQuery('')}>
              지우기
            </button>
          )}
        </form>

        <div className="search-suggest">
          <span className="search-suggest-label">QUICK FIND</span>
          {SUGGESTIONS.map((word) => (
            <button key={word} type="button" className="chip" onClick={() => setQuery(word)}>
              {word}
            </button>
          ))}
        </div>

        <div className="search-results-head">
          <span>{query.trim() ? `‘${query.trim()}’ 검색 결과` : '전체 오브제'}</span>
          <span className="search-results-count">{results.length} ITEMS</span>
        </div>

        {results.length === 0 ? (
          <div className="search-empty">
            <p>검색 결과가 없어요.</p>
            <p className="muted">다른 단어로 찾아보거나, 전체 카테고리를 둘러보세요.</p>
            <button type="button" className="btn-ghost" onClick={() => setQuery('')}>
              전체 오브제 보기
            </button>
          </div>
        ) : (
          <ul className="search-list">
            {results.map((p) => (
              <li key={p.id}>
                <button type="button" className="search-item" onClick={() => onOpenProduct(p)}>
                  <span className="search-thumb">
                    <img
                      className={p.blendOnIvory ? 'is-blend' : undefined}
                      src={asset(p.image)}
                      alt=""
                      loading="lazy"
                    />
                  </span>
                  <span className="search-item-main">
                    <span className="search-item-cat">
                      No.{p.no} — {p.category}
                    </span>
                    <span className="search-item-title">{p.nameEn}</span>
                    <span className="search-item-ko">{p.nameKo}</span>
                  </span>
                  <span className="search-item-price">{formatPrice(p.price, p.currency)}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
