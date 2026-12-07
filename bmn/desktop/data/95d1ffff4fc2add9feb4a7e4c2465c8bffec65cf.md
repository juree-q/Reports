# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: community-boards.spec.ts >> Build page >> category breadcrumb opens Builders filtered to that category
- Location: tests/community-boards.spec.ts:204:3

# Error details

```
Error: expect(locator).toHaveClass(expected) failed

Locator: getByRole('main').locator('.bld-cat').filter({ hasText: /^Technology/i })
Expected pattern: /is-active/
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toHaveClass" getByRole('main').locator('.bld-cat').filter({ hasText: /^Technology/i }) with timeout 10000ms
  - waiting for getByRole('main').locator('.bld-cat').filter({ hasText: /^Technology/i })

```

```yaml
- link "Skip to content":
  - /url: "#main"
- banner:
  - link "Banana Media Network":
    - /url: https://bananamedianetwork.com
    - text: BANANA MEDIA NETWORK
  - navigation "Main":
    - list:
      - listitem:
        - link "Latest":
          - /url: /
      - listitem:
        - group: Topics
      - listitem:
        - link "Markets":
          - /url: /markets/
      - listitem:
        - group: Events
      - listitem:
        - group: Community
      - listitem:
        - group: For Business
  - link "Search":
    - /url: "#/search"
  - 'button "Theme: light. Switch theme"'
  - link "Work with us":
    - /url: /advertise/
  - link "Sign in":
    - /url: /portal/login?next=%2Fbuilders%2F%3Fcategory%3Dtechnology
- main:
  - figure:
    - img "Red and black circuit board with metallic pathways and solder points"
  - heading "Builders" [level=1]
  - paragraph: Tech built by our readers — any category, any stack.
  - link "Submit a build":
    - /url: /portal/builds/new
  - heading "Top Builders" [level=2]
  - list:
    - listitem: 1 Danielle 113 points
    - listitem: 2 Banana 104 points
    - listitem: 3 Kin 20 points
    - listitem: 4 Gene 10 points
    - listitem: 5 Juliet 10 points
    - listitem: 6 Ruben 10 points
  - heading "Top Categories" [level=2]
  - button "All" [pressed]
  - button "Finance 1"
  - button "Health 0"
  - button "AI Agent 0"
  - button "Others 0"
  - article:
    - img "GoBridgeSync"
    - link "Technology":
      - /url: https://bananamedianetwork.com/tag/technology/
    - heading "GoBridgeSync" [level=2]:
      - link "GoBridgeSync":
        - /url: https://bananamedianetwork.com/builders/gobridgesync/
    - paragraph: Built by Banana
    - paragraph: "GoBridgeSync keeps your files safe in Google Drive and the same on all your computers. Free and open source. Backup: your folders are copied to Google…"
    - time: 25 Nov 2026
  - article:
    - img "Tethering Pro"
    - heading "Tethering Pro" [level=2]:
      - link "Tethering Pro":
        - /url: https://bananamedianetwork.com/builders/tethering-pro/
    - paragraph: Built by Banana
    - paragraph: Tethering Pro helps you share your connection from one Android device to another using a Wi-Fi Direct hotspot and a local HTTP proxy. Main features:…
    - time: 24 Nov 2026
  - article:
    - img "Viper Panel"
    - link "Data Privacy":
      - /url: https://bananamedianetwork.com/tag/data-privacy/
    - heading "Viper Panel" [level=2]:
      - link "Viper Panel":
        - /url: https://bananamedianetwork.com/builders/viper-panel/
    - paragraph: Built by Banana
    - paragraph: Viper Panel is a simple and reliable app designed to help users access and manage supported server services quickly and efficiently. With Viper Panel…
    - time: 24 Nov 2026
  - article:
    - img "Vyprix VPN - Secure VPN core"
    - link "Data Privacy":
      - /url: https://bananamedianetwork.com/tag/data-privacy/
    - heading "Vyprix VPN - Secure VPN core" [level=2]:
      - link "Vyprix VPN - Secure VPN core":
        - /url: https://bananamedianetwork.com/builders/vyprix-vpn-secure-vpn-core/
    - paragraph: Built by Banana
    - paragraph: Vyprix VPN lets you securely share your Android device’s VPN connection with other devices using hotspot, repeater, and HTTP proxy modes. Built on a…
    - time: 24 Nov 2026
  - article:
    - img "Sargo Pro – Offline-First Facility Management Platform"
    - link "SaaS":
      - /url: https://bananamedianetwork.com/tag/saas/
    - heading "Sargo Pro – Offline-First Facility Management Platform" [level=2]:
      - link "Sargo Pro – Offline-First Facility Management Platform":
        - /url: https://bananamedianetwork.com/builders/sargo-pro-offline-first-facility-management-platform/
    - paragraph: Built by Gene
    - paragraph: Sargo Pro is an offline-first business management platform designed for billiard halls, badminton courts, pickleball facilities, and other recreational…
    - time: 7 Nov 2026
  - article:
    - img "iSkolar"
    - link "Student Financial Aid":
      - /url: https://bananamedianetwork.com/tag/student-financial-aid/
    - heading "iSkolar" [level=2]:
      - link "iSkolar":
        - /url: https://bananamedianetwork.com/builders/iskolar/
    - paragraph: Built by Juliet
    - paragraph: We believe a student’s chance to continue studying should not depend on how easily they can find a scholarship or navigate a confusing application…
    - time: 31 Oct 2026
  - article:
    - img "Chomp Snake Dice"
    - link "Gaming":
      - /url: https://bananamedianetwork.com/tag/gaming/
    - heading "Chomp Snake Dice" [level=2]:
      - link "Chomp Snake Dice":
        - /url: https://bananamedianetwork.com/builders/chomp-snake-dice/
    - paragraph: Built by Kin
    - paragraph: "Chomp is snakes and ladders, rebuilt around the best part: rolling the dice. Shake your iPhone or iPad and three dice tumble across the screen with real…"
    - time: 28 Oct 2026
  - article:
    - img "Pixilmate"
    - link "Game Assets":
      - /url: https://bananamedianetwork.com/tag/game-assets/
    - heading "Pixilmate" [level=2]:
      - link "Pixilmate":
        - /url: https://bananamedianetwork.com/builders/pixilmate/
    - paragraph: Built by Kin
    - paragraph: is an online, browser-based pixel art editor, animation platform, and portfolio showcase. It is designed specifically to help pixel artists create retro…
    - time: 28 Oct 2026
  - article:
    - img "Certifika"
    - link "Credential Verification":
      - /url: https://bananamedianetwork.com/tag/credential-verification/
    - heading "Certifika" [level=2]:
      - link "Certifika":
        - /url: https://bananamedianetwork.com/builders/certifika/
    - paragraph: Built by Ruben
    - paragraph: Certifika Certifika is a digital trust platform developed by Nuxify, a technology company based in Davao City, Philippines. Built on an EVM-based…
    - time: 20 Oct 2026
  - article:
    - img "Harvest Protocol"
    - heading "Harvest Protocol" [level=2]:
      - link "Harvest Protocol":
        - /url: https://bananamedianetwork.com/builders/harvest-protocol/
    - paragraph: Built by Danielle
    - paragraph: Hey guys! Dan the Algorex here I’ve been working on something a a little different alongside alongside the Kamiyon Studio team, and I’m finally…
    - time: 17 Sep 2026
  - article:
    - 'img "BTC : Proof of War"'
    - 'heading "BTC : Proof of War" [level=2]':
      - 'link "BTC : Proof of War"':
        - /url: https://bananamedianetwork.com/builders/btc-proof-of-war/
    - paragraph: Built by Danielle
    - paragraph: hey guys, Dan the Algorex here! What if the Bitcoin market wasn't candles and numbers, but a live battlefield where bulls and bears fight over territory…
    - time: 3 Sep 2026
  - article:
    - img "SiPDF - PDF Reader & Tools"
    - link "Document Management":
      - /url: https://bananamedianetwork.com/tag/document-management/
    - heading "SiPDF - PDF Reader & Tools" [level=2]:
      - link "SiPDF - PDF Reader & Tools":
        - /url: https://bananamedianetwork.com/builders/sipdf-pdf-reader-tools/
    - paragraph: Built by Banana
    - paragraph: SiPDF is a fast, lightweight PDF reader for Android with a set of PDF tools built in. It runs entirely on your device. Open a document and start reading…
    - time: 30 Aug 2026
- contentinfo:
  - region "Market prices":
    - iframe
  - link "Banana Media Network":
    - /url: https://bananamedianetwork.com
    - text: BANANA MEDIA NETWORK
  - paragraph: Southeast Asia’s leading independent tech news network in the Philippines. Peel Beyond the Surface. Question Everything.
  - link "X":
    - /url: https://x.com/BananaMediaNet
    - img
  - link "Facebook":
    - /url: https://www.facebook.com/BananaMediaNetwork
    - img
  - link "Instagram":
    - /url: https://www.instagram.com/bananamedianetwork
    - img
  - link "LinkedIn":
    - /url: https://www.linkedin.com/company/banana-media-network
    - img
  - link "YouTube":
    - /url: https://www.youtube.com/@bananamedianetwork
    - img
  - link "TikTok":
    - /url: https://www.tiktok.com/@bananamedianetwork
    - img
  - navigation "Read":
    - heading "Read" [level=2]
    - list:
      - listitem:
        - link "Latest":
          - /url: https://bananamedianetwork.com/
      - listitem:
        - link "Archive":
          - /url: https://bananamedianetwork.com/archive/
      - listitem:
        - link "Search":
          - /url: https://bananamedianetwork.com/search/
      - listitem:
        - link "Op-Ed":
          - /url: https://bananamedianetwork.com/tag/opinion/
      - listitem:
        - link "Podcast":
          - /url: https://bananamedianetwork.com/podcast/
      - listitem:
        - link "Press releases":
          - /url: https://bananamedianetwork.com/press-releases/
      - listitem:
        - link "RSS Feed":
          - /url: https://bananamedianetwork.com/rss/
  - navigation "Events":
    - heading "Events" [level=2]
    - list:
      - listitem:
        - link "Upcoming events":
          - /url: https://bananamedianetwork.com/events/
      - listitem:
        - link "Community events":
          - /url: https://bananamedianetwork.com/events/community/
      - listitem:
        - link "Host an event":
          - /url: /portal/events/new
  - navigation "Community":
    - heading "Community" [level=2]
    - list:
      - listitem:
        - link "Builders":
          - /url: https://bananamedianetwork.com/builders/
      - listitem:
        - link "Submit a build":
          - /url: https://bananamedianetwork.com/portal/builds/new
      - listitem:
        - link "Jobs":
          - /url: https://bananamedianetwork.com/jobs/
      - listitem:
        - link "Post a job":
          - /url: https://bananamedianetwork.com/portal/jobs/new
      - listitem:
        - link "BMN Space":
          - /url: https://bananamedianetwork.com/space/
  - navigation "For Business":
    - heading "For Business" [level=2]
    - list:
      - listitem:
        - link "Advertise":
          - /url: https://bananamedianetwork.com/advertise/
      - listitem:
        - link "Solutions":
          - /url: https://bananamedianetwork.com/solutions/
      - listitem:
        - link "Partners":
          - /url: https://bananamedianetwork.com/partners/
      - listitem:
        - link "Contact":
          - /url: https://bananamedianetwork.com/contact-us/
  - navigation "Company":
    - heading "Company" [level=2]
    - list:
      - listitem:
        - link "About":
          - /url: https://bananamedianetwork.com/about/
      - listitem:
        - link "Help & FAQ":
          - /url: https://bananamedianetwork.com/faq/
      - listitem:
        - link "Cookie settings":
          - /url: "#cookie-settings"
  - navigation "Trust":
    - heading "Trust" [level=2]
    - list:
      - listitem:
        - link "Editorial policy":
          - /url: https://bananamedianetwork.com/editorial-policy/
      - listitem:
        - link "Corrections":
          - /url: https://bananamedianetwork.com/corrections/
      - listitem:
        - link "Privacy":
          - /url: https://bananamedianetwork.com/privacy-policy/
      - listitem:
        - link "Terms":
          - /url: https://bananamedianetwork.com/terms/
  - text: © 2026 Banana Media Network. All rights reserved. Metro Manila, PH ·
  - link "info@bananamedianetwork.com":
    - /url: mailto:info@bananamedianetwork.com
```

# Test source

```ts
  113 |     for (const button of await site.main.locator('button').filter({ hasText: /^(Full-time|Part-time|Contract|Internship|Remote)\s+\d+$/ }).all()) {
  114 |       const expected = await countIn(button);
  115 |       await button.click();
  116 |       const shown = await site.main.locator('a[href*="/jobs/"]:not([href*="/portal/"])').locator('visible=true').count();
  117 |       if (shown !== expected) mismatches.push(`${(await button.innerText()).replace(/\s+/g, ' ')}: shows ${shown}`);
  118 |     }
  119 | 
  120 |     expect(mismatches).toEqual([]);
  121 |   });
  122 | 
  123 |   test('job listing opens its page', async ({ site, page }) => {
  124 |     await site.main.getByRole('button', { name: /Show closed/ }).locator('visible=true').first().click();
  125 |     const listing = site.main.locator('a[href*="/jobs/"]:not([href*="/portal/"])').locator('visible=true').first();
  126 |     const href = await listing.getAttribute('href');
  127 | 
  128 |     await listing.click();
  129 | 
  130 |     await expect(page).toHaveURL(href!);
  131 |     await expect(site.heading()).toBeVisible();
  132 |   });
  133 | 
  134 |   test('post a job asks to sign in', async ({ site, page }) => {
  135 |     await site.main.getByRole('link', { name: 'Post a job' }).click();
  136 | 
  137 |     await expect(page).toHaveURL(/\/portal\/login/);
  138 |   });
  139 | });
  140 | 
  141 | test.describe('BMN Space', () => {
  142 |   test.beforeEach(async ({ site }) => {
  143 |     await site.visit('/space/');
  144 |   });
  145 | 
  146 |   test('opens on Hot and All', async ({ site }) => {
  147 |     await expect(site.main.getByRole('link', { name: 'Hot', exact: true })).toHaveAttribute('aria-current', 'page');
  148 |     await expect(site.main.getByRole('link', { name: 'All', exact: true })).toHaveAttribute('aria-current', 'page');
  149 |   });
  150 | 
  151 |   for (const [sort, query] of [['New', 'sort=new'], ['Top', 'sort=top']] as const) {
  152 |     test(`${sort} sort updates the address and highlight`, async ({ site, page }) => {
  153 |       await site.main.getByRole('link', { name: sort, exact: true }).click();
  154 | 
  155 |       await expect(page).toHaveURL(`/space/?${query}`);
  156 |       await expect(site.main.getByRole('link', { name: sort, exact: true })).toHaveAttribute('aria-current', 'page');
  157 |       await expect(site.main.getByRole('link', { name: 'Hot', exact: true })).not.toHaveAttribute('aria-current', 'page');
  158 |     });
  159 |   }
  160 | 
  161 |   for (const topic of ['News', 'Tech', 'AI', 'Crypto', 'Startups', 'Jobs', 'Events', 'Chismis', 'Off-topic']) {
  162 |     test(`${topic} topic filters the feed`, async ({ site, page }) => {
  163 |       await site.main.getByRole('link', { name: topic, exact: true }).first().click();
  164 | 
  165 |       await expect(page).toHaveURL(`/space/?topic=${topic}`);
  166 |       await expect(site.heading()).toContainText(topic);
  167 |       await expect(site.main.getByText('No posts here yet.').or(site.main.getByRole('article').first())).toBeVisible();
  168 |     });
  169 |   }
  170 | 
  171 |   test('guests see a preview notice with a sign-in link back to Space', async ({ site }) => {
  172 |     await expect(site.main.getByText('You are reading a preview.')).toBeVisible();
  173 |     await expect(site.main.locator('a[href="/portal/login?next=%2Fspace%2F"]').first()).toBeVisible();
  174 |   });
  175 | });
  176 | 
  177 | const shareTargets = ['Share on X', 'Share on Facebook', 'Share on LinkedIn', 'Share on Reddit', 'Share on Telegram', 'Share on WhatsApp', 'Share by email'];
  178 | 
  179 | test.describe('Build page', () => {
  180 |   let url = '';
  181 | 
  182 |   test.beforeEach(async ({ site, page }) => {
  183 |     const path = await firstLink(page, '/builders/', 'main article h2 a, main article h3 a');
  184 |     test.skip(!path, 'no builds listed');
  185 |     await site.visit(path!);
  186 |     url = page.url();
  187 |   });
  188 | 
  189 |   test('share links point to this build', async ({ site }) => {
  190 |     for (const name of shareTargets) {
  191 |       await expect(site.main.getByRole('link', { name }), name).toHaveAttribute('href', new RegExp(escapeRegex(encodeURIComponent(url))));
  192 |     }
  193 |   });
  194 | 
  195 |   test('copy link copies the build address', async ({ site, page, context, browserName }) => {
  196 |     test.skip(browserName !== 'chromium', 'clipboard permissions');
  197 |     await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  198 | 
  199 |     await site.main.getByRole('button', { name: 'Copy link' }).click();
  200 | 
  201 |     expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(url);
  202 |   });
  203 | 
  204 |   test('category breadcrumb opens Builders filtered to that category', async ({ site, page }) => {
  205 |     const crumb = site.main.getByRole('navigation', { name: 'Breadcrumb' }).getByRole('link').last();
  206 |     const category = (await crumb.innerText()).trim();
  207 |     const title = (await site.heading().innerText()).trim();
  208 | 
  209 |     await crumb.click();
  210 |     await page.waitForResponse('**/api/events/build-categories');
  211 | 
  212 |     await expect(page).toHaveURL(/\/builders\/\?category=/);
> 213 |     await expect(site.main.locator('.bld-cat', { hasText: new RegExp(`^${escapeRegex(category)}`, 'i') })).toHaveClass(/is-active/);
      |                                                                                                            ^ Error: expect(locator).toHaveClass(expected) failed
  214 |     await expect(site.main.getByRole('article').locator('visible=true').filter({ hasText: title })).toBeVisible();
  215 |   });
  216 | 
  217 |   test('more builds open other builds', async ({ site, page }) => {
  218 |     const more = site.section('More builds').getByRole('article');
  219 |     test.skip(!(await more.count()), 'no other builds to suggest');
  220 |     const href = (await more.first().getByRole('heading').getByRole('link').getAttribute('href'))!;
  221 | 
  222 |     expect(new URL(href, page.url()).toString()).not.toBe(url);
  223 |     await more.first().getByRole('heading').getByRole('link').click();
  224 |     await expect(page).toHaveURL(href);
  225 |   });
  226 | });
  227 | 
  228 | test.describe('Job page', () => {
  229 |   test('closed job is labelled closed', async ({ site, page }) => {
  230 |     await site.visit('/jobs/');
  231 |     const listings = site.main.locator('a[href*="/jobs/"]:not([href*="/portal/"])');
  232 |     const toggle = site.main.getByRole('button', { name: /Show closed/ }).locator('visible=true').first();
  233 |     const closedCount = Number((await toggle.innerText()).match(/\((\d+)\)/)?.[1] ?? 0);
  234 |     test.skip(!closedCount, 'no closed jobs');
  235 |     await expect.poll(async () => (await listings.count()) - (await listings.locator('visible=true').count())).toBe(closedCount);
  236 |     const open = await listings.locator('visible=true').evaluateAll((as) => as.map((a) => a.getAttribute('href')));
  237 |     await site.main.getByRole('button', { name: /Show closed/ }).locator('visible=true').first().click();
  238 |     await expect(site.main.getByRole('button', { name: /Hide closed/ }).locator('visible=true').first()).toBeVisible();
  239 |     const closed = (await listings.locator('visible=true').evaluateAll((as) => as.map((a) => a.getAttribute('href')))).filter((h) => !open.includes(h));
  240 |     test.skip(!closed.length, 'no closed jobs');
  241 | 
  242 |     await site.visit(closed[0]!);
  243 | 
  244 |     await expect(site.main.getByRole('article').getByText('Closed', { exact: true })).toBeVisible();
  245 |     expect(page.url()).toContain('/jobs/');
  246 |   });
  247 | 
  248 |   test('share links and back to jobs', async ({ site, page }) => {
  249 |     const path = await firstLink(page, '/jobs/', 'main a[href*="/jobs/"]:not([href*="/portal/"])');
  250 |     test.skip(!path, 'no jobs listed');
  251 |     await site.visit(path!);
  252 | 
  253 |     for (const name of shareTargets) {
  254 |       await expect(site.main.getByRole('link', { name }), name).toHaveAttribute('href', new RegExp(escapeRegex(encodeURIComponent(page.url()))));
  255 |     }
  256 |     await site.main.getByRole('navigation', { name: 'Breadcrumb' }).getByRole('link', { name: 'Jobs' }).click();
  257 |     await expect(page).toHaveURL('/jobs/');
  258 |   });
  259 | });
  260 | 
  261 | test.describe('Space pages', () => {
  262 |   test('post page asks guests to sign in and come back', async ({ site, page }) => {
  263 |     const path = await firstLink(page, '/space/', 'main a[href^="/space/p/"]');
  264 |     test.skip(!path, 'no Space posts');
  265 |     await site.visit(path!);
  266 |     const next = `/portal/login?next=${encodeURIComponent(new URL(page.url()).pathname)}`;
  267 | 
  268 |     await expect(site.heading()).toHaveText(/\S/);
  269 |     await expect(site.main.getByRole('link', { name: 'Sign in to read' })).toHaveAttribute('href', next);
  270 |     for (const vote of await site.main.getByRole('link', { name: 'Sign in to vote' }).all()) {
  271 |       await expect(vote).toHaveAttribute('href', next);
  272 |     }
  273 |   });
  274 | 
  275 |   test('author link opens the member page', async ({ site, page }) => {
  276 |     const path = await firstLink(page, '/space/', 'main a[href^="/space/p/"]');
  277 |     test.skip(!path, 'no Space posts');
  278 |     await site.visit(path!);
  279 |     const member = site.main.locator('a[href^="/space/u/"]').first();
  280 |     const name = (await member.innerText()).trim();
  281 | 
  282 |     await member.click();
  283 | 
  284 |     await expect(page).toHaveURL(`/space/u/${name}`);
  285 |     await expect(site.heading()).toHaveText(name);
  286 |   });
  287 | 
  288 |   test('leaderboard rows link to their members', async ({ site, page }) => {
  289 |     await site.visit('/space/leaderboard');
  290 |     const rows = site.main.getByRole('table').getByRole('row').filter({ has: page.locator('a[href^="/space/u/"]') });
  291 |     test.skip(!(await rows.count()), 'leaderboard is empty');
  292 | 
  293 |     const wrong = await rows.evaluateAll((trs) =>
  294 |       trs.map((tr) => tr.querySelector('a')!).filter((a) => a.getAttribute('href') !== `/space/u/${a.textContent!.trim()}`).map((a) => a.outerHTML),
  295 |     );
  296 |     expect(wrong).toEqual([]);
  297 | 
  298 |     const first = rows.first().locator('a[href^="/space/u/"]');
  299 |     const name = (await first.innerText()).trim();
  300 |     await first.click();
  301 |     await expect(site.heading()).toHaveText(name);
  302 |   });
  303 | });
  304 | 
```