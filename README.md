# Toolshop release 2.4: search, filter and sort tests

My bootcamp capstone. I am QA on Toolshop release 2.4, which adds product search, filter by category and price, and sort by name and price. There is no release candidate, so the tests run against the live site (https://practicesoftwaretesting.com) and its API as a stand in.

## How to run the tests

You need [Node.js](https://nodejs.org/) (current LTS) and Git. Clone the repo, open the `qa-bootcamp-capstone-christine` folder, then run:

```bash
npm install
npx playwright install chromium
npm test
```

No `.env` is needed. The tests use the live Toolshop URLs by default. To point them at another Toolshop, copy `.env.example` to `.env` and change the URLs there.

The shared API is sometimes very slow (up to 18 seconds a call). If a test times out, run it again before you call it a failure.

## What the suite covers

8 tests in Chromium, all read only. They never hard code product counts, ids or prices. They read them from the API when they run.

| Test | Type | What it checks |
| --- | --- | --- |
| smoke | UI | The home page loads |
| S1 | UI | Search keeps the price sort |
| S2 | UI | Search keeps the category filter |
| S3 | UI | Search keeps the price range |
| S6 | API | The price filter includes a product priced exactly at min and at max |
| S7 | API | Price sort holds from page 1 to page 2, low to high and high to low (2 tests) |
| S11 | API | An unknown sort field gives a client error, not a server error |

I checked S12, S14, S16 and S19 by hand. The results are in section 9 of the test plan.

## What it does not cover

- 10 planned scenarios are not built: S4, S5, S8, S9, S10, S13, S15, S17, S18 and S20. See "What I built" in section 5 of the test plan.
- Other filters and sorts (brand, eco friendly, rentals), product pages, cart, checkout and sign in.
- Other browsers, phones, accessibility, security and load.
- Whether the live site matches release 2.4. Its footer says v2.5.

## Known defects (expected failures)

Four tests fail on purpose. Each is marked `test.fail()` with its defect ID, so the suite still passes while the defect is open. In the output these show as ✘ but count as passed. If one of them shows "expected to fail, but passed", the defect is fixed and the mark should be removed.

| Test | Defect | Severity |
| --- | --- | --- |
| S1 | D1: search ignores the chosen sort | High |
| S2 | D2: search clears the category filter | High |
| S3 | D3: search ignores the price range | High |
| S11 | D4: unknown sort field returns 500 | Medium |

Full reports with steps and screenshots are in [docs/defects.md](docs/defects.md). That file also has two possible defects (P1 and P2) that need a product owner decision.

## Documents

| File | What it is |
| --- | --- |
| [docs/release-recommendation.md](docs/release-recommendation.md) | My release call (hold), with the evidence behind it |
| [docs/test-plan.md](docs/test-plan.md) | Scope, risks, scenarios, what I built, and manual results |
| [docs/automation-list.md](docs/automation-list.md) | Which scenarios I chose to automate and why |
| [docs/defects.md](docs/defects.md) | Defect reports D1 to D4, P1 and P2 |
| `docs/evidence/` | Screenshots for the defects and manual checks |

## Folders

| Folder | What it is for |
| --- | --- |
| `tests/` | The Playwright tests. `tests/helpers/` has the API helper. |
| `pages/` | Page objects. `ProductsPage.ts` holds the search, filter and sort steps. No checks inside. |
| `docs/` | Test plan, automation list, defects and evidence |
| `scripts/` | `check.ts`, run by `npm run check`, checks you can reach the Toolshop API |
