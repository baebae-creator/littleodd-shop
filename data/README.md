# data/ — 쇼룸 상품·룩북 데이터

쇼룸 사이트는 `data/products.json` 을 **그대로** 읽어 렌더링합니다 (`src/lib/products.ts`).
상품을 추가·수정·동기화할 때는 이 폴더의 JSON만 바꾸면 됩니다.

| 파일 | 용도 |
|---|---|
| `products.json` | 상품 원본 (9종 샘플) — 스키마는 `products.schema.json` |
| `lookbook.json` | 인스타 룩북 그리드 6컷 (상품 slug 연결) |
| `products.schema.json` | `products.json` 의 JSON Schema (편집기 자동완성·검증용) |

---

## sellerflow-mcp → products.json 매핑 (향후 자동 동기화)

`sellerflow-mcp` 의 SQLite(`data/sellerflow.db`) 테이블이나 export JSON을 아래처럼 매핑하면
쇼룸 상품이 자동으로 갱신되도록 설계했습니다.

### `products` 테이블 (sellerflow-mcp) → 쇼룸 상품

| 쇼룸 필드 (`data/products.json`) | sellerflow-mcp 원본 | 비고 |
|---|---|---|
| `external.sellerflowId` | `products.product_id` (예: `SF-3847E624`) | 매칭 키 |
| `external.wholesaleCode` | `products.wholesale_code` | 도매처 코드 |
| `external.status` | `products.status` (`ACTIVE`/`SUSPENDED` …) | `SOLD_OUT`·`SUSPENDED` 는 카드 숨김/품절 배지로 확장 |
| `nameKo` | `products.title_listing` | 노출용 상품명 |
| `price` | `products.selling_price` (원 단위 정수) | `formatPrice()` 가 `₩25,000` 로 표시 |
| `currency` | `meta.currency` (`KRW`) | |
| `image` | `products.image_url` 또는 `listing.payload_json` 이미지 | **로컬로 내려받아** `public/images/products/<no>-<slug>.jpg` 로 저장 (원격 URL 핫링크 금지) |
| `detailImage` | 상품 추가 이미지 1장 | 정사각 크롭 `public/images/products/detail-<no>.jpg` |
| `story` | `products.detail_points_json` (문자열 배열) | 3줄까지 그대로 노출 |
| `material` / `size` / `origin` | `payload_json` 의 상품 속성·`product_attributes` | 없으면 빈 문자열 |
| `lead` / `curationNote` | 수동 작성 (또는 promo `copy_presets` 활용) | 감도 문구는 사람이 다듬는 영역 |
| `purchase.url` | 스마트스토어 등록 후 개별 상품 URL | `null` 이면 `src/config/site.ts` 의 `smartstoreUrl` 사용 |
| `category` | `products.category` 문자열 → 아래 규칙으로 4개 중 매핑 | `GLASSWARE` / `CERAMIC` / `OBJECT` / `FABRIC` |

### 카테고리 매핑 규칙(제안)

- `GLASSWARE` ← 유리·잔·글라스 (category/title 에 `유리`, `글라스`, `컵` 포함)
- `CERAMIC` ← 도자기·세라믹·테라코타 (`세라믹`, `도자기`, `머그`, `화병`, `테라코타`)
- `FABRIC` ← 린넨·패브릭·패드·러너 (`린넨`, `패브릭`, `패드`, `커튼`, `러너`)
- `OBJECT` ← 그 외 소품·오브제 (`수저받침`, `트레이`, `행거`, `홀더`, `오브제` …)

### 동기화 예시 (개념)

```js
// sellerflow-mcp export JSON (products 행 배열) → data/products.json 병합
const cur = JSON.parse(readFileSync('data/products.json', 'utf8'))
for (const row of sellerflowRows) {
  const i = cur.products.findIndex((p) => p.external.sellerflowId === row.product_id)
  if (i < 0) continue // 새 상품은 no·slug·스토리·이미지를 채워 append
  cur.products[i].nameKo = row.title_listing
  cur.products[i].price = row.selling_price
  cur.products[i].external.status = row.status
}
writeFileSync('data/products.json', JSON.stringify(cur, null, 2) + '\n')
```

> 지금 9종은 모두 `external.status: "SAMPLE"` 인 **큐레이션 샘플**입니다.
> 실제 등록 상품(`SF-…`)을 연결하면 `sellerflowId`·`wholesaleCode`·`status` 가 채워집니다.

---

## 자주 쓰는 수정

- **가격 바꾸기**: `products[i].price` (정수, 원). 표시 포맷은 `formatPrice()` 가 처리.
- **카테고리 바꾸기**: `products[i].category` 를 `GLASSWARE`·`CERAMIC`·`OBJECT`·`FABRIC` 중 하나로.
- **상품 개별 스마트스토어 링크**: `products[i].purchase.url` 에 전체 URL. 비우면(`null`) 기본 스토어로.
- **새 상품 추가**: `products` 배열에 객체 하나 추가 → `no`(다음 2자리), `slug`, `id`, 이미지 파일(`public/images/products/`) 넣고 빌드.
- **룩북 컷**: `lookbook.json` 의 `posts` 에 `{ image, slug, caption, tag }` 추가. `slug` 가 상품과 일치하면 클릭 시 상세 모달이 열립니다.
- 수정 후: `npm run build && rm -rf docs && cp -r dist docs && touch docs/.nojekyll` → 커밋·푸시.
