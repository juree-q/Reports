# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: accessibility.spec.ts >> Accessibility scan of blog articles >> recent articles meet WCAG 2.2 AA checks
- Location: tests/accessibility.spec.ts:74:3

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

- Expected  -  1
+ Received  + 11

- Array []
+ Array [
+   "/fixing-the-grid-what-regional-blackouts-and-power-solutions-mean-for-everyday-filipino-households/: color-contrast (serious): Elements must meet minimum color contrast ratio thresholds → .analysis-tag, a[rel=\"noopener\"], .badge-bess",
+   "/beyond-the-ballot-box-how-faster-election-transmission-highlights-the-philippines-growing-satellite-connectivity/: color-contrast (serious): Elements must meet minimum color contrast ratio thresholds → a[rel=\"noopener\"], .comparison-tag",
+   "/understanding-the-bir-electronic-invoicing-rules-a-guide-for-filipino-businesses-and-consumers/: link-in-text-block (serious): Links must be distinguishable without relying on color → .guide-footer > a[rel=\"noopener\"][target=\"_blank\"]",
+   "/unlocking-foreign-stocks-through-domestic-holdings-what-the-secs-regulatory-sandbox-means-for-filipino-investors/: color-contrast (serious): Elements must meet minimum color contrast ratio thresholds → .article-badge, .flow-badge",
+   "/beyond-commercial-spaces-what-the-museo-del-galeon-teaches-us-about-philippine-maritime-history-and-heritage-access/: color-contrast (serious): Elements must meet minimum color contrast ratio thresholds → .source-badge, .glance-badge, .cv-tag and 2 more",
+   "/beyond-the-boundary-what-weather-monitoring-outside-the-philippine-area-of-responsibility-means-for-your-household/: color-contrast (serious): Elements must meet minimum color contrast ratio thresholds → .ocd-card__toolbar-title, .ocd-card__badge, span:nth-child(2) > a[rel=\"noopener\"][target=\"_blank\"] and 3 more",
+   "/rethinking-credit-understanding-dignity-access-and-safety-in-philippine-lending/: color-contrast (serious): Elements must meet minimum color contrast ratio thresholds → .credit-matrix-card__col--fintech > .credit-matrix-card__col-head > .credit-matrix-card__col-title",
+   "/navigating-ai-in-public-service-what-the-dict-egovai-rollout-means-for-everyday-filipino-households/: color-contrast (serious): Elements must meet minimum color contrast ratio thresholds → .comparison-card__col-header--advantages, .comparison-card__col-header--challenges",
+   "/when-platform-access-is-interrupted-what-the-discord-restrictions-teach-us-about-digital-livelihood-resilience/: color-contrast (serious): Elements must meet minimum color contrast ratio thresholds → .header-tag",
+ ]
```

(Page copy removed: reports are public.)

# Test source

```ts
  6   | import { PUBLIC_PAGES } from '../support/site-map';
  7   | 
  8   | const WCAG = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
  9   | 
  10  | type Violation = { id: string; impact?: string | null; help: string; nodes: { target: unknown[] }[] };
  11  | 
  12  | function summarize(violations: Violation[]) {
  13  |   return violations.map((v) => {
  14  |     const where = v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(', ');
  15  |     const more = v.nodes.length > 3 ? ` and ${v.nodes.length - 3} more` : '';
  16  |     return `${v.id} (${v.impact}): ${v.help} → ${where}${more}`;
  17  |   });
  18  | }
  19  | 
  20  | function scan(page: Page) {
  21  |   return new AxeBuilder({ page }).options({ iframes: false });
  22  | }
  23  | 
  24  | /**
  25  |  * Page blocks fade in as they scroll into view (homepage "hm-rv" → "in", elsewhere "reveal" → "visible").
  26  |  * Scanned mid-fade, their text reads as too faint, so scroll through the whole page and let every fade finish first.
  27  |  */
  28  | async function revealPage(page: Page) {
  29  |   await page.evaluate(async () => {
  30  |     // The site scrolls smoothly, so a quick series of scrolls lags behind and can skip blocks. Jump instead.
  31  |     document.documentElement.style.scrollBehavior = 'auto';
  32  |     const pause = () => new Promise((resolve) => setTimeout(resolve, 100));
  33  |     for (let y = 0; y < document.documentElement.scrollHeight; y += window.innerHeight / 2) {
  34  |       window.scrollTo(0, y);
  35  |       await pause();
  36  |     }
  37  |     window.scrollTo(0, 0);
  38  |     await pause();
  39  |   });
  40  |   // A block only on screen briefly during the quick scroll can be missed, so bring any still waiting into view.
  41  |   const waiting = () =>
  42  |     page.evaluate(() => {
  43  |       const left = [...document.querySelectorAll('.hm-rv:not(.in), .reveal:not(.visible)')].filter((el) => el.checkVisibility());
  44  |       left[0]?.scrollIntoView({ block: 'center' });
  45  |       return left.length;
  46  |     });
  47  |   await expect.poll(waiting, { message: 'every block has faded in', intervals: [300] }).toBe(0);
  48  |   await page.evaluate(() => window.scrollTo(0, 0));
  49  |   // The slideshow keeps animating, so give up waiting after a few seconds rather than stall the test.
  50  |   await page
  51  |     .waitForFunction(
  52  |       () => document.getAnimations().every((a) => a.playState !== 'running' || a.effect?.getTiming().iterations === Infinity),
  53  |       null,
  54  |       { timeout: 5_000 },
  55  |     )
  56  |     .catch(() => {});
  57  | }
  58  | 
  59  | test.describe('Accessibility scan', () => {
  60  |   for (const { path } of PUBLIC_PAGES) {
  61  |     test(`${path} meets WCAG 2.2 AA checks`, async ({ site, page }, testInfo) => {
  62  |       await site.visit(path);
  63  |       await revealPage(page);
  64  | 
  65  |       const results = await scan(page).withTags(WCAG).analyze();
  66  | 
  67  |       await testInfo.attach('axe-results.json', { body: JSON.stringify(results.violations, null, 2), contentType: 'application/json' });
  68  |       expect(summarize(results.violations)).toEqual([]);
  69  |     });
  70  |   }
  71  | });
  72  | 
  73  | test.describe('Accessibility scan of blog articles', () => {
  74  |   test('recent articles meet WCAG 2.2 AA checks', async ({ page, context, request }, testInfo) => {
  75  |     test.setTimeout(240_000);
  76  |     // Every article in the site's feed (the latest 15): each has its own hand-made boxes and colours, so a
  77  |     // sample of a few misses problems in the rest.
  78  |     const articles = await recentStories(request);
  79  |     expect(articles.length, 'articles in the feed').toBeGreaterThan(0);
  80  |     const problems: string[][] = articles.map(() => []);
  81  |     const queue = [...articles.entries()];
  82  |     const scanNext = async (tab: Page) => {
  83  |       for (let next = queue.shift(); next; next = queue.shift()) {
  84  |         const [i, { path }] = next;
  85  |         try {
  86  |           const response = await new BasePage(tab).visit(path);
  87  |           expect.soft(response?.status(), `${path} loads`).toBe(200);
  88  |           await revealPage(tab);
  89  |           const results = await scan(tab).withTags(WCAG).analyze();
  90  |           problems[i] = summarize(results.violations).map((v) => `${path}: ${v}`);
  91  |         } catch (error) {
  92  |           // Still fails the test, but the other articles are scanned and listed too.
  93  |           problems[i] = [`${path}: could not be scanned: ${(error as Error).message.split('\n')[0]}`];
  94  |         }
  95  |       }
  96  |     };
  97  |     // Three tabs at a time: one after another takes over two minutes.
  98  |     const extraTabs = [await context.newPage(), await context.newPage()];
  99  |     for (const tab of extraTabs) await blockOutsideCalls(tab);
  100 |     const tabs = [page, ...extraTabs];
  101 |     // Opening a page has no time limit by default, so one that hangs would use up the whole test.
  102 |     for (const tab of tabs) tab.setDefaultNavigationTimeout(30_000);
  103 |     await Promise.all(tabs.map(scanNext));
  104 |     const found = problems.flat();
  105 |     await testInfo.attach('axe-articles.txt', { body: found.join('\n') || 'none', contentType: 'text/plain' });
> 106 |     expect(found).toEqual([]);
      |                   ^ Error: expect(received).toEqual(expected) // deep equality
  107 |   });
  108 | });
  109 | 
  110 | test.describe('Headings', () => {
  111 |   test('every page has exactly one main heading', async ({ site, page }) => {
  112 |     test.slow();
  113 |     const wrong: string[] = [];
  114 |     for (const { path } of PUBLIC_PAGES) {
  115 |       await site.visit(path);
  116 |       // Count the level screen readers announce: an aria-level on an <h1> changes it, but Playwright's
  117 |       // heading level ignores aria-level on h1–h6, so getByRole would still count it as a main heading.
  118 |       const headings = await page.locator('h1, h2, h3, h4, h5, h6, [role="heading"]').evaluateAll((els) =>
  119 |         els
  120 |           .filter((el) => (el.getAttribute('role') ?? 'heading') === 'heading')
  121 |           .filter((el) => el.checkVisibility({ visibilityProperty: true }) && !el.closest('[aria-hidden="true"]'))
  122 |           .filter((el) => {
  123 |             const set = Number(el.getAttribute('aria-level'));
  124 |             const level = Number.isInteger(set) && set >= 1 ? set : /^H[1-6]$/.test(el.tagName) ? Number(el.tagName[1]) : 2;
  125 |             return level === 1;
  126 |           })
  127 |           .map((el) => (el as HTMLElement).innerText),
  128 |       );
  129 |       if (headings.length !== 1) wrong.push(`${path}: ${headings.length} → ${headings.map((h) => `"${h.trim()}"`).join(', ')}`);
  130 |     }
  131 |     expect(wrong).toEqual([]);
  132 |   });
  133 | 
  134 |   test('headings do not skip levels', async ({ site, page }) => {
  135 |     test.slow();
  136 |     const skipped: string[] = [];
  137 |     for (const { path } of PUBLIC_PAGES) {
  138 |       await site.visit(path);
  139 |       const results = await scan(page).withRules(['heading-order']).analyze();
  140 |       skipped.push(...summarize(results.violations).map((v) => `${path}: ${v}`));
  141 |     }
  142 |     expect(skipped).toEqual([]);
  143 |   });
  144 | });
  145 | 
  146 | test.describe('Keyboard', () => {
  147 |   test.skip(({ isMobile }) => isMobile, 'phones have no Tab key');
  148 | 
  149 |   test('a "Skip to content" link is the first Tab stop and jumps past the menu', async ({ site, page }) => {
  150 |     await site.visit('/about/');
  151 | 
  152 |     await page.keyboard.press('Tab');
  153 | 
  154 |     const skip = page.locator(':focus');
  155 |     await expect(skip, 'the first Tab stop should be a "Skip to content" link').toHaveText(/skip to (main )?content/i);
  156 |     await expect(skip).toBeVisible();
  157 |     await page.keyboard.press('Enter');
  158 |     // Focus (or the page) lands at the main content, so the next Tab stop is inside it, not in the menu.
  159 |     await page.keyboard.press('Tab');
  160 |     expect(await page.evaluate(() => !!document.activeElement?.closest('main')), 'after skipping, the next Tab stop is in the main content').toBe(true);
  161 |   });
  162 | 
  163 |   for (const { path } of PUBLIC_PAGES) {
  164 |     test(`${path} can be used with the keyboard and shows where focus is`, async ({ site, page }) => {
  165 |       await site.visit(path);
  166 |       await page.addStyleTag({ content: '*, *::before, *::after { transition: none !important; animation: none !important; }' });
  167 | 
  168 |       const expected = await page.evaluate(() => {
  169 |         const selector = 'a[href], button, input:not([type="hidden"]), select, textarea, summary, iframe, [tabindex]';
  170 |         return [...document.querySelectorAll<HTMLElement>(selector)]
  171 |           .filter(
  172 |             (el) =>
  173 |               el.tabIndex >= 0 &&
  174 |               !(el as HTMLButtonElement).disabled &&
  175 |               !el.closest('[aria-hidden="true"], [inert]') &&
  176 |               el.checkVisibility({ visibilityProperty: true }) &&
  177 |               el.getBoundingClientRect().width * el.getBoundingClientRect().height > 0,
  178 |           )
  179 |           .map((el, i) => {
  180 |             el.dataset.qaFocus = String(i);
  181 |             return i;
  182 |           }).length;
  183 |       });
  184 | 
  185 |       const reached = new Set<string>();
  186 |       const noIndicator: string[] = [];
  187 |       let first: string | undefined;
  188 |       for (let presses = 0; presses < expected + 100; presses++) {
  189 |         await page.keyboard.press('Tab');
  190 |         const focused = await page.evaluate(() => {
  191 |           const el = document.activeElement as HTMLElement | null;
  192 |           if (!el || el === document.body) return null;
  193 |           const label = `<${el.tagName.toLowerCase()}> "${(el.innerText || el.getAttribute('aria-label') || el.getAttribute('href') || '').trim().slice(0, 40)}"`;
  194 |           if (el.tagName === 'IFRAME') return { id: el.dataset.qaFocus ?? label, label, visible: true };
  195 |           const look = () => {
  196 |             const s = getComputedStyle(el);
  197 |             return [s.outlineStyle, s.outlineWidth, s.outlineColor, s.boxShadow, s.backgroundColor, s.borderColor, s.textDecorationLine, s.color].join('|');
  198 |           };
  199 |           const focusedLook = look();
  200 |           el.blur();
  201 |           const blurredLook = look();
  202 |           el.focus();
  203 |           return { id: el.dataset.qaFocus ?? label, label, visible: focusedLook !== blurredLook };
  204 |         });
  205 |         if (!focused) continue;
  206 |         if (focused.id === first && reached.size > 1) break;
```