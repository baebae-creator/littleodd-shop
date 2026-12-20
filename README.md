# LITTLE ODD. — 리빙·오브제 셀렉트샵 쇼룸 (프로토타입)

고재(GOJAE) · ZARA HOME · ODOC 레퍼런스 톤의 **에디토리얼 리빙·오브제 셀렉트샵 쇼룸 웹사이트**입니다.
주문·결제는 자체 PG 없이 **네이버 스마트스토어(`Galleryoungdae`)** 로 연결됩니다.

- 라이브 (GitHub Pages): https://baebae-creator.github.io/littleodd-shop/
- 저장소: https://github.com/baebae-creator/littleodd-shop
- 스택: Vite 5 + React 18 + TypeScript (정적 빌드 → `dist/`)
- 배포 산출물: `docs/` (GitHub Pages `main` 브랜치 `/docs`)

---

## 한눈에 보기

| 구역 | 내용 |
|---|---|
| 상단 공지 | 전 품목 무료배송 · 오후 2시 이전 주문 시 3~4일 내 도착 (`site.announcement`) |
| 헤더 | 브랜드 워드마크 + 내비(SHOP·EDITORIAL·LOOKBOOK·ABOUT) + 검색 / 관심 리스트(장바구니) 드로어 + 카테고리 필터(`ALL`·`GLASSWARE`·`CERAMIC`·`OBJECT`·`FABRIC`) |
| 히어로 | 에디토리얼 카피 + 4:5 이미지 (`site.hero`) |
| 상품 그리드 | 4:5 큰 사진 + 블랙 가격 배지(`₩25,000`) + `No.XX` 넘버링 + 영문 타이틀 + 3줄 큐레이션 스토리텔링 |
| 상품 상세 모달 | 큰 사진 + 디테일 컷 + CURATION NOTE + 스펙(소재·사이즈·원산지) + 배송 안내(국내 3~4일 / 해외 구분) + **스마트스토어에서 구매하기 CTA** |
| 검색 오버레이 | 실시간 검색(이름·카테고리·스토리·소재) + 추천 키워드 칩 |
| 관심 리스트 드로어 | 담기/빼기, 합계, 스마트스토어 CTA (localStorage 유지) |
| 에디토리얼 배너 | 다크 차콜 + 4:5 이미지 스플릿 (`site.editorial`) |
| 인스타 룩북 | 6컷 정사각 그리드, 컷을 누르면 해당 상품 상세로 이동 (`data/lookbook.json`) |
| 푸터 | ABOUT + SHOP/HELP/INFO + 대형 워드마크 |

---

## 폴더 구조

```
littleodd-shop/
├─ data/
│  ├─ products.json        ← 상품 원본 (사이트가 "그대로" 읽는 유일한 소스)
│  ├─ products.schema.json ← 위 파일의 JSON Schema
│  ├─ lookbook.json        ← 인스타 룩북 그리드
│  └─ README.md            ← sellerflow-mcp → products.json 매핑 가이드
├─ public/
│  ├─ favicon.svg
│  └─ images/
│     ├─ editorial-banner.jpg / og-cover.jpg
│     ├─ products/01~09-*.jpg, detail-*.jpg
│     └─ lookbook/lookbook-1~6.jpg
├─ src/
│  ├─ config/site.ts       ← 상호명·슬로건·스마트스토어 URL 등 "한 곳에서 교체"
│  ├─ lib/products.ts      ← data/*.json 로더 + 가격 포맷 + 검색 + 구매 URL 해석
│  ├─ types.ts
│  ├─ App.tsx
│  ├─ styles.css
│  └─ components/ (Header, Hero, ProductCard, ProductDetail, SearchOverlay, WishDrawer, EditorialBanner, Lookbook, Footer, Icons)
├─ docs/                   ← `npm run build` 후 dist 를 복사해 둔 GitHub Pages 배포본
├─ index.html
├─ package.json / tsconfig.json / vite.config.ts
└─ screenshots/            ← 배포 URL 실측 스크린샷 (데스크톱·모바일)
```

---

## 브랜드 정보 바꾸기 — `src/config/site.ts`

상호명·슬로건·스마트스토어 URL 등을 바꿀 때는 **`src/config/site.ts` 한 파일만** 고치면 됩니다.

```ts
export const site = {
  brand: { name: 'LITTLE ODD.', mark: 'SINCE 2026', nameEn: 'Little Odd Objects' },
  tagline: '작고, 조금 이상한 물건들.',
  purchase: {
    ctaLabel: '스마트스토어에서 구매하기',
    smartstoreUrl: 'https://smartstore.naver.com/youngdarry',   // ← 스마트스토어 주소
    storeName: 'Galleryoungdae',
    note: '결제와 배송은 네이버 스마트스토어에서 안전하게 진행됩니다.',
  },
  announcement: '전 품목 무료배송 · 평일 오후 2시 이전 주문 시 3~4일 내 도착',
  shipping: { ... },       // 국내/해외 배송 문구
  categories: [ ... ],     // 카테고리 필터 (products.json 의 category 와 일치)
  hero: { ... }, editorial: { ... }, instagram: { ... }, footer: { ... },
}
```

- 브랜드명을 바꾸면 헤더·푸터·타이틀·상세 모달 상단까지 전부 따라 바뀝니다.
- 스마트스토어 주소를 바꾸면 모든 "스마트스토어에서 구매하기" CTA(상세 모달 · 관심 리스트 · 에디토리얼 배너 · 푸터)가 한 번에 바뀝니다.
- 인스타 핸들·URL은 `site.instagram` 에서 교체합니다 (현재 `@littleodd.shop` 은 임시 핸들).

---

## 상품 데이터 — `data/products.json`

`src/lib/products.ts` 가 빌드 타임에 이 파일을 JSON import 해서 그대로 렌더링합니다.
즉, **JSON만 고치고 다시 빌드하면 사이트에 반영**됩니다.

### 상품 1개의 필드

| 필드 | 설명 | 예 |
|---|---|---|
| `id` / `no` | 내부 ID · 넘버링(2자리) | `LO-01` / `01` |
| `slug` | 상세 모달 hash (`#/object/<slug>`) | `stainless-holder-glass` |
| `category` | `GLASSWARE` \| `CERAMIC` \| `OBJECT` \| `FABRIC` | `GLASSWARE` |
| `nameEn` / `nameKo` | 영문 타이틀(세리프) · 한글 이름 | `Stainless Holder Glass` / `스테인리스 홀더 글라스` |
| `price` / `currency` | 가격(정수) · 통화 | `25000` / `KRW` |
| `badge` | `NEW` / `BEST` 등 (없으면 `null`) | `NEW` |
| `image` | 4:5 대표 이미지 (`public/` 기준 경로) | `images/products/01-stainless-holder-glass.jpg` |
| `detailImage` | 정사각 디테일 컷 (없으면 `null`) | `images/products/detail-01.jpg` |
| `blendOnIvory` | 흰 배경 컷을 아이보리 배경에 multiply 합성 | `true` |
| `lead` | 한 줄 리드 문장 | `스틸이 유리를 감싸 올린, 한 잔의 균형.` |
| `story` | 카드에 보이는 2~3줄 스토리 배열 | `["...", "...", "..."]` |
| `curationNote` | 상세 모달의 CURATION NOTE | `...` |
| `material` / `size` / `origin` | 스펙 표 | `스테인리스 스틸 · 투명 유리` |
| `shipping` | `{ domestic, overseas }` | `3~4일 내 도착 (...)` |
| `purchase` | `{ channel: 'smartstore', url: string \| null }` — **`url` 이 null 이면 `site.purchase.smartstoreUrl` 사용** | `null` |
| `external` | sellerflow-mcp 동기화용 참조 (`sellerflowId`, `wholesaleCode`, `status`) | `SAMPLE` |

> **개별 상품 URL 전환**: 스마트스토어에 상품이 등록되어 개별 주소가 생기면
> 해당 상품의 `purchase.url` 에 `https://smartstore.naver.com/youngdarry/products/123456` 를 넣어 주면
> 그 상품의 구매 버튼만 개별 상품 페이지로 연결됩니다. (스키마 분리 완료)
>
> **자체 PG 결제 전환**: `purchase.channel` 을 늘리고 `lib/products.ts` 의 `purchaseUrl()` 만 바꾸면
> 카드 전체가 같은 필드를 그대로 쓰기 때문에 UI 변경 없이 교체할 수 있습니다.

### sellerflow-mcp 와의 자동 동기화

`data/README.md` 에 `sellerflow-mcp` 의 `products` / `imported_catalog` 컬럼 → 쇼룸 필드 매핑표를 정리해 두었습니다.
`external.sellerflowId` / `external.wholesaleCode` 가 비어 있지 않으면 같은 상품으로 보고 덮어쓸 수 있습니다.

---

## 로컬 개발 · 빌드

Node 20+ 필요. (워크스페이스에서는 `/workspace/tools/node/node-v24.11.0-linux-x64/bin` 사용)

```bash
cd littleodd-shop
npm install
npm run dev        # http://localhost:5173/littleodd-shop/
npm run build      # tsc --noEmit && vite build  → dist/
npm run preview    # http://localhost:4173/littleodd-shop/
```

- `vite.config.ts` 의 `base` 는 기본 `'/littleodd-shop/'` (GitHub Pages 프로젝트 사이트 경로).
  루트 도메인(Vercel 등)에 배포할 때는 `VITE_BASE=/ npm run build` 로 빌드하면 됩니다.
- 모든 정적 자산 경로는 `asset('images/...')` 헬퍼로 `BASE_URL` 을 붙여 씁니다.

---

## 배포 (GitHub Pages)

1. `npm run build`
2. `rm -rf docs && cp -r dist docs && touch docs/.nojekyll`
3. `git add -A && git commit -m "..." && git push origin main`
4. GitHub → Settings → Pages: Source = **Deploy from a branch**, Branch = `main`, Folder = **`/docs`**
   (API: `gh api -X POST repos/baebae-creator/littleodd-shop/pages -f 'source[branch]=main' -f 'source[path]=/docs'`)

공개 URL: **https://baebae-creator.github.io/littleodd-shop/**

### Vercel 대안 (토큰이 유효할 때)

```bash
export PATH=/workspace/tools/node/node-v24.11.0-linux-x64/bin:/workspace/tools/npm/bin:$PATH
VITE_BASE=/ npm run build
vercel deploy dist --prod --yes --project littleodd-shop --scope bae-d633 --token "$VERCEL_TOKEN"
```

> 워크스페이스의 기존 Vercel 토큰(`.secrets/vercel-token`, `exam-apps-deploy-2026-12-05`)은
> 2026-12-12 만료되어 이번 배포는 **GitHub Pages** 로 진행했습니다.

---

## 이미지 · 라이선스 메모 (프로토타입)

프로토타입용 샘플 이미지입니다. 실제 상품 사진·로고로 교체하기 전까지는 데모용으로만 쓰세요.
상품 카드 · 룩북의 모든 이미지는 로컬 파일(`public/images/...`)이라 깨진 URL 이 없습니다.

| 상품 | 이미지 출처 |
|---|---|
| 01 스테인리스 홀더 글라스 | 자체 생성 (`images` 도구, 2026-12-20) |
| 02 버블 글라스 | 자체 생성 |
| 03 조개 수저받침 트레이 | 자체 생성 |
| 04 자개 파우더 셰이커 | 자체 생성 |
| 05 핸드페인팅 세라믹 머그 | Pexels #30225373 (Pexels License) |
| 06 대리석 에그홀더 | NORDAL `ISOP egg cup – white marble` 제품컷 (데모용) |
| 07 테라코타 화병 | Pexels #8419716 (Pexels License) |
| 08 백조 빈티지 행거 | Pixabay #1473756 — Peggy_Marco (Pixabay Content License) |
| 09 빈티지 린넨 러너 | Pexels #32795036 (Pexels License) |
| 히어로 / 에디토리얼 배너 | Pexels #4207788 (Pexels License) |
| 룩북 6컷 · 디테일 컷 | 위 상품 이미지의 정사각/확대 크롭 |

---

## 남은 것 (실서비스 전)

- 스마트스토어 실제 등록 상품의 사진·가격·URL 로 `data/products.json` 교체 (`purchase.url` 포함)
- 실제 상호명·인스타 핸들 확정 후 `src/config/site.ts` 교체
- 상품 이미지 실사 촬영본으로 교체 (현재 06 은 데모용 브랜드 제품컷)
- 홈페이지 주문/결제는 스마트스토어로 유지(사업자등록 전 자체 PG 불가), 사업자등록 후 자체 결제 전환 검토
