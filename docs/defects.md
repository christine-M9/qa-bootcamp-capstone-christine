# Defects: Toolshop release 2.4, search, filter and sort

Found on 10 December while testing the live Toolshop at https://practicesoftwaretesting.com (footer: v2.5, built 2026-11-26). Each confirmed defect has a test marked `test.fail()` with its ID and a comment, so the suite stays green while the defect is open. When a defect is fixed, its test reports "expected to fail, but passed", which tells us to remove the mark.

Screenshots are in `docs/evidence/`.

| ID | Title | Severity |
| --- | --- | --- |
| D1 | Search ignores the chosen sort | High |
| D2 | Search clears the category filter | High |
| D3 | Search ignores the price range | High |
| D4 | Unknown sort field gives a server error | Medium |
| P2 | Search with fewer than 3 or more than 40 characters does nothing, with no message | Low, needs a product owner decision |
| P1 | Products priced below 1 in the API | Not repeatable since the site reset |

## Defect D1: Search ignores the chosen sort

- **Where:** home page product list (UI), and `/products/search` (API)
- **Environment:** Chromium (Playwright 1.65.1), Windows 11, 10 December 2026, https://practicesoftwaretesting.com
- **Steps to repeat:**
  1. Open https://practicesoftwaretesting.com.
  2. In Sort, choose "Price (Low - High)". The list sorts correctly.
  3. Type "drill" in Search and press Search.
- **Expected:** the drills show from cheapest to dearest: 46.50, 66.54, 119.24, 125.23. The sort box still says "Price (Low - High)". (Source: product owner's answers, 10 December: search, filters and sort all apply together.)
- **Actual:** the drills show in the default order: 125.23, 66.54, 119.24, 46.50. The sort box still says "Price (Low - High)", so the page claims a sort that is not applied. The UI sends only `{"q":"drill"}` to `/products/search`. Calling the API with `sort=price,asc` gives the same unsorted order, so the API ignores the sort on search too.
- **Evidence:** `docs/evidence/d1sort.png`; test `tests/s1-search-keeps-sort.spec.ts` (20 of 20 runs fail at the sort check)
- **Severity:** High. A shopper looking for the cheapest drill sees the wrong order and may pay more. The page says the list is sorted when it is not. It affects every search.

## Defect D2: Search clears the category filter

- **Where:** home page product list, category filter and search (UI)
- **Environment:** Chromium (Playwright 1.65.1), Windows 11, 10 December 2026, https://practicesoftwaretesting.com
- **Steps to repeat:**
  1. Open https://practicesoftwaretesting.com.
  2. Under "By category", tick Power Tools. Only power tools show.
  3. Type "saw" in Search and press Search.
- **Expected:** Power Tools is still ticked. Only Circular Saw (a power tool) shows. (Source: product owner's answers, 10 December: search, category and price filters all apply together.)
- **Actual:** every category box is unticked. Wood Saw (a hand tool, 12.18) shows next to Circular Saw (80.19). The filter is lost without any message.
- **Evidence:** `docs/evidence/d2category.png`; test `tests/s2-search-keeps-category.spec.ts` (10 of 10 runs fail: "Power Tools should still be ticked", and "Wood Saw" is in the results)
- **Severity:** High. Search and filters are the core of release 2.4. A shopper who narrowed down to power tools gets products they excluded, and has to tick the filter again after every search.

## Defect D3: Search ignores the price range

- **Where:** home page product list, price range slider and search (UI)
- **Environment:** Chromium (Playwright 1.65.1), Windows 11, 10 December 2026, https://practicesoftwaretesting.com
- **Steps to repeat:**
  1. Open https://practicesoftwaretesting.com.
  2. Click the right handle of the Price Range slider and press Page Down once. The max goes from 100 to 80, and the list reloads.
  3. Type "drill" in Search and press Search.
- **Expected:** only drills from 1 to 80 show: Cordless Drill 24V (66.54) and Cordless Drill 12V (46.50). The slider still shows 1 to 80. (Source: product owner's answers, 10 December: search, category and price filters all apply together, and both ends of the range are included.)
- **Actual:** all 4 drills show, including Cordless Drill 20V (125.23) and Cordless Drill 18V (119.24). The slider jumps back to 1 to 100.
- **Evidence:** `docs/evidence/d3pricerange.png`; test `tests/s3-search-keeps-price-range.spec.ts` (10 of 10 runs fail: the slider shows max 100, not 80, and two drills above 80 show)
- **Severity:** High. A shopper with a budget sees products they cannot afford, and the range they set is silently reset.

## Defect D4: Unknown sort field gives a server error

- **Where:** API endpoint `GET /products`
- **Environment:** Playwright request (1.65.1) and curl, 10 December 2026, https://api.practicesoftwaretesting.com
- **Steps to repeat:**
  1. Call `GET https://api.practicesoftwaretesting.com/products?sort=bogus,asc`.
- **Expected:** a 4xx client error with a message that says what is wrong, such as 400 "unknown sort field". (Source: HTTP standard RFC 9110, sections 15.5 and 15.6: 4xx means the client sent something wrong, 5xx means the server failed. My assumption A17 expects 400 with a clear message; the product owner has not answered that question.)
- **Actual:** `HTTP/1.1 500 Internal Server Error` with body `{"message":"Something went wrong"}`. A valid field with a bad direction (`sort=price,bogus`) is accepted and ignored.
- **Evidence:** the response above, from curl on 10 December; test `tests/s11-unknown-sort-field.spec.ts` (fails with "Received: 500")
- **Severity:** Medium. Shoppers do not type sort fields, so they rarely see it. But a 500 hides the real cause from client developers, can set off server alerts, and suggests the input reaches the database query without being checked.

## Possible defect P2: Short or long searches do nothing, with no message

- **Where:** home page Search box (UI)
- **Environment:** Chromium (Playwright 1.65.1), Windows 11, 10 December 2026, https://practicesoftwaretesting.com
- **Steps to repeat:**
  1. Open https://practicesoftwaretesting.com.
  2. Type "%" (or any text of 1 or 2 characters, or more than 40) in Search and press Search.
- **Expected:** the search runs, or the page says why it cannot (for example "Enter at least 3 characters"). (Source: my assumption A22. No rule in the release notes or the product owner's answers limits the search length.)
- **Actual:** no request is sent and no message shows. The old product list stays, so the shopper may think the search ran. The box only accepts 3 to 40 characters; Angular marks it `ng-invalid` but nothing on screen says so.
- **Evidence:** `docs/evidence/s14percent.png`; manual check, section 9 of `docs/test-plan.md`
- **Severity:** Low. Most searches are 3 to 40 characters. But a short search like "saw" works while "3m" silently does not, which is confusing. Needs a product owner decision: is the limit intended, and should a message show?

## Possible defect P1: Products priced below 1 in the API (not repeatable now)

- **Where:** API endpoint `GET /products?sort=price,asc`
- **Environment:** curl and Playwright request, 10 December 2026 (morning), https://api.practicesoftwaretesting.com
- **Steps to repeat:**
  1. Call `GET https://api.practicesoftwaretesting.com/products?sort=price,asc`.
- **Expected:** no product costs less than zero. (Source: my assumption; a price below zero makes no sense in a shop.)
- **Actual:** in the morning the list started with products priced -50 and 0, named "Hunt ...". The UI did not show them, because its price range starts at 1. After the site reset later the same day, they were gone; the cheapest product is now Washers at 3.55.
- **Evidence:** noted in section 8 of `docs/test-plan.md` while writing S7. No screenshot was taken before the reset.
- **Severity:** Not rated, because I cannot repeat it. The products were probably added by another user of the shared live site, so the open question for the product owner is whether the API should accept a negative price at all.
