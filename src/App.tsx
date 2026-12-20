import { useCallback, useEffect, useMemo, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import ProductCard from './components/ProductCard'
import ProductDetail from './components/ProductDetail'
import SearchOverlay from './components/SearchOverlay'
import WishDrawer from './components/WishDrawer'
import EditorialBanner from './components/EditorialBanner'
import Lookbook from './components/Lookbook'
import Footer from './components/Footer'
import { site } from './config/site'
import { categoryKo, findProductBySlug, products } from './lib/products'
import type { Product } from './types'

const WISH_KEY = 'littleodd:wishlist:v1'

function readWishlist(): string[] {
  try {
    const raw = window.localStorage.getItem(WISH_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : []
  } catch {
    return []
  }
}

function readHashSlug(): string | null {
  const h = window.location.hash
  const m = /^#\/object\/([\w-]+)$/.exec(h)
  return m ? m[1] : null
}

export default function App() {
  const [category, setCategory] = useState<string>('ALL')
  const [searchOpen, setSearchOpen] = useState(false)
  const [wishOpen, setWishOpen] = useState(false)
  const [wishlist, setWishlist] = useState<string[]>(() => readWishlist())
  const [activeSlug, setActiveSlug] = useState<string | null>(() => readHashSlug())

  const activeProduct = useMemo(
    () => (activeSlug ? findProductBySlug(activeSlug) ?? null : null),
    [activeSlug],
  )

  useEffect(() => {
    try {
      window.localStorage.setItem(WISH_KEY, JSON.stringify(wishlist))
    } catch {
      /* localStorage를 쓸 수 없는 환경은 무시 */
    }
  }, [wishlist])

  useEffect(() => {
    const sync = () => setActiveSlug(readHashSlug())
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  const overlayOpen = Boolean(activeProduct) || searchOpen || wishOpen
  useEffect(() => {
    if (!overlayOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [overlayOpen])

  const openProduct = useCallback((product: Product) => {
    setSearchOpen(false)
    setWishOpen(false)
    setActiveSlug(product.slug)
    try {
      window.history.replaceState(null, '', `#/object/${product.slug}`)
    } catch {
      /* hash 업데이트 실패는 무시 */
    }
    window.setTimeout(() => {
      const scroller = document.querySelector('.modal-scroll')
      if (scroller) scroller.scrollTop = 0
    }, 0)
  }, [])

  const closeProduct = useCallback(() => {
    setActiveSlug(null)
    try {
      if (window.location.hash.startsWith('#/object/')) {
        window.history.replaceState(null, '', window.location.pathname + window.location.search)
      }
    } catch {
      /* ignore */
    }
  }, [])

  const toggleWish = useCallback((slug: string) => {
    setWishlist((prev) => (prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]))
  }, [])

  const scrollToCollection = useCallback(() => {
    document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  const selectCategory = useCallback(
    (key: string) => {
      setCategory(key)
      window.requestAnimationFrame(scrollToCollection)
    },
    [scrollToCollection],
  )

  const filtered = useMemo(
    () => (category === 'ALL' ? products : products.filter((p) => p.category === category)),
    [category],
  )

  const activeCat = site.categories.find((c) => c.key === category)
  const collectionTitle = category === 'ALL' ? '이번 주의 오브제' : `${activeCat?.ko ?? category} 셀렉션`
  const collectionDesc =
    category === 'ALL'
      ? '손이 자주 가는 자리에 두고 싶은 작은 오브제를 골라 모았습니다. 전 품목 무료배송, 평일 오후 2시 이전 주문 시 3~4일 내 도착해요.'
      : `${categoryKo(category)} 카테고리의 오브제 ${filtered.length}점을 모았습니다. 카드를 누르면 큐레이션 노트와 배송 안내를 볼 수 있어요.`

  return (
    <div className="app" id="top">
      <div className="announcement" role="status">
        <span>{site.announcement}</span>
      </div>

      <Header
        activeCategory={category}
        onSelectCategory={selectCategory}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenWish={() => setWishOpen(true)}
        wishCount={wishlist.length}
      />

      <main>
        <Hero onShop={scrollToCollection} />

        <div className="ticker" aria-hidden="true">
          <div className="ticker-track">
            <span>CURATED BY EYE, NOT ALGORITHM</span>
            <span className="dot">✦</span>
            <span>FREE SHIPPING ON EVERYTHING</span>
            <span className="dot">✦</span>
            <span>3–4 DAYS TO YOUR DOOR</span>
            <span className="dot">✦</span>
            <span>SMARTSTORE CHECKOUT</span>
            <span className="dot">✦</span>
            <span>CURATED BY EYE, NOT ALGORITHM</span>
            <span className="dot">✦</span>
            <span>FREE SHIPPING ON EVERYTHING</span>
            <span className="dot">✦</span>
            <span>3–4 DAYS TO YOUR DOOR</span>
            <span className="dot">✦</span>
            <span>SMARTSTORE CHECKOUT</span>
            <span className="dot">✦</span>
          </div>
        </div>

        <section id="collection" className="collection" aria-labelledby="collection-title">
          <div className="collection-head">
            <div>
              <p className="eyebrow">
                01 — THE COLLECTION · {category} — {String(filtered.length).padStart(2, '0')} OBJECTS
              </p>
              <h2 id="collection-title" className="section-title">
                {collectionTitle}
              </h2>
            </div>
            <p className="collection-desc">{collectionDesc}</p>
          </div>

          {filtered.length === 0 ? (
            <div className="collection-empty">
              <p>이 카테고리의 오브제를 준비하고 있어요.</p>
              <button type="button" className="btn-ghost" onClick={() => selectCategory('ALL')}>
                전체 오브제 보기
              </button>
            </div>
          ) : (
            <div className="product-grid">
              {filtered.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onOpen={openProduct}
                  inWish={wishlist.includes(product.slug)}
                  onToggleWish={toggleWish}
                />
              ))}
            </div>
          )}
        </section>

        <EditorialBanner />

        <Lookbook onOpenProduct={openProduct} />
      </main>

      <Footer onSelectCategory={selectCategory} />

      {activeProduct && (
        <ProductDetail
          product={activeProduct}
          inWish={wishlist.includes(activeProduct.slug)}
          onToggleWish={toggleWish}
          onClose={closeProduct}
        />
      )}

      {searchOpen && (
        <SearchOverlay
          onClose={() => setSearchOpen(false)}
          onOpenProduct={openProduct}
        />
      )}

      {wishOpen && (
        <WishDrawer
          slugs={wishlist}
          onClose={() => setWishOpen(false)}
          onRemove={toggleWish}
          onOpenProduct={openProduct}
        />
      )}
    </div>
  )
}
