# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: accessibility.spec.ts >> Accessibility scan >> /builders/ has no serious accessibility problems
- Location: tests/accessibility.spec.ts:7:5

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "color-contrast (14): Elements must meet minimum color contrast ratio thresholds e.g. article:nth-child(1) > .bmn-card-body > .bmn-badge",
+ ]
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
          - /url: /portal/login?next=%2Fbuilders%2F
  - main [ref=e44]:
    - figure [ref=e46]:
      - img "Red and black circuit board with metallic pathways and solder points" [ref=e47]
    - generic [ref=e49]:
      - generic [ref=e50]:
        - generic [ref=e51]:
          - heading "Builders" [level=1] [ref=e52]
          - paragraph [ref=e54]: Tech built by our readers — any category, any stack.
        - link "Submit a build" [ref=e55] [cursor=pointer]:
          - /url: /portal/builds/new
      - heading "Top Builders" [level=2] [ref=e56]
      - list [ref=e57]:
        - listitem [ref=e58]:
          - generic [ref=e59]: "1"
          - generic [ref=e60]: Danielle
          - generic "2 builds, 93 views" [ref=e61]: 113 points
        - listitem [ref=e62]:
          - generic [ref=e63]: "2"
          - generic [ref=e64]: Banana
          - generic "5 builds, 54 views" [ref=e65]: 104 points
        - listitem [ref=e66]:
          - generic [ref=e67]: "3"
          - generic [ref=e68]: Kin
          - generic "2 builds, 0 views" [ref=e69]: 20 points
        - listitem [ref=e70]:
          - generic [ref=e71]: "4"
          - generic [ref=e72]: Gene
          - generic "1 build, 0 views" [ref=e73]: 10 points
        - listitem [ref=e74]:
          - generic [ref=e75]: "5"
          - generic [ref=e76]: Juliet
          - generic "1 build, 0 views" [ref=e77]: 10 points
        - listitem [ref=e78]:
          - generic [ref=e79]: "6"
          - generic [ref=e80]: Ruben
          - generic "1 build, 0 views" [ref=e81]: 10 points
      - heading "Top Categories" [level=2] [ref=e82]
      - generic [ref=e83]:
        - button "All" [pressed] [ref=e84] [cursor=pointer]
        - button "Data Privacy 2" [ref=e85] [cursor=pointer]:
          - text: Data Privacy
          - generic [ref=e86]: "2"
        - button "Gaming 2" [ref=e87] [cursor=pointer]:
          - text: Gaming
          - generic [ref=e88]: "2"
        - button "Technology 2" [ref=e89] [cursor=pointer]:
          - text: Technology
          - generic [ref=e90]: "2"
        - button "Credential Verification 1" [ref=e91] [cursor=pointer]:
          - text: Credential Verification
          - generic [ref=e92]: "1"
        - button "Document Management 1" [ref=e93] [cursor=pointer]:
          - text: Document Management
          - generic [ref=e94]: "1"
        - button "Finance 1" [ref=e95] [cursor=pointer]:
          - text: Finance
          - generic [ref=e96]: "1"
        - button "Game Assets 1" [ref=e97] [cursor=pointer]:
          - text: Game Assets
          - generic [ref=e98]: "1"
        - button "SaaS 1" [ref=e99] [cursor=pointer]:
          - text: SaaS
          - generic [ref=e100]: "1"
        - button "Student Financial Aid 1" [ref=e101] [cursor=pointer]:
          - text: Student Financial Aid
          - generic [ref=e102]: "1"
      - generic [ref=e103]:
        - article [ref=e104]:
          - img "GoBridgeSync" [ref=e106]
          - generic [ref=e107]:
            - link "Technology" [ref=e108] [cursor=pointer]:
              - /url: https://bananamedianetwork.com/tag/technology/
            - heading [level=2] [ref=e109]:
              - link "GoBridgeSync" [ref=e110] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/builders/gobridgesync/
            - paragraph [ref=e111]: Built by Banana
            - paragraph [ref=e112]: "GoBridgeSync keeps your files safe in Google Drive and the same on all your computers. Free and open source. Backup: your folders are copied to Google…"
            - time [ref=e114]: 25 Nov 2026
        - article [ref=e115]:
          - img "Tethering Pro" [ref=e117]
          - generic [ref=e118]:
            - heading [level=2] [ref=e119]:
              - link "Tethering Pro" [ref=e120] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/builders/tethering-pro/
            - paragraph [ref=e121]: Built by Banana
            - paragraph [ref=e122]: Tethering Pro helps you share your connection from one Android device to another using a Wi-Fi Direct hotspot and a local HTTP proxy. Main features:…
            - time [ref=e124]: 24 Nov 2026
        - article [ref=e125]:
          - img "Viper Panel" [ref=e127]
          - generic [ref=e128]:
            - link "Data Privacy" [ref=e129] [cursor=pointer]:
              - /url: https://bananamedianetwork.com/tag/data-privacy/
            - heading [level=2] [ref=e130]:
              - link "Viper Panel" [ref=e131] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/builders/viper-panel/
            - paragraph [ref=e132]: Built by Banana
            - paragraph [ref=e133]: Viper Panel is a simple and reliable app designed to help users access and manage supported server services quickly and efficiently. With Viper Panel…
            - time [ref=e135]: 24 Nov 2026
        - article [ref=e136]:
          - img "Vyprix VPN - Secure VPN core" [ref=e138]
          - generic [ref=e139]:
            - link "Data Privacy" [ref=e140] [cursor=pointer]:
              - /url: https://bananamedianetwork.com/tag/data-privacy/
            - heading [level=2] [ref=e141]:
              - link "Vyprix VPN - Secure VPN core" [ref=e142] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/builders/vyprix-vpn-secure-vpn-core/
            - paragraph [ref=e143]: Built by Banana
            - paragraph [ref=e144]: Vyprix VPN lets you securely share your Android device’s VPN connection with other devices using hotspot, repeater, and HTTP proxy modes. Built on a…
            - time [ref=e146]: 24 Nov 2026
        - article [ref=e147]:
          - img "Sargo Pro – Offline-First Facility Management Platform" [ref=e149]
          - generic [ref=e150]:
            - link "SaaS" [ref=e151] [cursor=pointer]:
              - /url: https://bananamedianetwork.com/tag/saas/
            - heading [level=2] [ref=e152]:
              - link "Sargo Pro – Offline-First Facility Management Platform" [ref=e153] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/builders/sargo-pro-offline-first-facility-management-platform/
            - paragraph [ref=e154]: Built by Gene
            - paragraph [ref=e155]: Sargo Pro is an offline-first business management platform designed for billiard halls, badminton courts, pickleball facilities, and other recreational…
            - time [ref=e157]: 7 Nov 2026
        - article [ref=e158]:
          - img "iSkolar" [ref=e160]
          - generic [ref=e161]:
            - link "Student Financial Aid" [ref=e162] [cursor=pointer]:
              - /url: https://bananamedianetwork.com/tag/student-financial-aid/
            - heading [level=2] [ref=e163]:
              - link "iSkolar" [ref=e164] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/builders/iskolar/
            - paragraph [ref=e165]: Built by Juliet
            - paragraph [ref=e166]: We believe a student’s chance to continue studying should not depend on how easily they can find a scholarship or navigate a confusing application…
            - time [ref=e168]: 31 Oct 2026
        - article [ref=e169]:
          - img "Chomp Snake Dice" [ref=e171]
          - generic [ref=e172]:
            - link "Gaming" [ref=e173] [cursor=pointer]:
              - /url: https://bananamedianetwork.com/tag/gaming/
            - heading [level=2] [ref=e174]:
              - link "Chomp Snake Dice" [ref=e175] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/builders/chomp-snake-dice/
            - paragraph [ref=e176]: Built by Kin
            - paragraph [ref=e177]: "Chomp is snakes and ladders, rebuilt around the best part: rolling the dice. Shake your iPhone or iPad and three dice tumble across the screen with real…"
            - time [ref=e179]: 28 Oct 2026
        - article [ref=e180]:
          - img "Pixilmate" [ref=e182]
          - generic [ref=e183]:
            - link "Game Assets" [ref=e184] [cursor=pointer]:
              - /url: https://bananamedianetwork.com/tag/game-assets/
            - heading [level=2] [ref=e185]:
              - link "Pixilmate" [ref=e186] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/builders/pixilmate/
            - paragraph [ref=e187]: Built by Kin
            - paragraph [ref=e188]: is an online, browser-based pixel art editor, animation platform, and portfolio showcase. It is designed specifically to help pixel artists create retro…
            - time [ref=e190]: 28 Oct 2026
        - article [ref=e191]:
          - img "Certifika" [ref=e193]
          - generic [ref=e194]:
            - link "Credential Verification" [ref=e195] [cursor=pointer]:
              - /url: https://bananamedianetwork.com/tag/credential-verification/
            - heading [level=2] [ref=e196]:
              - link "Certifika" [ref=e197] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/builders/certifika/
            - paragraph [ref=e198]: Built by Ruben
            - paragraph [ref=e199]: Certifika Certifika is a digital trust platform developed by Nuxify, a technology company based in Davao City, Philippines. Built on an EVM-based…
            - time [ref=e201]: 20 Oct 2026
        - article [ref=e202]:
          - img "Harvest Protocol" [ref=e204]
          - generic [ref=e205]:
            - heading [level=2] [ref=e206]:
              - link "Harvest Protocol" [ref=e207] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/builders/harvest-protocol/
            - paragraph [ref=e208]: Built by Danielle
            - paragraph [ref=e209]: Hey guys! Dan the Algorex here I’ve been working on something a a little different alongside alongside the Kamiyon Studio team, and I’m finally…
            - time [ref=e211]: 17 Sep 2026
        - article [ref=e212]:
          - 'img "BTC : Proof of War" [ref=e214]'
          - generic [ref=e215]:
            - heading [level=2] [ref=e216]:
              - 'link "BTC : Proof of War" [ref=e217] [cursor=pointer]':
                - /url: https://bananamedianetwork.com/builders/btc-proof-of-war/
            - paragraph [ref=e218]: Built by Danielle
            - paragraph [ref=e219]: hey guys, Dan the Algorex here! What if the Bitcoin market wasn't candles and numbers, but a live battlefield where bulls and bears fight over territory…
            - time [ref=e221]: 3 Sep 2026
        - article [ref=e222]:
          - img "SiPDF - PDF Reader & Tools" [ref=e224]
          - generic [ref=e225]:
            - link "Document Management" [ref=e226] [cursor=pointer]:
              - /url: https://bananamedianetwork.com/tag/document-management/
            - heading [level=2] [ref=e227]:
              - link "SiPDF - PDF Reader & Tools" [ref=e228] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/builders/sipdf-pdf-reader-tools/
            - paragraph [ref=e229]: Built by Banana
            - paragraph [ref=e230]: SiPDF is a fast, lightweight PDF reader for Android with a set of PDF tools built in. It runs entirely on your device. Open a document and start reading…
            - time [ref=e232]: 30 Aug 2026
  - contentinfo [ref=e233]:
    - generic [ref=e234]:
      - region "Market prices" [ref=e235]:
        - iframe [ref=e238]:
          - generic [ref=f1e4]:
            - link "Visit TradingView — financial charting platform and trading community":
              - /url: https://www.tradingview.com?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape-logo
      - generic [ref=e239]:
        - generic [ref=e240]:
          - link "Banana Media Network" [ref=e241] [cursor=pointer]:
            - /url: https://bananamedianetwork.com
            - generic [ref=e242]:
              - text: BANANA
              - generic [ref=e243]: MEDIA NETWORK
          - paragraph [ref=e244]: Southeast Asia’s leading independent tech news network in the Philippines. Peel Beyond the Surface. Question Everything.
          - generic [ref=e245]:
            - link "X" [ref=e246] [cursor=pointer]:
              - /url: https://x.com/BananaMediaNet
            - link "Facebook" [ref=e249] [cursor=pointer]:
              - /url: https://www.facebook.com/BananaMediaNetwork
            - link "Instagram" [ref=e252] [cursor=pointer]:
              - /url: https://www.instagram.com/bananamedianetwork
            - link "LinkedIn" [ref=e255] [cursor=pointer]:
              - /url: https://www.linkedin.com/company/banana-media-network
            - link "YouTube" [ref=e258] [cursor=pointer]:
              - /url: https://www.youtube.com/@bananamedianetwork
            - link "TikTok" [ref=e261] [cursor=pointer]:
              - /url: https://www.tiktok.com/@bananamedianetwork
        - navigation "Read" [ref=e264]:
          - heading "Read" [level=2] [ref=e265]
          - list [ref=e266]:
            - listitem [ref=e267]:
              - link "Latest" [ref=e268] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/
            - listitem [ref=e269]:
              - link "Archive" [ref=e270] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/archive/
            - listitem [ref=e271]:
              - link "Search" [ref=e272] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/search/
            - listitem [ref=e273]:
              - link "Op-Ed" [ref=e274] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/tag/opinion/
            - listitem [ref=e275]:
              - link "Podcast" [ref=e276] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/podcast/
            - listitem [ref=e277]:
              - link "Press releases" [ref=e278] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/press-releases/
            - listitem [ref=e279]:
              - link "RSS Feed" [ref=e280] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/rss/
        - navigation "Events" [ref=e282]:
          - heading "Events" [level=2] [ref=e283]
          - list [ref=e284]:
            - listitem [ref=e285]:
              - link "Upcoming events" [ref=e286] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/events/
            - listitem [ref=e287]:
              - link "Community events" [ref=e288] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/events/community/
            - listitem [ref=e289]:
              - link "Host an event" [ref=e290] [cursor=pointer]:
                - /url: /portal/events/new
        - navigation "Community" [ref=e291]:
          - heading "Community" [level=2] [ref=e292]
          - list [ref=e293]:
            - listitem [ref=e294]:
              - link "Builders" [ref=e295] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/builders/
            - listitem [ref=e296]:
              - link "Submit a build" [ref=e297] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/portal/builds/new
            - listitem [ref=e298]:
              - link "Jobs" [ref=e299] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/jobs/
            - listitem [ref=e300]:
              - link "Post a job" [ref=e301] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/portal/jobs/new
            - listitem [ref=e302]:
              - link "BMN Space" [ref=e303] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/space/
        - navigation "For Business" [ref=e304]:
          - heading "For Business" [level=2] [ref=e305]
          - list [ref=e306]:
            - listitem [ref=e307]:
              - link "Advertise" [ref=e308] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/advertise/
            - listitem [ref=e309]:
              - link "Solutions" [ref=e310] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/solutions/
            - listitem [ref=e311]:
              - link "Partners" [ref=e312] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/partners/
            - listitem [ref=e313]:
              - link "Contact" [ref=e314] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/contact-us/
        - navigation "Company" [ref=e315]:
          - heading "Company" [level=2] [ref=e316]
          - list [ref=e317]:
            - listitem [ref=e318]:
              - link "About" [ref=e319] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/about/
            - listitem [ref=e320]:
              - link "Help & FAQ" [ref=e321] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/faq/
            - listitem [ref=e322]:
              - link "Cookie settings" [ref=e323] [cursor=pointer]:
                - /url: "#cookie-settings"
        - navigation "Trust" [ref=e324]:
          - heading "Trust" [level=2] [ref=e325]
          - list [ref=e326]:
            - listitem [ref=e327]:
              - link "Editorial policy" [ref=e328] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/editorial-policy/
            - listitem [ref=e329]:
              - link "Corrections" [ref=e330] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/corrections/
            - listitem [ref=e331]:
              - link "Privacy" [ref=e332] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/privacy-policy/
            - listitem [ref=e333]:
              - link "Terms" [ref=e334] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/terms/
      - generic [ref=e335]:
        - generic [ref=e336]: © 2026 Banana Media Network. All rights reserved.
        - generic [ref=e337]:
          - text: Metro Manila, PH ·
          - link "info@bananamedianetwork.com" [ref=e338] [cursor=pointer]:
            - /url: mailto:info@bananamedianetwork.com
```

# Test source

```ts
  1   | import AxeBuilder from '@axe-core/playwright';
  2   | import { test, expect } from '../support/fixtures';
  3   | import { PUBLIC_PAGES } from '../support/site-map';
  4   | 
  5   | test.describe('Accessibility scan', () => {
  6   |   for (const { path } of PUBLIC_PAGES) {
  7   |     test(`${path} has no serious accessibility problems`, async ({ site, page }) => {
  8   |       await site.visit(path);
  9   | 
  10  |       const { violations } = await new AxeBuilder({ page }).exclude('iframe[title*="TradingView"]').withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
  11  |       const serious = violations
  12  |         .filter((v) => v.impact === 'serious' || v.impact === 'critical')
  13  |         .map((v) => `${v.id} (${v.nodes.length}): ${v.help} e.g. ${v.nodes[0].target.join(' ')}`);
  14  | 
> 15  |       expect(serious).toEqual([]);
      |                       ^ Error: expect(received).toEqual(expected) // deep equality
  16  |     });
  17  |   }
  18  | });
  19  | 
  20  | test.describe('Keyboard', () => {
  21  |   test.beforeEach(async ({ isMobile }) => {
  22  |     test.skip(isMobile, 'keyboard navigation is a desktop check');
  23  |   });
  24  | 
  25  |   const focused = (page: import('@playwright/test').Page) =>
  26  |     page.evaluate(() => {
  27  |       const el = document.activeElement as HTMLElement;
  28  |       const style = getComputedStyle(el);
  29  |       return {
  30  |         tag: el.tagName,
  31  |         text: el.textContent?.trim().replace(/\s+/g, ' ').slice(0, 40) ?? '',
  32  |         href: el.getAttribute('href'),
  33  |         visible: style.outlineStyle !== 'none' && style.outlineWidth !== '0px' || style.boxShadow !== 'none',
  34  |       };
  35  |     });
  36  | 
  37  |   test('skip link comes first and jumps to the content', async ({ site, page }) => {
  38  |     await site.visit('/');
  39  | 
  40  |     await page.keyboard.press('Tab');
  41  |     expect(await focused(page)).toMatchObject({ text: 'Skip to content', href: '#main' });
  42  | 
  43  |     await page.keyboard.press('Enter');
  44  |     await expect(page).toHaveURL(/#main$/);
  45  |     await expect(page.locator('#main')).toBeInViewport();
  46  |   });
  47  | 
  48  |   test('header dropdown opens with Enter and closes with Escape', async ({ site, page }) => {
  49  |     await site.visit('/');
  50  |     const topics = site.mainNav.locator('summary', { hasText: 'Topics' });
  51  |     const menu = site.mainNav.locator('details').filter({ has: page.locator('summary', { hasText: 'Topics' }) });
  52  | 
  53  |     await topics.focus();
  54  |     await page.keyboard.press('Enter');
  55  |     await expect(menu).toHaveAttribute('open', '');
  56  | 
  57  |     await page.keyboard.press('Tab');
  58  |     expect((await focused(page)).tag).toBe('A');
  59  |     await expect(menu.getByRole('link').first()).toBeFocused();
  60  | 
  61  |     await page.keyboard.press('Escape');
  62  |     await expect(menu).not.toHaveAttribute('open', '');
  63  |     await expect(topics).toBeFocused();
  64  |   });
  65  | 
  66  |   test('keyboard focus is always visible', async ({ site, page }) => {
  67  |     await site.visit('/');
  68  |     const hidden: string[] = [];
  69  | 
  70  |     for (let i = 0; i < 20; i++) {
  71  |       await page.keyboard.press('Tab');
  72  |       const el = await focused(page);
  73  |       if (!el.visible) hidden.push(`${el.tag} "${el.text}"`);
  74  |     }
  75  | 
  76  |     expect(hidden).toEqual([]);
  77  |   });
  78  | });
  79  | 
  80  | test.describe('Reduced motion', () => {
  81  |   for (const path of ['/', '/markets/', '/events/']) {
  82  |     test(`${path} stops looping animations when motion is reduced`, async ({ site, page }) => {
  83  |       await page.emulateMedia({ reducedMotion: 'reduce' });
  84  |       await site.visit(path);
  85  | 
  86  |       const looping = await page.evaluate(() =>
  87  |         document
  88  |           .getAnimations()
  89  |           .filter((a) => a.playState === 'running' && a.effect?.getTiming().iterations === Infinity)
  90  |           .map((a) => {
  91  |             const target = (a.effect as KeyframeEffect).target as HTMLElement | null;
  92  |             return `${target?.tagName.toLowerCase()}.${[...(target?.classList ?? [])].join('.')}`;
  93  |           }),
  94  |       );
  95  | 
  96  |       expect(looping).toEqual([]);
  97  |     });
  98  |   }
  99  | });
  100 | 
```