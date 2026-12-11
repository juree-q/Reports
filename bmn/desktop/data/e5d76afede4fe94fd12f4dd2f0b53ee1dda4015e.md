# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: pages.spec.ts >> Public pages >> /events/organiser/?o=qa-does-not-exist shows not found
- Location: tests/pages.spec.ts:38:5

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 404
Received: 200
```

# Page snapshot

```yaml
- generic [ref=e2]:
  - link "Skip to content" [ref=e3] [cursor=pointer]:
    - /url: "#main"
  - banner [ref=e4]:
    - generic [ref=e5]:
      - link "Banana Media Network" [ref=e6] [cursor=pointer]:
        - /url: https://bananamedianetwork.com
        - generic [ref=e7]:
          - text: BANANA
          - generic [ref=e8]: MEDIA NETWORK
      - navigation "Main" [ref=e9]:
        - list [ref=e10]:
          - listitem [ref=e11]:
            - link "Latest" [ref=e12] [cursor=pointer]:
              - /url: /
          - listitem [ref=e13]:
            - group [ref=e14]:
              - generic "Topics" [ref=e15] [cursor=pointer]
          - listitem [ref=e18]:
            - link "Markets" [ref=e19] [cursor=pointer]:
              - /url: /markets/
          - listitem [ref=e20]:
            - group [ref=e21]:
              - generic "Events" [ref=e22] [cursor=pointer]
          - listitem [ref=e25]:
            - group [ref=e26]:
              - generic "Community" [ref=e27] [cursor=pointer]
          - listitem [ref=e30]:
            - group [ref=e31]:
              - generic "For Business" [ref=e32] [cursor=pointer]
      - generic [ref=e35]:
        - link "Search" [ref=e36] [cursor=pointer]:
          - /url: "#/search"
        - 'button "Theme: light. Switch theme" [ref=e39] [cursor=pointer]'
        - link "Work with us" [ref=e42] [cursor=pointer]:
          - /url: /advertise/
        - link "Sign in" [ref=e43] [cursor=pointer]:
          - /url: /portal/login?next=%2Fevents%2Forganiser%2F%3Fo%3Dqa-does-not-exist
  - main [ref=e44]:
    - generic [ref=e46]:
      - link "All events" [ref=e47] [cursor=pointer]:
        - /url: /events/
      - heading "Qa Does Not Exist" [level=1] [ref=e51]
      - generic [ref=e52]: No events found for that organizer.
  - contentinfo [ref=e53]:
    - generic [ref=e54]:
      - region "Market prices" [ref=e55]:
        - iframe [ref=e58]:
          - generic [ref=f1e4]:
            - link "Visit TradingView — financial charting platform and trading community":
              - /url: https://www.tradingview.com?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape-logo
      - generic [ref=e59]:
        - generic [ref=e60]:
          - link "Banana Media Network" [ref=e61] [cursor=pointer]:
            - /url: https://bananamedianetwork.com
            - generic [ref=e62]:
              - text: BANANA
              - generic [ref=e63]: MEDIA NETWORK
          - paragraph [ref=e64]: Southeast Asia’s leading independent tech news network in the Philippines. Peel Beyond the Surface. Question Everything.
          - generic [ref=e65]:
            - link "X" [ref=e66] [cursor=pointer]:
              - /url: https://x.com/BananaMediaNet
            - link "Facebook" [ref=e69] [cursor=pointer]:
              - /url: https://www.facebook.com/BananaMediaNetwork
            - link "Instagram" [ref=e72] [cursor=pointer]:
              - /url: https://www.instagram.com/bananamedianetwork
            - link "LinkedIn" [ref=e75] [cursor=pointer]:
              - /url: https://www.linkedin.com/company/banana-media-network
            - link "YouTube" [ref=e78] [cursor=pointer]:
              - /url: https://www.youtube.com/@bananamedianetwork
            - link "TikTok" [ref=e81] [cursor=pointer]:
              - /url: https://www.tiktok.com/@bananamedianetwork
        - navigation "Read" [ref=e84]:
          - heading "Read" [level=2] [ref=e85]
          - list [ref=e86]:
            - listitem [ref=e87]:
              - link "Latest" [ref=e88] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/
            - listitem [ref=e89]:
              - link "Archive" [ref=e90] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/archive/
            - listitem [ref=e91]:
              - link "Search" [ref=e92] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/search/
            - listitem [ref=e93]:
              - link "Op-Ed" [ref=e94] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/tag/opinion/
            - listitem [ref=e95]:
              - link "Podcast" [ref=e96] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/podcast/
            - listitem [ref=e97]:
              - link "Press releases" [ref=e98] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/press-releases/
            - listitem [ref=e99]:
              - link "RSS Feed" [ref=e100] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/rss/
        - navigation "Events" [ref=e102]:
          - heading "Events" [level=2] [ref=e103]
          - list [ref=e104]:
            - listitem [ref=e105]:
              - link "Upcoming events" [ref=e106] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/events/
            - listitem [ref=e107]:
              - link "Community events" [ref=e108] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/events/community/
            - listitem [ref=e109]:
              - link "Host an event" [ref=e110] [cursor=pointer]:
                - /url: /portal/events/new
        - navigation "Community" [ref=e111]:
          - heading "Community" [level=2] [ref=e112]
          - list [ref=e113]:
            - listitem [ref=e114]:
              - link "Builders" [ref=e115] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/builders/
            - listitem [ref=e116]:
              - link "Submit a build" [ref=e117] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/portal/builds/new
            - listitem [ref=e118]:
              - link "Jobs" [ref=e119] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/jobs/
            - listitem [ref=e120]:
              - link "Post a job" [ref=e121] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/portal/jobs/new
            - listitem [ref=e122]:
              - link "BMN Space" [ref=e123] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/space/
        - navigation "For Business" [ref=e124]:
          - heading "For Business" [level=2] [ref=e125]
          - list [ref=e126]:
            - listitem [ref=e127]:
              - link "Advertise" [ref=e128] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/advertise/
            - listitem [ref=e129]:
              - link "Solutions" [ref=e130] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/solutions/
            - listitem [ref=e131]:
              - link "Partners" [ref=e132] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/partners/
            - listitem [ref=e133]:
              - link "Contact" [ref=e134] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/contact-us/
        - navigation "Company" [ref=e135]:
          - heading "Company" [level=2] [ref=e136]
          - list [ref=e137]:
            - listitem [ref=e138]:
              - link "About" [ref=e139] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/about/
            - listitem [ref=e140]:
              - link "Help & FAQ" [ref=e141] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/faq/
            - listitem [ref=e142]:
              - link "Cookie settings" [ref=e143] [cursor=pointer]:
                - /url: "#cookie-settings"
        - navigation "Trust" [ref=e144]:
          - heading "Trust" [level=2] [ref=e145]
          - list [ref=e146]:
            - listitem [ref=e147]:
              - link "Editorial policy" [ref=e148] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/editorial-policy/
            - listitem [ref=e149]:
              - link "Corrections" [ref=e150] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/corrections/
            - listitem [ref=e151]:
              - link "Privacy" [ref=e152] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/privacy-policy/
            - listitem [ref=e153]:
              - link "Terms" [ref=e154] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/terms/
      - generic [ref=e155]:
        - generic [ref=e156]: © 2026 Banana Media Network. All rights reserved.
        - generic [ref=e157]:
          - text: Metro Manila, PH ·
          - link "info@bananamedianetwork.com" [ref=e158] [cursor=pointer]:
            - /url: mailto:info@bananamedianetwork.com
```

# Test source

```ts
  1   | import { test, expect } from '../support/fixtures';
  2   | import { PUBLIC_PAGES, SIGN_IN_REQUIRED } from '../support/site-map';
  3   | import { firstLink, recentStories } from '../support/content';
  4   | 
  5   | test.describe('Public pages', () => {
  6   |   for (const { path, heading, title } of PUBLIC_PAGES) {
  7   |     test(`${path} loads`, { tag: '@smoke' }, async ({ site, page, health }, testInfo) => {
  8   |       const response = await site.visit(path);
  9   | 
  10  |       expect(response?.status()).toBe(200);
  11  |       await expect(page).toHaveTitle(title);
  12  |       await expect(site.heading().first()).toHaveText(heading);
  13  |       if (!path.startsWith('/portal/')) await expect(site.footer).toBeVisible();
  14  | 
  15  |       const { scrollWidth, clientWidth } = await page.evaluate(() => {
  16  |         const { scrollWidth, clientWidth } = document.documentElement;
  17  |         return { scrollWidth, clientWidth };
  18  |       });
  19  |       expect(scrollWidth, 'page is wider than the screen').toBeLessThanOrEqual(clientWidth);
  20  | 
  21  |       await health.settle();
  22  |       health.reportWarnings(testInfo);
  23  |       expect(health.newSiteErrors).toEqual([]);
  24  |     });
  25  |   }
  26  | 
  27  |   test('page titles are not repeated', async ({ site, page }) => {
  28  |     const repeated: string[] = [];
  29  |     for (const { path } of PUBLIC_PAGES) {
  30  |       await site.visit(path);
  31  |       const parts = (await page.title()).split(/\s[·|—-]\s/).map((p) => p.trim());
  32  |       if (new Set(parts).size !== parts.length) repeated.push(`${path}: "${await page.title()}"`);
  33  |     }
  34  |     expect(repeated).toEqual([]);
  35  |   });
  36  | 
  37  |   for (const path of ['/qa-this-page-does-not-exist/', '/events/organiser/?o=qa-does-not-exist', '/space/p/qa-does-not-exist', '/space/u/qa-does-not-exist']) {
  38  |     test(`${path} shows not found`, async ({ site, page }) => {
  39  |       const response = await site.visit(path);
  40  | 
> 41  |       expect(response?.status()).toBe(404);
      |                                  ^ Error: expect(received).toBe(expected) // Object.is equality
  42  |       await expect(site.header).toBeVisible();
  43  |       await expect(page.getByText(/doesn.t exist|does not exist|not found/i).first(), 'tells the visitor the page is missing').toBeVisible();
  44  |     });
  45  |   }
  46  | 
  47  |   test('/book/ opens the booking calendar', async ({ request }) => {
  48  |     const response = await request.get('/book/', { maxRedirects: 0 });
  49  | 
  50  |     expect(response.status()).toBeGreaterThanOrEqual(300);
  51  |     expect(response.status()).toBeLessThan(400);
  52  |     expect(response.headers().location).toMatch(/^https:\/\/cal\.com\//);
  53  |   });
  54  | });
  55  | 
  56  | test.describe('Detail pages', () => {
  57  |   const DETAILS = [
  58  |     ['organiser', '/events/community/', 'main a[href*="/events/organiser/?o="]'],
  59  |     ['builder', '/builders/', 'main article h2 a, main article h3 a'],
  60  |     ['job', '/jobs/', 'main a[href*="/jobs/"]:not([href*="/portal/"])'],
  61  |     ['Space post', '/space/', 'main a[href^="/space/p/"]'],
  62  |     ['Space member', '/space/leaderboard', 'main a[href^="/space/u/"]'],
  63  |     ['author', 'latest story', 'main a[href*="/author/"]'],
  64  |   ] as const;
  65  | 
  66  |   for (const [kind, listing, selector] of DETAILS) {
  67  |     test(`${kind} page loads`, async ({ site, page, health, request }, testInfo) => {
  68  |       const from = listing === 'latest story' ? (await recentStories(request))[0].path : listing;
  69  |       const path = await firstLink(page, from, selector);
  70  |       test.skip(!path, `no ${kind} pages linked from ${from}`);
  71  | 
  72  |       const response = await site.visit(path!);
  73  | 
  74  |       expect(response?.status()).toBe(200);
  75  |       await expect(site.heading().first()).toHaveText(/\S/);
  76  |       await expect(site.footer).toBeVisible();
  77  |       const { scrollWidth, clientWidth } = await page.evaluate(() => {
  78  |         const { scrollWidth, clientWidth } = document.documentElement;
  79  |         return { scrollWidth, clientWidth };
  80  |       });
  81  |       expect(scrollWidth, 'page is wider than the screen').toBeLessThanOrEqual(clientWidth);
  82  | 
  83  |       await health.settle();
  84  |       health.reportWarnings(testInfo);
  85  |       expect(health.newSiteErrors).toEqual([]);
  86  |     });
  87  |   }
  88  | });
  89  | 
  90  | test.describe('Sign-in protected pages', () => {
  91  |   for (const path of SIGN_IN_REQUIRED) {
  92  |     test(`${path} asks to sign in and returns afterwards`, async ({ site, page }) => {
  93  |       await site.visit(path);
  94  | 
  95  |       await expect(page).toHaveURL(/\/portal\/login/);
  96  |       await expect(site.heading()).toHaveText('Welcome back.');
  97  |       if (path !== '/portal/') {
  98  |         expect(new URL(page.url()).searchParams.get('next'), 'sign-in should remember where you were going').toBe(path);
  99  |       }
  100 |     });
  101 |   }
  102 | });
  103 | 
```