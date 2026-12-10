# Automation list: what I automate on Thursday

**Author:** Christine, QA
**Date:** 9 December 2026, for Thursday 10 December

My test plan marks 19 scenarios as worth automating. One day is not enough for all of them, so I pick seven I can finish well. They cover my top risks, and they are repeatable, stable and worth protecting. Four are UI and three are API. They are in the order I automate them, riskiest first.

**Updated Day 19 after the product owner's answers.** The answers confirm S1, S2, S3, S6 and S7, so the order at the top stays. I added S19 (empty search) as number 7. The product owner says an empty search shows the full catalogue, and the API returns 0 products today.

## Cases I will automate

| Order | Scenario | UI or API | Why I chose it |
| --- | --- | --- | --- |
| 1 | S1: Search keeps the sort | UI | Risk 1, High and High. It fails on the live site today, so it must be checked again on every release. The expected order comes from the API, so the test needs no hard coded prices. |
| 2 | S2: Search keeps the category filter | UI | Risk 2, High and High. It fails today. Same page and steps as S1, so it reuses the same page object and costs little extra time. |
| 3 | S3: Search keeps the price range | UI | Risk 3, High and High. It fails today. I move the slider with the keyboard (PageDown), not by dragging, so the test stays stable. |
| 4 | S7: Price sort holds across pages, both ways | API | Risk 6, Medium and High. Two API calls per direction, fast and stable. It protects the cheapest product from being hidden on page 2. |
| 5 | S6: Price filter includes both edges | API | Risks 5 and 12. It reads a real price from the API and uses it as min and max, so no prices are hard coded. Edges are hard to hit with the slider, easy in the API. |
| 6 | S11: Unknown sort field | API | Risk 10, High likelihood. It returns 500 today. One call, so it is the quickest win and gives clear evidence for a defect report. The product owner did not answer Q17, but a 500 is a server error either way. |
| 7 | S19: Empty search shows the full catalogue | UI | Risk 21, High and Medium. New on Day 19. The rule now comes from the product owner. It compares the UI count with the API total, so nothing is hard coded. |

S1, S2, S3 and S11 fail on the live site today. S19 may fail too, because the API returns 0 products for an empty search. That is expected: they are the evidence behind my defect reports and my release call. They are not broken tests.

**End of Day 19:** S1, S2, S3, S6, S7 and S11 are automated. S19 I ran by hand instead. The UI never sends an empty search, so the full list stays and the UI part passes. The open question is the API, which returns 0 products for an empty search. Results are in section 9 of `docs/test-plan.md`.

## What I leave out

**Next most important, left out:** S4 (the default list shows every product, risk 4) is High and High, but it needs a click through every page of the UI while the catalogue total changes during the week, so I cannot make it stable in one day and I check it by hand against the API total instead.

**If time is left on Thursday,** I add, in this order: S13 (clear "no products" message, now a product owner rule), S20 (spaces around the term, new), S10 (search results match the API) and S5 (category filter is accurate). They all reuse the page object from S1 to S3.

**Manual only,** as in the plan: S16, and the UI parts of S12 and S14. They are low risk or need slider dragging, which is flaky in a script.

## How I keep the tests reliable

- Page objects in `pages/`, no checks inside them.
- Web first assertions and `expect.poll`. No fixed waits.
- Counts, ids and prices are read from the API at run time, never hard coded.
- Read only: the tests create, change and delete nothing.
