export type CategoryKey = 'GLASSWARE' | 'CERAMIC' | 'OBJECT' | 'FABRIC'

export interface ShippingInfo {
  domestic: string
  overseas: string
}

export interface PurchaseInfo {
  channel: 'smartstore'
  /** 상품 개별 스마트스토어 URL. null 이면 src/config/site.ts 의 기본 스마트스토어 URL 사용 */
  url: string | null
}

export interface ExternalRef {
  /** sellerflow-mcp products.product_id (자동 동기화용) */
  sellerflowId: string | null
  /** 도매처 상품 코드 (자동 동기화용) */
  wholesaleCode: string | null
  status: 'SAMPLE' | 'ACTIVE' | 'SOLD_OUT' | 'SUSPENDED' | string
}

export interface Product {
  id: string
  no: string
  slug: string
  category: CategoryKey
  nameEn: string
  nameKo: string
  price: number
  currency: string
  badge: string | null
  image: string
  detailImage: string | null
  /** 흰 배경 상품컷을 아이보리 배경에 자연스럽게 얹기 위한 플래그 */
  blendOnIvory?: boolean
  lead: string
  story: string[]
  curationNote: string
  material: string
  size: string
  origin: string
  shipping: ShippingInfo
  purchase: PurchaseInfo
  external: ExternalRef
}

export interface ProductsFile {
  meta: {
    schemaVersion: number
    brand: string
    source: string
    updatedAt: string
    currency: string
    store: { name: string; url: string }
    note?: string
  }
  products: Product[]
}

export interface LookbookPost {
  image: string
  slug: string
  caption: string
  tag: string
}

export interface LookbookFile {
  meta: { title: string; handle: string; note?: string }
  posts: LookbookPost[]
}
