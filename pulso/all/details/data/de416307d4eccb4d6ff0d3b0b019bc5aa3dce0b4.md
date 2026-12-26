# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: data-freshness.spec.ts >> Open lists only hold open events >> multi-choice events are settled within a day of their result being due
- Location: tests/data-freshness.spec.ts:31:3

# Error details

```
Error: events still open more than a day after their result was due (1 of 385), e.g. fd478f7baecb154b closed 2026-12-24: Will the PSEi close at or above 5,650 on 2026-12-24?

expect(received).toBe(expected) // Object.is equality

Expected: 0
Received: 1
```

# Test source

```ts
  1  | import { test, expect } from '../support/fixtures';
  2  | import { allOpenEvents, hasClosed, openMarkets, type PulsoEvent } from '../support/api';
  3  | 
  4  | const DAY = 24 * 60 * 60 * 1000;
  5  | const GRACE = DAY;
  6  | // The longest an event's rules can put off its due date. On 26 Dec 2026 the longest real wait was about 8 days.
  7  | const LONGEST_WAIT = 14 * DAY;
  8  | 
  9  | /**
  10 |  * When an event's result can first be settled. Many events stop taking forecasts before their result is
  11 |  * known (e.g. an exchange rate or an earthquake count for later days), so this is the end of the last day
  12 |  * (Manila time) named in the title or rules, plus any "within the next N days" the rules allow for a late result.
  13 |  * It is never more than LONGEST_WAIT after closing, so a stray later date can't hide an unsettled event.
  14 |  */
  15 | function resultDue(e: PulsoEvent) {
  16 |   const rules = `${e.title} ${e.resolution_criteria ?? ''}`;
  17 |   const days = [...rules.matchAll(/\b\d{4}-\d{2}-\d{2}\b/g)].map(([day]) => new Date(`${day}T00:00:00+08:00`).getTime() + DAY);
  18 |   const lateBy = Number(rules.match(/within the next (\d+) days/)?.[1] ?? 0) * DAY;
  19 |   const closed = new Date(e.closes_at).getTime();
  20 |   const due = Math.max(closed, ...days.filter((day) => !Number.isNaN(day)).map((day) => day + lateBy));
  21 |   return Math.min(due, closed + LONGEST_WAIT);
  22 | }
  23 | 
  24 | test.describe('Open lists only hold open events', () => {
  25 |   test('no open market is past its closing time', async ({ request }) => {
  26 |     const late = (await openMarkets(request)).filter((m) => m.status === 'open' && hasClosed(m)).map((m) => `${m.id} closed ${m.closes_at}`);
  27 | 
  28 |     expect(late).toEqual([]);
  29 |   });
  30 | 
  31 |   test('multi-choice events are settled within a day of their result being due', async ({ request }, testInfo) => {
  32 |     test.setTimeout(300_000);
  33 |     const isOverdue = (e: PulsoEvent) => hasClosed(e) && resultDue(e) <= Date.now() - GRACE;
  34 |     // Stops paging once there are 5 examples to report: the site holds thousands of open events.
  35 |     const { data, total } = await allOpenEvents(request, (seen) => seen.filter(isOverdue).length >= 5);
  36 |     const overdue = data.filter(isOverdue).map((e) => `${e.id} closed ${e.closes_at.slice(0, 10)}: ${e.title}`);
  37 | 
  38 |     const waiting = data.filter((e) => hasClosed(e, Date.now() - GRACE) && !isOverdue(e)).length;
  39 |     testInfo.annotations.push({ type: 'info', description: `${data.length} of ${total} open events checked; ${waiting} closed more than a day ago but their result isn't overdue yet` });
  40 |     const counted = data.length < total ? `at least ${overdue.length}; counting stopped early, ${data.length} of ${total} checked` : `${overdue.length} of ${total}`;
> 41 |     expect(overdue.length, `events still open more than a day after their result was due (${counted}), e.g. ${overdue.slice(0, 5).join(' | ')}`).toBe(0);
     |                                                                                                                                                  ^ Error: events still open more than a day after their result was due (1 of 385), e.g. fd478f7baecb154b closed 2026-12-24: Will the PSEi close at or above 5,650 on 2026-12-24?
  42 |   });
  43 | });
  44 | 
```