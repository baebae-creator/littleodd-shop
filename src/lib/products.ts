import productsFile from '../../data/products.json'
import lookbookFile from '../../data/lookbook.json'
import { site } from '../config/site'
import type { CategoryKey, LookbookFile, ProductsFile, Product } from '../types'

/** data/products.json 을 그대로 읽어옵니다 (빌드 타임에 번들에 포함). */
export const catalog = productsFile as unknown as ProductsFile
export const lookbook = lookbookFile as unknown as LookbookFile
export const products: Product[] = catalog.products

/** public/ 아래 정적 파일 경로에 Vite base 를 붙여줍니다. */
export function asset(path: string): string {
  const base = import.meta.env.BASE_URL || '/'
  return `${base.replace(/\/$/, '')}/${path.replace(/^\//, '')}`
}

/** 25000 -> "₩25,000" */
export function formatPrice(price: number, currency = 'KRW'): string {
  if (currency === 'KRW') return `₩${price.toLocaleString('ko-KR')}`
  return `${currency} ${price.toLocaleString('en-US')}`
}

export function categoryLabel(key: string): string {
  return site.categories.find((c) => c.key === key)?.label ?? key
}

export function categoryKo(key: string): string {
  return site.categories.find((c) => c.key === key)?.ko ?? key
}

/** 카테고리별 상품 수 (ALL 포함) */
export function countByCategory(key: string): number {
  if (key === 'ALL') return products.length
  return products.filter((p) => p.category === (key as CategoryKey)).length
}

/** 상품별 스마트스토어 URL — 개별 URL이 없으면 기본 스마트스토어로 */
export function purchaseUrl(product: Product): string {
  return product.purchase.url?.trim() ? product.purchase.url : site.purchase.smartstoreUrl
}

/** 검색 — 이름(영/한), 카테고리, 스토리, 소재, 컬링노트에서 찾기 */
export function searchProducts(query: string): Product[] {
  const q = query.trim().toLowerCase()
  if (!q) return products
  return products.filter((p) => {
    const hay = [
      p.nameEn,
      p.nameKo,
      p.category,
      p.category.toLowerCase(),
      p.lead,
      p.material,
      p.origin,
      p.curationNote,
      ...p.story,
    ]
      .join(' ')
      .toLowerCase()
    return q.split(/\s+/).every((word) => hay.includes(word))
  })
}

export function findProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}
