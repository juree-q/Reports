# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: content.spec.ts >> Statements that should agree >> the "Direct Download" label for the app can be used, or says it is coming soon
- Location: tests/content.spec.ts:158:3

# Error details

```
Error: the "Direct Download APK File" label has no working link or button

expect(received).toBeGreaterThan(expected)

Expected: > 0
Received:   0
```

(Page copy removed: reports are public.)

# Test source

```ts
  67  |     for (const path of LEGAL_PAGES) {
  68  |       await site.visit(path);
  69  |       const text = await site.main.innerText();
  70  |       const words = text.split(/\s+/).filter(Boolean).length;
  71  |       const sections = await site.main.locator('h2, h3').count();
  72  |       const contact = (await site.main.locator('a[href^="mailto:"], a[href*="email-protection"], a[href="/contact/"], a[href="https://bukluran.com/contact/"]').count()) > 0 || EMAIL.test(text);
  73  | 
  74  |       if (words < 300) problems.push(`${path}: only ${words} words`);
  75  |       // Section titles must be real headings, so screen-reader users can jump between them (bold text isn't enough).
  76  |       if (sections < 2) problems.push(`${path}: ${sections} section heading(s)`);
  77  |       if (!contact && NEEDS_CONTACT.includes(path)) problems.push(`${path}: no email address or contact link for questions`);
  78  |       if (/lorem ipsum|\[(company|date|name)\]|TODO|TBD/i.test(text)) problems.push(`${path}: placeholder text left in`);
  79  | 
  80  |       const date = text.match(/(Last updated|Effective)\s*:?\s*([A-Z][a-z]+ (\d{1,2}, )?\d{4})/);
  81  |       if (date && new Date(date[2]).getTime() > Date.now()) problems.push(`${path}: "${date[0]}" is in the future`);
  82  |       await niceToHave(testInfo, `${path} does not say when it was last updated`, async () => expect(date).not.toBeNull());
  83  |     }
  84  |     expect(problems).toEqual([]);
  85  |   });
  86  | });
  87  | 
  88  | // The statements compared below: where each one stands, and the words that identify it.
  89  | const STATEMENTS = {
  90  |   replyAtTop: { path: '/contact/', words: /will respond within .*\d+ ?(business |working )?(days?|hours?)/i },
  91  |   replyNearEnd: { path: '/contact/', words: /respond to all inquiries within .*\d+ ?(business |working )?(days?|hours?)/i },
  92  |   replyAfterSending: { path: '/contact/', words: /Makikipag-ugnayan kami .*\d+ ?(araw|oras|days?|hours?)/i },
  93  |   programsRunning: { path: '/about/', words: /\d+\+? programs running/i },
  94  |   taxInPolicy: { path: '/donation-policy/', words: /donations made to Bukluran .*deduct/i },
  95  |   taxInSupportUs: { path: '/support-us/', words: /deduct/i },
  96  |   receiptInPolicy: { path: '/donation-policy/', words: /acknowledged with an official receipt/i },
  97  |   receiptInSupportUs: { path: '/support-us/', words: /acknowledged with an official receipt/i },
  98  |   appDownload: { path: '/programs/', words: /Direct Download|APK File/i },
  99  | };
  100 | 
  101 | /** The sentence that makes each statement. Skips the check when one was rewritten; a page that doesn't open or is empty fails it. */
  102 | async function readStatements<S extends keyof typeof STATEMENTS>(site: BasePage, names: S[]) {
  103 |   const texts: Record<string, string> = {};
  104 |   const found = {} as Record<S, string>;
  105 |   for (const name of names) {
  106 |     const { path, words } = STATEMENTS[name];
  107 |     if (!(path in texts)) {
  108 |       const response = await site.visit(path);
  109 |       expect(response?.status(), `${path} should open`).toBe(200);
  110 |       texts[path] = await pageText(site.page);
  111 |       expect(texts[path].length, `${path} should have text`).toBeGreaterThan(300);
  112 |     }
  113 |     found[name] = sentenceWith(texts[path], words);
  114 |   }
  115 |   const changed = names.filter((name) => !found[name]).map((name) => `${name} on ${STATEMENTS[name].path}`);
  116 |   test.skip(changed.length > 0, `update this check: the text it compares has changed (${changed.join(', ')})`);
  117 |   return found;
  118 | }
  119 | 
  120 | // Each of these fails only while the site contradicts itself. When a statement was rewritten the check is skipped, and
  121 | // the report's Skipped line says it needs updating. A page that is broken or empty fails the check, and the report then
  122 | // shows the contradiction's wording: read the raw error before publishing.
  123 | test.describe('Statements that should agree', () => {
  124 |   test('the Contact page promises the same reply time everywhere', async ({ site }) => {
  125 |     const promises = await readStatements(site, ['replyAtTop', 'replyNearEnd', 'replyAfterSending']);
  126 |     const days = Object.values(promises).map(longestDays);
  127 | 
  128 |     expect(new Set(days).size, `the reply times differ: ${JSON.stringify(promises, null, 2)}`).toBe(1);
  129 |   });
  130 | 
  131 |   test('the About page gives the same number of programs everywhere', async ({ site }) => {
  132 |     const { programsRunning } = await readStatements(site, ['programsRunning']);
  133 |     const listed = await site.headingsUnder('Programs & Initiatives', 3, 2).count();
  134 |     test.skip(!listed, 'update this check: the list of programs on /about/ is no longer where it was');
  135 | 
  136 |     expect(Number(programsRunning.match(/(\d+)\+? programs running/i)![1]), `the page says "${programsRunning}" but lists ${listed}`).toBe(listed);
  137 |   });
  138 | 
  139 |   test('Support Us says what the Donation Policy says about tax', async ({ site }) => {
  140 |     const { taxInPolicy, taxInSupportUs } = await readStatements(site, ['taxInPolicy', 'taxInSupportUs']);
  141 |     // Read last, so Support Us is still open. Any sentence on it may say so, not only the first one about tax.
  142 |     // If it only points to the Donation Policy, this still fails, as donors aren't told there; the summary in
  143 |     // report/wording.json ("only tells donors to ask their tax adviser") then needs new words.
  144 |     const supportUs = await pageText(site.page);
  145 | 
  146 |     expect(saysNotDeductible(supportUs), `the policy says "${taxInPolicy}" but Support Us says "${taxInSupportUs}"`).toBe(saysNotDeductible(taxInPolicy));
  147 |   });
  148 | 
  149 |   test('Support Us and the Donation Policy agree on who gets a receipt', async ({ site }) => {
  150 |     const { receiptInPolicy } = await readStatements(site, ['receiptInPolicy', 'receiptInSupportUs']);
  151 |     // Support Us is still open. The next sentence counts too: "... official receipt. Please request yours by email."
  152 |     const receiptInSupportUs = sentenceWith(await pageText(site.page), STATEMENTS.receiptInSupportUs.words, 2);
  153 | 
  154 |     const onRequest = /\brequest(ed)?\b|\bif you ask\b/i;
  155 |     expect(onRequest.test(receiptInSupportUs), `the policy says "${receiptInPolicy}" but Support Us says "${receiptInSupportUs}"`).toBe(onRequest.test(receiptInPolicy));
  156 |   });
  157 | 
  158 |   test('the "Direct Download" label for the app can be used, or says it is coming soon', async ({ site }) => {
  159 |     await readStatements(site, ['appDownload']);
  160 |     const label = site.main.getByText(/^\s*(Direct Download|APK File)\s*$/i).first();
  161 |     test.skip(!(await label.count()), 'update this check: the app label on /programs/ is worded differently');
  162 |     if (/coming soon/i.test(await label.locator('xpath=..').innerText())) return;
  163 | 
  164 |     // Around either part of the label, or inside it. A link that leads nowhere doesn't count.
  165 |     const works = '(self::a and @href and @href!="" and not(starts-with(@href, "#")) and not(starts-with(@href, "javascript:"))) or (self::button and not(@disabled)) or @role="button"';
  166 |     const control = label.locator(`xpath=ancestor-or-self::*[${works}] | ../descendant::*[${works}]`);
> 167 |     expect(await control.count(), 'the "Direct Download APK File" label has no working link or button').toBeGreaterThan(0);
      |                                                                                                         ^ Error: the "Direct Download APK File" label has no working link or button
  168 |   });
  169 | });
  170 | 
```