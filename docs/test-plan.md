# Test plan: Toolshop release 2.4, product search, filter and sort

**Author:** Christine, QA
**Status:** Draft, Day 18 (9 December 2026). Updated Day 19 (10 December 2026) after the product owner's answers. Updated Day 20 (11 December 2026) to mark what I automated, tested by hand and skipped (section 5, "What I built").
**Release decision:** due Friday 11 December 2026 (ship, hold, or ship with known risks)

Release 2.4 changes how shoppers find products: search by name, filter by category and price range, and sort by name and price. I have no release candidate and no source code, so I test the live site and its API as a stand in for the release. My recommendation rests on the live site matching release 2.4 (see A1).

## 1. Scope

I test these behaviours. Each one comes from the product owner's brief. I use the IDs as sources in the scenarios.

| ID | Behaviour I will test | Source |
| --- | --- | --- |
| R1 | A shopper can search for a product by name | Brief, line 1 |
| R2 | A shopper can filter results by category | Brief, line 2 |
| R3 | A shopper can filter results by price range | Brief, line 2 |
| R4 | A shopper can sort results by name, both ways | Brief, line 3 |
| R5 | A shopper can sort results by price, both ways | Brief, line 3 |
| R6 | Search, filters and sort work together, also across pages | Implied by lines 1 to 3 |
| R7 | Results are accurate: the UI shows what was asked for, and matches the API | Brief, line 4 |
| R8 | Results are quick: response times are recorded as information only | Brief, line 4 |
| R9 | Results are easy to understand: result count and a clear "no results" message | Brief, line 4 |
| R10 | Spaces at the start or end of a search are ignored | Product owner's answers, 10 December |
| R11 | Special characters in a search are treated as plain text and never break the page | Product owner's answers, 10 December |

This covers 17 of my 22 ranked risks, including all four High and High risks (see section 4).

## 2. Exclusions

### Risks I will not test

| Risk | What could go wrong | Why I am not testing it |
| --- | --- | --- |
| 9 | The live site does not match release 2.4 | I have no release candidate, so no test can check this. I asked the product owner (Q1). My recommendation will depend on it. |
| 11 | Test data products ("TDO ...") show in the catalogue | This is catalogue data, not how search, filter or sort work. I cannot change the product. I will report it as an observation. |
| 17 | The search term disappears after searching | Low impact, not a wrong result. It is in my exploration notes. I will check it only if time is left. |
| 18 | Results load slowly | The target is now about 2 seconds (product owner). I have no load testing tools, so S18 only records times and flags any over 2 seconds. One run on a shared site is not proof, so a slow result is a finding, not a failed test. |
| 20 | Out of stock products are missing or sorted wrongly | Stock is not part of the brief, and it looked right today. |

### Also out of scope

These are not in the brief:

- Other filters and sorts: brand, eco friendly, CO₂ rating and rental products
- Other parts of the shop: product pages, cart, checkout and sign in
- Other browsers and languages
- Phones and accessibility. The product owner says these are not decided for this release (A23).
- Security and load testing

## 3. Assumptions

On Day 18 I planned with assumptions. Each one matches a question in my product owner questions (Notion, Day 18): A1 is Q1, A2 is Q2, and so on. The product owner answered on Day 19. Where an answer settles a point, the source now says "Product owner". Where the answer is "not decided", or my question was not answered, I keep my assumption.

| ID | Unclear point | What I test against | Source |
| --- | --- | --- | --- |
| A1 | Does the live site match release 2.4? The footer says v2.5. | Yes | My assumption. Not answered. My recommendation depends on it. |
| A2 | Should "TDO ..." products be in the catalogue? | No, they are test data | My assumption. Not answered. |
| A3 | What does search look at? | Product name only. A match can be anywhere in the name. | Product owner, partly. "Anywhere in the name" is answered. Description and brand were not mentioned, so "name only" is still my assumption. |
| A4 | Capital letters and part words | Capitals do not matter. Part of a name matches. | Product owner |
| A5 | Search finds nothing | A clear message, never a blank page | Product owner |
| A6 | Empty search | Shows the full catalogue | Product owner. Changed: I had also allowed "does not run". |
| A7 | Search term after searching | It stays in the search box | My assumption. Not answered. |
| A8 | Default price range | Includes every product | My assumption. Not answered directly. The "full catalogue" answer for an empty search supports it. |
| A9 | Price range edges | Both ends are included | Product owner |
| A10 | Several categories | Products from any of them are shown | My assumption. Not answered. |
| A11 | Parent category | Includes all its sub categories in the UI | My assumption. Not answered. |
| A12 | Products with the same price | Ordered by name, A to Z | My assumption. The product owner says this is not decided. |
| A13 | Out of stock products | Shown and sorted like the rest, with a label | My assumption. Not answered. |
| A14 | Search with filters and sort | All apply together | Product owner |
| A15 | Moving between pages | Sort covers all results, not only the page on screen. Filters stay applied on every page. | Product owner, partly. Sort is answered. Filters on page 2 are still my assumption. |
| A16 | UI and API | Return the same products for the same request | My assumption. Not answered. |
| A17 | Invalid API input | 400 with a clear message, never 500 | My assumption. Not answered. A 500 is still a defect, because it is a server error. |
| A18 | What counts as "quick" | Results within about 2 seconds under normal conditions | Product owner. Changed: I had API under 1 second and the UI under 2 seconds. |
| A19 | What makes results "easy to understand" | A result count, active search and filters shown, a clear message when there are no results | Product owner, partly. The "no results" message is answered. The count and active filters are still my assumption. |
| A20 | Spaces at the start or end of a search | Ignored | Product owner. New: I did not ask this. |
| A21 | Special characters in a search | Treated as plain text. They never break the page. | Product owner. New as a rule: I had it only as risk 15. |
| A22 | Maximum search length | No limit. A 200 character search gives a normal result or the "no products" message, never an error. | My assumption. The product owner says this is not decided. |
| A23 | Phones and accessibility | Out of scope for this release | My assumption. The product owner says this is not decided. |

### What changed after the product owner's answers

- **S1, S2, S3:** the product owner confirms that search, category and price all apply together. The failures I saw on Day 18 now break a stated rule, not only my assumption.
- **S7:** sort covers all results, not only the page on screen. This confirms risk 6.
- **S6 and S13:** expected results are the same. Their source is now the product owner.
- **S19:** the expected result is now "the full catalogue shows". I removed "or nothing happens". The API returns 0 products for an empty search today, so this may be a defect. I added risk 21 and now automate S19.
- **S14:** special characters must be plain text. A "%" search must not match every product. The 200 character case still rests on my assumption (A22).
- **S20 (new):** spaces at the start or end are ignored. I added risk 22. Today the API gives the same 4 pliers for "  pliers  " as for "pliers".
- **S18 and risk 18:** there is now a target of about 2 seconds. S18 flags any result slower than that.
- **Out of scope:** phones and accessibility stay out, now because the product owner has not decided.
- **Not changed:** A1 is still unanswered, so my recommendation stays conditional on the live site matching release 2.4.

## 4. Risks

Ranked riskiest first: High and High, then Medium and High, then High and Medium, then Medium and Medium, then the rest. When two risks share a rating, the one I saw on the live site goes first.

| Rank | Risk | Likelihood | Impact | Why | In scope |
| --- | --- | --- | --- | --- | --- |
| 1 | Search ignores the sort the shopper chose | High | High | Seen today. A shopper trusts the order and picks the wrong "cheapest" product. | Yes |
| 2 | Search clears the category filter | High | High | Seen today. The shopper sees products they filtered out. | Yes |
| 3 | Search ignores the price range, but the slider still shows it | High | High | Seen today. Results do not match what the screen says. | Yes |
| 4 | The default price range hides products over $100 | High | High | Seen today. The most expensive products never show, so the business loses sales. | Yes |
| 5 | A filter shows products outside the chosen category or price | Medium | High | Accuracy is in the brief. Wrong results break trust. | Yes |
| 6 | Sort is only applied to one page | Medium | High | Easy to miss with 9 products a page. Hides the cheapest product. | Yes |
| 7 | Filters or sort are lost on the next page | Medium | High | Page 2 would show products the shopper did not ask for. | Yes |
| 8 | The UI and the API return different products | Medium | High | One of them is wrong, and the defect is hard to trace. | Yes |
| 9 | The live site does not match release 2.4 | Medium | High | My results may not apply to the release. | No |
| 10 | The API returns 500 for an unknown sort field | High | Medium | Seen today. Points to missing input checks. | Yes |
| 11 | Test data products ("TDO ...") show in the catalogue | High | Medium | Seen today. Makes the shop look untrustworthy. | No |
| 12 | A product priced exactly at the edge of the range is left out | Medium | Medium | Edges are where filters often fail. | Yes |
| 13 | Min price higher than max gives an empty list with no message | Medium | Medium | Seen in the API. The shopper may think the shop is empty. | Yes |
| 14 | No clear message when a search finds nothing | Medium | Medium | A blank page confuses the shopper. | Yes |
| 15 | Special characters in search cause an error | Medium | Medium | Not tested yet. Often breaks search. | Yes |
| 16 | Search misses products because of capitals or part words | Low | High | Works today, but core to the feature. | Yes |
| 17 | The search term disappears after searching | High | Low | Seen today. Annoying, not harmful. | No |
| 18 | Results load slowly | Low | Medium | 170 to 500 ms today. No target yet. | No |
| 19 | Several categories show only products in all of them | Low | Medium | Not checked yet. | Yes |
| 20 | Out of stock products are missing or sorted wrongly | Low | Medium | Looked right today. | No |
| 21 | An empty search shows no products instead of the full catalogue | High | Medium | Added Day 19. The product owner wants the full catalogue. The API returns 0 products today. | Yes |
| 22 | Spaces before or after the search term change the results | Low | Medium | Added Day 19. The product owner says spaces are ignored. The API ignores them today. | Yes |

Risks 21 and 22 are new on Day 19. I kept the old numbers so the scenarios still match. By rating, risk 21 sits after risk 10, and risk 22 sits after risk 19.

## 5. Scenarios

One row per test idea, riskiest first. The risk each scenario covers is in brackets. The source is the requirement (R) or assumption (A) the expected result comes from.

| ID | Scenario | Steps | Expected result | Source | UI or API | Automate |
| --- | --- | --- | --- | --- | --- | --- |
| S1 | Search keeps the sort (risk 1) | Sort by Price (Low to High). Search "drill". | Results are in rising price order. The sort box still shows Price (Low to High). | R5, R6, A14 | UI | Yes. Top risk, fails today, must be rechecked on every release. |
| S2 | Search keeps the category filter (risk 2) | Tick Power Tools. Search "drill". | Power Tools is still ticked. Every result is a power tool, matching the API. | R2, R6, A14 | UI | Yes. Top risk, fails today. |
| S3 | Search keeps the price range (risk 3) | Set the price range to 1 to 100. Search "drill". | Every result costs between 1 and 100. | R3, R6, A14 | UI | Yes. Top risk, fails today. |
| S4 | Default list shows every product (risk 4) | Open the shop with no search or filter. Count the products across all pages. | The count equals the API total for all products. | R7, A8 | UI and API | Yes. Counting pages by hand is slow and the total changes during the week. |
| S5 | Category filter is accurate (risks 5, 8) | Tick one sub category, such as Pliers. | Every product is in that category. The products match the API for the same category. | R2, R7, A16 | UI and API | Yes. Compares every product, which is slow by hand. |
| S6 | Price filter includes both edges (risks 5, 12) | Read a product price from the API. Filter with that price as min, then as max. | That product is in the results both times. No product is outside the range. | R3, R7, A9 | API | Yes. Exact values are easy in the API and hard with the slider. |
| S7 | Price sort holds across pages, both ways (risk 6) | Sort by price, low to high. Read page 1 and page 2. Repeat with high to low. | Low to high: the last price on page 1 is not higher than the first price on page 2. High to low: it is not lower. | R5, R7 | API | Yes. Quick and stable in the API. |
| S8 | Name sort is correct both ways (risk 6) | Sort by name A to Z, then Z to A. | Names are in alphabetical order, then in reverse order. | R4 | API and UI | Yes. Order checks are error prone by eye. |
| S9 | Filter and sort stay on page 2 (risk 7) | Tick a category, sort by price, go to page 2. | The category is still ticked, every product is in it, and prices keep rising. | R6, A15 | UI | Yes. Several steps, easy to repeat by script. |
| S10 | Search results match the API (risk 8) | Search "pliers" in the UI and in the API. | Same products, same prices, same order. | R1, R7, A16 | UI and API | Yes. Core accuracy check. |
| S11 | Unknown sort field (risk 10) | Call `GET /products?sort=bogus,asc`. | 400 with a clear message, not 500. | A17 | API | Yes. One call, fast and stable. |
| S12 | Min price higher than max (risk 13) | Call `GET /products?between=price,12,10`. In the UI, try to drag min past max. | The API returns 400 with a clear message. The UI does not let min go above max. | A17 | API and UI | API part yes. UI part no, dragging a slider is flaky in scripts, so I check it by hand. |
| S13 | Search finds nothing (risk 14) | Search "zzzz". | A clear "no products" message. No error and no blank page. | R9, A5 | UI | Yes. Quick and stable. |
| S14 | Special characters in search (risk 15) | Search for an apostrophe, a % sign, and a 200 character text. | No error. The characters are plain text: "%" finds only names that contain "%", not every product. Otherwise the "no products" message shows. | R1, R11, A21, A22 | API and UI | API part yes. UI part no, one manual check is enough. |
| S15 | Capitals and part words (risk 16) | Search "PLIERS" and "plier". | The same products as "pliers". | R1, A4 | API | Yes. Cheap regression check for a core behaviour. |
| S16 | Several categories (risk 19) | Tick Hammer and Pliers. | Results include products from both categories. | R2, A10 | UI | No. Low risk, one manual check is enough. |
| S17 | Result count is shown (R9) | Search "pliers". | A line says how many products were found, and the number matches the API total. | R9, A19 | UI and API | Yes. Easy to add to S10. |
| S18 | Response times are recorded (R8) | Time the API calls in S10, S5 and S7, and the time until results show in S1. | Times are logged. Anything over 2 seconds is flagged as a finding, not failed. | R8, A18 | API and UI | Yes, as information only. One run on a shared site is not proof of slowness. |
| S19 | Empty search (risks 14, 21) | Clear the search box and press Search. | The full catalogue shows: the count matches the API total for all products. No error and no blank page. | R9, A6 | UI and API | Yes. Changed on Day 19: the product owner gave a clear rule, and the API returns 0 products today. |
| S20 | Spaces around the search term (risk 22) | Search "  pliers  " with spaces before and after. | The same products as "pliers". | R1, R10, A20 | UI | Yes. New on Day 19. Cheap, and reuses the search page object. |

**Case types:**

- **Positive:** S1, S2, S3, S4, S5, S8, S9, S10, S15, S16, S17, S18, S20
- **Negative:** S11, S12, S13, S14, S19
- **Boundary:** S6 (a price exactly at min and at max), S7 (the last product on page 1 and the first on page 2), S14 (a 200 character search)

**Automation summary:** 19 of 20 scenarios are automated, fully or in part. Manual only: S16, and the UI parts of S12 and S14.

### What I built (Day 20)

The plan above is what I wanted to do. This table is what I did by the end of Day 19. Automated tests are in `tests/`. Results of the manual checks are in section 9.

| ID | Status | Notes |
| --- | --- | --- |
| S1 | Automated | UI. Fails today, marked `test.fail()` for defect D1. |
| S2 | Automated | UI. Fails today, marked `test.fail()` for defect D2. |
| S3 | Automated | UI. Fails today, marked `test.fail()` for defect D3. |
| S4 | Skipped | Needs a click through every page while the catalogue total changes. Not stable in one day. |
| S5 | Skipped | No time left. Next in line after S10. |
| S6 | Automated | API. Passes. |
| S7 | Automated | API, both directions. Passes. Found possible defect P1. |
| S8 | Skipped | No time left. |
| S9 | Skipped | No time left. |
| S10 | Skipped | No time left. |
| S11 | Automated | API. Fails today, marked `test.fail()` for defect D4. |
| S12 | By hand, UI part | Passes. The API part is skipped. |
| S13 | Skipped | No time left. Seen by hand during S14: the "no products" message shows. |
| S14 | By hand, UI part | Passes, with possible defect P2. The API part is skipped. |
| S15 | Skipped | No time left. |
| S16 | By hand | Passes. |
| S17 | Skipped | Was to be added to S10, which is skipped. |
| S18 | Skipped | No time left. Slow API calls (17 to 18 seconds) were noticed while running the suite, not measured. |
| S19 | By hand, UI part | The UI passes. I called the API once: it returns 0 products for an empty search. That part is open and needs a product owner decision. |
| S20 | Skipped | No time left. |

**In total:** 6 automated, 4 by hand (S12, S14 and S19 in part), 10 skipped.

## 6. Test data and environment

### Environment

| Item | Value |
| --- | --- |
| Website | https://practicesoftwaretesting.com (`TOOLSHOP_URL` in `.env`) |
| API | https://api.practicesoftwaretesting.com (`TOOLSHOP_API_URL` in `.env`) |
| API docs | https://api.practicesoftwaretesting.com/api/documentation |
| Browser | Desktop Chrome (Chromium in Playwright) |
| Language | English |
| Account | None needed. Search, filter and sort work without signing in. |
| Tools | Playwright with TypeScript for UI and API tests. Page objects go in `pages/`. |

### Test data

- **No hard coded counts or ids.** The catalogue changes during the week. Expected counts, prices and orders are read from the API when the test runs.
- **Category ids are looked up by name** at run time from `GET /categories/tree` (Power Tools, Pliers, Hammer).
- **Prices for edge tests** are read from the API, not typed into the test.
- **Search terms:** "pliers" and "drill" (products that exist), "PLIERS" and "plier" (capitals and part word), "  pliers  " (spaces before and after), an empty search, "zzzz" (no match), an apostrophe, a % sign, and a 200 character text. If "pliers" or "drill" stops matching, the test fails with a clear message instead of passing on an empty list.
- **Read only.** The tests create, change and delete nothing.
- **"TDO ..." products** may appear in results. No test depends on them.

### API endpoints

| Endpoint | Used for |
| --- | --- |
| `GET /products` | Filter with `by_category` and `between=price,min,max`, sort with `sort` (`name,asc`, `name,desc`, `price,asc`, `price,desc`), and `page` |
| `GET /products/search?q=` | Search by name, with `page` |
| `GET /categories/tree` | Category ids by name |

## 7. Release criteria

The decision is based on which scenarios pass, and the impact of the risk behind any that fail.

| Recommendation | When |
| --- | --- |
| **Ship** | Every in scope scenario passes, or the only failures are Low impact. The product owner confirms the live site matches release 2.4. |
| **Ship with known risks** | Every scenario behind a High impact risk passes (S1 to S10 and S15). Some Medium impact scenarios fail (such as S11, S12, S13, S14, S19 or S20). Each one has a defect report, and the product owner accepts them for this release. |
| **Hold** | Any scenario behind a High impact risk fails: search ignores the sort, filters or price range (S1 to S3), products are hidden (S4), results are wrong or differ from the API (S5, S6, S10), sort or filters break across pages (S7 to S9), or search misses products (S15). |

**If the product owner cannot confirm that the live site matches release 2.4,** my recommendation will be conditional: it holds only if the release behaves like the live site.

**Today's picture:** S1, S2 and S3 fail on the live site. The product owner confirms that search, filters and sort must all apply together, so these are defects. If that is still true on Friday, my recommendation is **hold**.

## 8. Possible defects found while testing

Things I found that my plan does not cover. Each needs a decision from the product owner.

| ID | Found | What I saw | Why it may be a defect |
| --- | --- | --- | --- |
| P1 | Day 19, while writing S7 | `GET /products?sort=price,asc` starts with products priced -50 and 0 (named "Hunt ..."). The UI does not show them, because its default price range starts at 1. The API and the UI disagree on what the cheapest products are. | A product should never cost less than zero. A shopper who widens the price range could see them. The catalogue grew from 50 to 58 products during the day, so other users of the live site may be adding them. |
| P2 | Day 19, during the S14 manual check | The search box only accepts 3 to 40 characters. A shorter or longer search (such as "%" or a 199 character text) sends no request and shows no message. The old list just stays on screen. | The shopper thinks the search ran. No rule says search needs at least 3 characters, and the page does not tell them why nothing happened. |

## 9. Manual results

Run by hand on 10 December on https://practicesoftwaretesting.com in Chromium. Screenshots are in `docs/evidence/`.

| Scenario | Result | What I did and saw | Evidence |
| --- | --- | --- | --- |
| S12, UI part | Pass | Moved the min price handle to the end with the keyboard. It stopped at the max, and the two handles pushed each other (100 to 200). Min never went above max. | `s12slider.png` |
| S14, UI part | Pass, with P2 | "50%" and `<b>saw</b>` show "There are no products found." The HTML shows as plain text, not bold. "%" alone and a 199 character text do nothing, see P2. | `s14percent.png`, `s14apostrophe.png`, `s14html.png` |
| S16 | Pass | Ticked Hammer and Pliers. Seven hammers and two pliers show, both boxes stay ticked. | `s16twocategories.png` |
| S19, UI part | Pass in the UI | Cleared the box and pressed Search. No request is sent and the full list stays (5 pages). The API alone returns 0 products for an empty search, against 50 in the catalogue, so the API part is still open. | `s19emptysearch.png` |
