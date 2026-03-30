
# Fix Shopify Product Display -- Show Real Products From Store

## Problem Diagnosis

The 2 Shopify products (adult jersey at 1990 Kc and kids jersey at 1490 Kc) are not appearing because:

1. **Tag-based queries return empty**: Pages query for tags like `sleva`, `novinka` but your products only have tags `domaci, dresy`. The Shopify API returns 0 results, so the app falls back to mock data.
2. **No "fetch all" fallback**: No page fetches ALL products without a tag/collection filter, so the 2 jerseys never appear anywhere.
3. **Dresy page bypassed entirely**: The `/dresy` page uses the `JerseyCustomizer` component with hardcoded mock data and never calls `useShopifyProducts`.
4. **Product detail pages can't find Shopify products**: `GenericProductDetailPage` tries to fetch by handle but then falls back to mock data lookup which won't contain Shopify-only products.

## Solution: Fetch-First, Tag-Aware Approach

Instead of requiring specific tags to display products, we flip the logic:

- **Category pages fetch ALL Shopify products** (no tag filter), then filter client-side by `productType` tag (e.g. `dresy`, `cepice`, `saly`)
- **Special pages** (Novinky, Slevy) still filter by tag but gracefully show all products if no tagged products exist
- **Product detail pages** always try Shopify first by handle

## Changes

### 1. Update `useShopifyProducts` hook
- Add a new option `productTypeFilter` that fetches ALL products, then filters client-side by the `productType` field from the mapper
- Remove the rigid `tag:xxx` query approach for category pages
- Keep tag queries as optional enhancement for Novinky/Slevy

### 2. Update Product Mapper (`product-mapper.ts`)
- Add `images` array (all product images, not just first) for gallery display
- Add `variantId` to support direct Shopify cart integration
- Add `descriptionHtml` pass-through for rich product descriptions
- Map `Pohlaví` (gender) option from variants to the product's `gender` field
- Ensure `Velikost` option parsing works (already handled)

### 3. Extend `Product` interface (`products.ts`)
- Add optional `images: string[]` for multi-image gallery
- Add optional `shopifyVariantId: string` for cart checkout
- Add optional `descriptionHtml: string` for rich descriptions

### 4. Update Category Pages to use Shopify data

**DresyPage** -- the biggest change:
- Fetch products with tag `dresy` from Shopify
- Pass Shopify products into `JerseyCustomizer` or replace with a product grid showing the 2 jerseys
- Fall back to existing mock customizer if no Shopify products

**All other category pages** (SalyPage, CepicePage, ObleceniPage, DoplnkyPage):
- Change from `tagFilter: 'xxx'` to fetching all products, filtering by `productType`
- Products with tag `dresy` appear on Dresy, `saly` on Saly, etc.

**NovinkyPage, SlevyPage**:
- Keep tag-based filtering but add a fallback: if `tag:novinka` returns 0, fetch all products instead

### 5. Update GenericProductDetailPage
- Pass all Shopify image URLs to `ProductGallery` for multi-image display
- Pass `descriptionHtml` for rich product descriptions
- Pass variant data for proper cart integration

### 6. Update ProductGallery component
- Accept `images: string[]` array instead of single `image` string
- Show thumbnail strip for multiple product photos

### 7. Update ProductDetails component
- Use `descriptionHtml` (rendered safely) when available, fall back to plain text `description`
- Show gender/color options from Shopify variants when available

## Technical Details

### Shopify Product Data Available
```text
Product 1: "Dres FC Zbrojovka Brno 25/26 domaci"
  - Handle: basic-tricko-zbrojovka
  - Price: 1990 Kc
  - Tags: domaci, dresy
  - Options: Velikost (XS-XXL), Pohlavi (Muzi/Zeny/Deti), Barva (Cerveno-bila)
  - 18 variants (6 sizes x 3 genders)

Product 2: "Detsky dres FC Zbrojovka Brno 25/26 domaci"
  - Handle: detsky-dres-fc-zbrojovka-brno-25-26-domaci
  - Price: 1490 Kc
  - Tags: domaci, dresy
  - Options: Velikost (XS-L), Pohlavi (Deti), Barva (Cerveno-bila)
  - 4 variants (4 sizes x 1 gender)
```

### Files to modify
- `src/lib/products.ts` -- extend Product interface
- `src/lib/product-mapper.ts` -- map images array, variantId, descriptionHtml, gender from options
- `src/hooks/useShopifyProducts.ts` -- add `productTypeFilter`, remove rigid tag-only approach
- `src/pages/DresyPage.tsx` -- integrate Shopify jersey products
- `src/pages/SalyPage.tsx` -- fetch by productType instead of collection
- `src/pages/CepicePage.tsx` -- same pattern
- `src/pages/ObleceniPage.tsx` -- same pattern
- `src/pages/DoplnkyPage.tsx` -- same pattern
- `src/pages/NovinkyPage.tsx` -- fallback when no tagged products
- `src/pages/SlevyPage.tsx` -- fallback when no tagged products
- `src/pages/GenericProductDetailPage.tsx` -- pass images array and rich description
- `src/components/product/ProductGallery.tsx` -- accept images array
- `src/components/product/ProductDetails.tsx` -- render HTML description

### Result
After these changes, visiting `/dresy` will show the 2 real Shopify jerseys. As you add more products to Shopify with appropriate tags (`saly`, `cepice`, `obleceni`, `doplnky`, `novinka`, `sleva`), they will automatically appear on the matching category pages. Mock data remains as fallback for categories with no Shopify products yet.
