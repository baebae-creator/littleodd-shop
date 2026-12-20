/**
 * LITTLE ODD. — 사이트 설정 한 곳
 * ------------------------------------------------------------
 * 상호명·슬로건·스마트스토어 URL 등 브랜드 정보를 바꿀 때는
 * 이 파일의 brand / tagline / purchase 만 고치면 사이트 전체에 반영됩니다.
 *
 *  - 브랜드명·슬로건·스마트스토어 주소 : `brand`, `tagline`, `purchase`
 *  - 배송 안내 문구                   : `shipping`
 *  - 상단 공지 · 에디토리얼 배너       : `announcement`, `editorial`
 *  - 인스타 룩북 핸들                  : `instagram`
 * 상품 데이터는 `data/products.json`, 룩북은 `data/lookbook.json` 에서 읽습니다.
 */

export const site = {
  brand: {
    /** 상호명 — 로고·타이틀·푸터에 모두 쓰임 */
    name: 'LITTLE ODD.',
    /** 브랜드 옆 작은 마크 (비워두면 표시 안 함) */
    mark: 'SINCE 2026',
    /** 짧은 영문 서브 네임 */
    nameEn: 'Little Odd Objects',
  },

  /** 슬로건 — 히어로·푸터·메타 설명에 쓰임 */
  tagline: '작고, 조금 이상한 물건들.',

  /** 스마트스토어 연동 — 상품별 URL이 없을 때 쓰는 기본 구매 링크 */
  purchase: {
    /** 구매 버튼 라벨 */
    ctaLabel: '스마트스토어에서 구매하기',
    /** 스마트스토어 기본 URL (상품 상세의 purchase.url 이 비어 있으면 이 주소 사용) */
    smartstoreUrl: 'https://smartstore.naver.com/youngdarry',
    /** 스마트스토어 스토어명 */
    storeName: 'Galleryoungdae',
    /** 버튼 아래 작은 안내 */
    note: '결제와 배송은 네이버 스마트스토어에서 안전하게 진행됩니다.',
  },

  /** 상단 얇은 공지 바 (스크롤과 함께 사라짐) */
  announcement: '전 품목 무료배송 · 평일 오후 2시 이전 주문 시 3~4일 내 도착',

  /** 배송 안내 기본값 */
  shipping: {
    domesticLabel: '국내 배송',
    domesticValue: '3~4일 내 도착',
    overseasLabel: '해외 배송',
    overseasValue: '별도 문의 · 7~14일 소요',
    notice: '제주·도서산간 지역은 추가 배송비가 발생할 수 있습니다.',
  },

  /** 상단 내비게이션 (섹션 앵커) */
  nav: [
    { label: 'SHOP', href: '#collection' },
    { label: 'EDITORIAL', href: '#editorial' },
    { label: 'LOOKBOOK', href: '#lookbook' },
    { label: 'ABOUT', href: '#about' },
  ],

  /** 카테고리 필터 — data/products.json 의 category 값과 일치해야 함 */
  categories: [
    { key: 'ALL', label: 'ALL', ko: '전체' },
    { key: 'GLASSWARE', label: 'GLASSWARE', ko: '글라스' },
    { key: 'CERAMIC', label: 'CERAMIC', ko: '세라믹' },
    { key: 'OBJECT', label: 'OBJECT', ko: '오브제' },
    { key: 'FABRIC', label: 'FABRIC', ko: '패브릭' },
  ],

  /** 히어로 카피 */
  hero: {
    eyebrow: 'VOL. 01 — WINTER 2026 — SELECT SHOP',
    /** 큰 영문 디스플레이 (줄바꿈은 \n) */
    display: 'Quiet objects,\noddly collected.',
    /** 히어로 본문 */
    body: '고재의 선반과 ODOC의 매거진 사이. 매일 쓰는 물건이지만 어딘가 조금 낯선, 작은 오브제를 골라 모았습니다. 오늘 주문하면 3~4일 안에 문 앞에 도착해요.',
    image: 'images/editorial-banner.jpg',
    imageCaption: 'Photo — Weekly Selection, No. 01',
  },

  /** 하단 에디토리얼 배너 */
  editorial: {
    eyebrow: 'LITTLE ODD. EDITORIAL',
    heading: '공간의 온도를 바꾸는 건,\n크지 않은 것들입니다.',
    body: '비싸지 않아도, 눈에 띄지 않아도 좋습니다. 물 한 잔을 담는 자리, 수저를 내려놓는 자리, 벽에 가방을 거는 자리. 하루에 몇 번씩 손이 가는 곳에 작고 조금 이상한 물건을 하나씩 두어 보세요. 공간은 그렇게 아주 조금씩 달라집니다.',
    image: 'images/editorial-banner.jpg',
    ctaLabel: '스마트스토어에서 전체 보기',
    index: 'EDITORIAL — 01',
  },

  /** 인스타 룩북 섹션 */
  instagram: {
    handle: '@littleodd.shop',
    /** 실제 계정이 생기면 프로필 URL로 교체하세요 */
    url: 'https://www.instagram.com/',
    title: 'INSTAGRAM LOOKBOOK',
    body: '매주 새로운 오브제를 사진으로 남깁니다. 마음에 드는 컷을 누르면 해당 상품을 바로 볼 수 있어요.',
    footerNote: '본 페이지는 프로토타입으로, 일부 컷은 데모용 이미지입니다.',
  },

  /** 푸터 */
  footer: {
    about: 'LITTLE ODD.는 매일 쓰는 자리에 조금 낯선 물건을 두는 리빙·오브제 셀렉트샵입니다. 모든 상품은 네이버 스마트스토어를 통해 판매됩니다.',
    copyright: '© 2026 LITTLE ODD. All rights reserved.',
    info: [
      { label: '상호', value: 'LITTLE ODD.' },
      { label: '판매처', value: '네이버 스마트스토어 · Galleryoungdae' },
      { label: '배송', value: '전 품목 무료배송 · 3~4일 내 도착' },
    ],
  },
} as const

export type SiteConfig = typeof site
