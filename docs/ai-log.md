# AI log: Toolshop 2.4 capstone

The trainers confirmed in the Day 18 meeting that AI may be used for every capstone task. I log each time I used it, what it suggested, and what I kept or rejected.

## Day 18, afternoon: review of the test plan

**Tool:** Claude Code
**Prompt:** Review my test plan (`docs/test-plan.md`) for gaps against the task: seven headings, scenarios with sources, positive, negative and boundary cases, test data, and release criteria.

| Suggestion | Decision | Why |
| --- | --- | --- |
| Price sort high to low has no scenario, but the brief says both ways | Accepted | The brief is clear. I extended S7 to check both directions. |
| Empty search has an assumption (A6) but no scenario | Accepted | Every assumption should be tested. I added S19 as a manual check. |
| Scenarios are not labelled positive, negative or boundary | Accepted | The task asks for all three, and trainers asked for labels on Day 1 and Day 2. I added the case types under the table. |
| S4, S5 and S10 use the API as the expected result, which proves the UI and API agree, not that both are right | Accepted as a note | S5 also checks each product's category, so I kept the scenarios as they are. |
| Cite the API documentation as a source for S7 and S11 | Not changed | The assumptions already give the expected result. Optional. |
| Fail tests on response time | Rejected | There is no agreed target yet (Q18), so S18 records times as information only. |
| Test other browsers | Rejected | Outside the brief, and the plan already excludes it. |

## Day 18, afternoon: choosing what to automate

**Tool:** Claude Code
**Prompt:** From my 19 scenarios, choose what I can automate well in one day, with at least one UI and one API case, and say why.

| Suggestion | Decision | Why |
| --- | --- | --- |
| Automate S1, S2 and S3 in the UI | Accepted | My top three risks, all failing today, and they share one page object. |
| Automate S7, S6 and S11 in the API | Accepted | Fast and stable, and no hard coded data. |
| Leave S4 for later | Accepted | Clicking through every page while the total changes is too slow and unstable for one day. I check it by hand. |
| Add S10 and S5 only if time is left | Accepted | They reuse the S1 to S3 page object, so they are cheap extras, not the core. |
