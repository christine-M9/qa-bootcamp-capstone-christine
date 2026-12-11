# Release recommendation: Toolshop release 2.4, search, filter and sort

**Author:** Christine, QA
**Date:** Friday 11 December 2026

## Recommendation: hold

Do not release 2.4 yet. Search ignores the sort, the category filter and the price range the shopper chose. Those three things are the core of this release, and the product owner confirmed they must all work together.

This follows my release criteria ([test plan, section 7](test-plan.md#7-release-criteria)): any failing scenario behind a High impact risk means hold. S1, S2 and S3 are all behind High impact risks, and all three fail.

**This is conditional.** I tested the live site as a stand in for release 2.4, because I had no release candidate. The live site footer says v2.5, and the product owner has not confirmed it matches 2.4 ([assumption A1](test-plan.md#3-assumptions)). My recommendation holds only if 2.4 behaves like the live site.

## What I tested

I focused on search, filters and sort working together. On Wednesday I saw the riskiest failures there, and my top three risks were all in that area ([test plan, section 4](test-plan.md#4-risks)).

- **Automated, 8 tests:** S1, S2 and S3 in the UI. S6, S7 (both directions) and S11 in the API. A smoke test. They run in CI on every push. [Latest CI run](https://github.com/christine-M9/qa-bootcamp-capstone-christine/actions/runs/48744504189): green on 11 December, with the 4 defect tests as expected failures.
- **By hand:** S12, S14, S16 and the UI part of S19 ([test plan, section 9](test-plan.md#9-manual-results)).
- **Passing:** the price filter includes both edges ([S6](../tests/s6-price-filter-edges.spec.ts)). Price sort holds from page 1 to page 2, both ways ([S7](../tests/s7-price-sort-across-pages.spec.ts)). The price slider never lets min go above max ([s12slider.png](evidence/s12slider.png)). Two categories show products from both ([s16twocategories.png](evidence/s16twocategories.png)).

## What I found

| Defect | What happens | Severity | Evidence |
| --- | --- | --- | --- |
| D1 | Search ignores the chosen sort. The sort box still says "Price (Low - High)". | High | [Report](defects.md#defect-d1-search-ignores-the-chosen-sort), [test S1](../tests/s1-search-keeps-sort.spec.ts), [d1sort.png](evidence/d1sort.png) |
| D2 | Search clears the category filter. A hand saw shows after filtering to Power Tools. | High | [Report](defects.md#defect-d2-search-clears-the-category-filter), [test S2](../tests/s2-search-keeps-category.spec.ts), [d2category.png](evidence/d2category.png) |
| D3 | Search ignores the price range. The slider jumps back to 1 to 100. | High | [Report](defects.md#defect-d3-search-ignores-the-price-range), [test S3](../tests/s3-search-keeps-price-range.spec.ts), [d3pricerange.png](evidence/d3pricerange.png) |
| D4 | An unknown sort field returns 500 instead of a client error. | Medium | [Report](defects.md#defect-d4-unknown-sort-field-gives-a-server-error), [test S11](../tests/s11-unknown-sort-field.spec.ts) |

D1 to D3 failed on every run I made: 20 of 20 for S1, 10 of 10 for S2 and S3. They are not flaky.

Two possible defects need a product owner decision. They do not change my recommendation:

- **P2:** a search shorter than 3 or longer than 40 characters does nothing and shows no message ([report](defects.md#possible-defect-p2-short-or-long-searches-do-nothing-with-no-message), [s14percent.png](evidence/s14percent.png)).
- **P1:** the API had products priced below zero on Wednesday morning. Gone after the site reset, so not repeatable ([report](defects.md#possible-defect-p1-products-priced-below-1-in-the-api-not-repeatable-now)).

## What I did not test

I did not test 10 of my 20 scenarios ([what I built](test-plan.md#what-i-built-day-20)). Six of them are behind High impact risks:

- **S4:** the default list shows every product. Risk: expensive products are hidden and never sold.
- **S5 and S10:** category and search results match the API. Risk: shoppers see wrong products, and nobody notices.
- **S8:** name sort. **S9:** filter and sort stay on page 2. **S15:** capitals and part words in search. Risk: shoppers miss products or see them in the wrong order.

Also open:

- **Empty search in the API.** The product owner says an empty search shows the full catalogue. The UI keeps the full list, but the API returns 0 products ([manual results, S19](test-plan.md#9-manual-results), [s19emptysearch.png](evidence/s19emptysearch.png)). This needs a decision.
- **Speed (S18).** I did not measure it. While running the suite, some API calls took 17 to 18 seconds against a target of about 2 seconds. That is one shared site on one day, so it is a finding, not proof.
- **Out of scope:** phones, accessibility, other browsers, security and load ([test plan, section 2](test-plan.md#2-exclusions)).

If the team ships anyway, it accepts that shoppers will see products they filtered out, in an order they did not choose, and that the six High impact areas above are untested.

## What would change my mind

- **To ship with known risks:** D1, D2 and D3 are fixed, and S1, S2 and S3 pass. Their `test.fail()` marks will then report "expected to fail, but passed", which tells us to remove them. S4, S5, S8, S9, S10 and S15 also need to be run and pass, because my criteria need every High impact scenario to pass. The product owner accepts D4 and the open questions above.
- **To ship:** all of that, D4 fixed or accepted as Low, and the product owner confirms the live site matches release 2.4.

## What I would do next

1. Retest S1 to S3 as soon as D1 to D3 are fixed.
2. Automate S4, S5 and S10 first. They are the biggest untested High impact risks.
3. Ask the product owner about A1 (live site vs 2.4), the empty search API result, P1 and P2.
