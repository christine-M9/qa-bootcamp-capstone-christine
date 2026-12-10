# Defects: Toolshop release 2.4, search, filter and sort

Found on 10 December on https://practicesoftwaretesting.com. Each defect has a test that is marked `test.fail()` with its ID, so the suite stays green while the defect is open. When a defect is fixed, the test fails with "expected to fail, but passed", which tells us to remove the mark.

| ID | Title | Severity | Steps | Expected | Actual | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| D1 | Search ignores the chosen sort | High | Choose Price (Low - High). Search "drill". | Results stay sorted by price, low to high. | Results come back in the default order. The UI sends only `{"q":"drill"}`. | `tests/s1-search-keeps-sort.spec.ts` |
| D2 | Search clears the category filter | High | Tick Power Tools. Search "saw". | Power Tools stays ticked. Only Circular Saw shows. | Power Tools is unticked, and Wood Saw (a hand tool) shows too. | `tests/s2-search-keeps-category.spec.ts` |
| D3 | Search ignores the price range | High | Lower the max price to 80. Search "drill". | Only drills from 1 to 80 show. | Drills at 119.24 and 125.23 show too, and the slider jumps back to 100. | `tests/s3-search-keeps-price-range.spec.ts` |
| D4 | Unknown sort field gives a server error | Medium | Call `GET /products?sort=bogus,asc`. | A 4xx client error with a clear message. | 500 "Something went wrong". | `tests/s11-unknown-sort-field.spec.ts` |

Possible defects that need a product owner decision (P1 and P2) are in section 8 of `docs/test-plan.md`.
