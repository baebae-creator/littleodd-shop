import { site } from '../config/site'
import { countByCategory } from '../lib/products'
import { HeartIcon, SearchIcon } from './Icons'

interface HeaderProps {
  activeCategory: string
  onSelectCategory: (key: string) => void
  onOpenSearch: () => void
  onOpenWish: () => void
  wishCount: number
}

export default function Header({
  activeCategory,
  onSelectCategory,
  onOpenSearch,
  onOpenWish,
  wishCount,
}: HeaderProps) {
  return (
    <header className="site-header" id="site-header">
      <div className="header-main">
        <nav className="primary-nav" aria-label="주요 메뉴">
          {site.nav.map((item) => (
            <a key={item.href} href={item.href} className="primary-nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <a className="brand" href="#top" aria-label={`${site.brand.name} 맨 위로`}>
          <span className="brand-name">{site.brand.name}</span>
          {site.brand.mark && <span className="brand-mark">{site.brand.mark}</span>}
        </a>

        <div className="header-tools">
          <button type="button" className="tool-btn" onClick={onOpenSearch} aria-label="검색 열기">
            <SearchIcon />
            <span className="tool-label">SEARCH</span>
          </button>
          <button
            type="button"
            className="tool-btn"
            onClick={onOpenWish}
            aria-label={`관심 리스트 열기 (${wishCount}개)`}
          >
            <HeartIcon filled={wishCount > 0} />
            <span className="tool-label">WISH</span>
            <span className="tool-count">{wishCount}</span>
          </button>
        </div>
      </div>

      <div className="cat-bar-wrap">
        <nav className="cat-bar" aria-label="카테고리 필터">
          {site.categories.map((cat) => {
            const active = activeCategory === cat.key
            return (
              <button
                key={cat.key}
                type="button"
                className={`cat-btn${active ? ' is-active' : ''}`}
                aria-pressed={active}
                onClick={() => onSelectCategory(cat.key)}
              >
                {cat.label}
                <sup className="cat-count">{countByCategory(cat.key)}</sup>
              </button>
            )
          })}
        </nav>
      </div>
    </header>
  )
}
