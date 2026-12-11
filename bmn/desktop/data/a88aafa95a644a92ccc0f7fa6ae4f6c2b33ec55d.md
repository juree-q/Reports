# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: accessibility.spec.ts >> Accessibility scan >> /terms/ has no serious accessibility problems
- Location: tests/accessibility.spec.ts:8:5

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "color-contrast (2): Elements must meet minimum color contrast ratio thresholds e.g. .bmn-p-meta",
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
          - /url: /portal/login?next=%2Fterms%2F
  - main [ref=e44]:
    - article [ref=e45]:
      - figure [ref=e47]:
        - img "Rack of servers in a data center" [ref=e48]
      - generic [ref=e49]:
        - heading "Terms of Use" [level=1] [ref=e50]
        - complementary [ref=e51]:
          - generic [ref=e52]: "Share:"
          - link "Share on X" [ref=e53] [cursor=pointer]:
            - /url: https://x.com/intent/post?text=Terms+of+Use&url=https%3A%2F%2Fbananamedianetwork.com%2Fterms%2F
          - link "Share on Facebook" [ref=e56] [cursor=pointer]:
            - /url: https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fbananamedianetwork.com%2Fterms%2F
          - link "Share on LinkedIn" [ref=e59] [cursor=pointer]:
            - /url: https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fbananamedianetwork.com%2Fterms%2F
          - link "Share on Reddit" [ref=e62] [cursor=pointer]:
            - /url: https://www.reddit.com/submit?url=https%3A%2F%2Fbananamedianetwork.com%2Fterms%2F&title=Terms+of+Use
          - link "Share on Telegram" [ref=e65] [cursor=pointer]:
            - /url: https://t.me/share/url?url=https%3A%2F%2Fbananamedianetwork.com%2Fterms%2F&text=Terms+of+Use
          - link "Share on WhatsApp" [ref=e68] [cursor=pointer]:
            - /url: https://wa.me/?text=Terms+of+Use%20https%3A%2F%2Fbananamedianetwork.com%2Fterms%2F
          - link "Share by email" [ref=e71] [cursor=pointer]:
            - /url: mailto:?subject=Terms+of+Use&body=https%3A%2F%2Fbananamedianetwork.com%2Fterms%2F
          - button "Copy link" [ref=e74] [cursor=pointer]
      - generic [ref=e78]:
        - paragraph [ref=e79]: Last updated 10 August 2026
        - paragraph [ref=e80]: These terms govern your use of bananamedianetwork.com and the services on it. Using the site means accepting them.
        - paragraph [ref=e81]: Banana Media Network is based in Metro Manila, Philippines.
        - generic [ref=e82]:
          - heading "The short version" [level=2] [ref=e83]
          - paragraph [ref=e84]: The full terms are below and they are what count. This is what most people came here to find out.
          - generic [ref=e85]:
            - term [ref=e86]: Can I quote your article?
            - definition [ref=e87]: Yes. A paragraph or two, with our name on it and a link back. No permission needed, no form to fill in, and that will never change.
            - term [ref=e88]: Can I republish the whole thing?
            - definition [ref=e89]: Not without asking. Email us and say where it would run — we say yes more often than not, and it costs nothing to ask.
            - term [ref=e90]: Can I use it to train an AI model?
            - definition [ref=e91]: "Yes. We allow our published articles to be used for training, and we say so in a form machines can read as well as people — our robots.txt declares it. What we ask in return is attribution: name us and link to the piece where our reporting is used. Republishing an article in full is a separate thing and still needs permission."
            - term [ref=e92]: Who owns what I post in a comment?
            - definition [ref=e93]: You do. You give us permission to show it here; we do not take ownership of it, and you can ask us to remove it.
            - term [ref=e94]: What if you get something wrong?
            - definition [ref=e95]:
              - text: Tell us and we correct it in the open, under our
              - link "Corrections Policy" [ref=e96] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/corrections/
              - text: . We do not quietly edit a story and pretend it always said that.
        - heading "Using the site" [level=2] [ref=e97]
        - paragraph [ref=e98]: "You may read, share and link to our articles freely. You may not:"
        - list [ref=e99]:
          - listitem [ref=e100]: republish our articles in full without written permission;
          - listitem [ref=e101]: scrape the site at a rate that degrades it for other readers, or bypass any measure we use to prevent that;
          - listitem [ref=e102]: use the site to distribute malware, spam, or unlawful material;
          - listitem [ref=e103]: impersonate another person or misrepresent who you are acting for;
          - listitem [ref=e104]: attempt to reach accounts, systems or data that are not yours.
        - heading "Our content" [level=2] [ref=e105]
        - paragraph [ref=e106]: Articles, photographs, audio and design on this site are our property or used with permission, and are protected by copyright. We publish from the Philippines, and our work is protected in every country party to the Berne Convention, which is most of them.
        - heading "What you may do without asking" [level=3] [ref=e107]
        - paragraph [ref=e108]: Quote a reasonable extract — a paragraph or two — with attribution to Banana Media Network and a link back to the article. Share our links anywhere. Link to us from anywhere. Use our articles in a classroom. None of that needs our permission and none of it ever will.
        - heading "What needs our permission" [level=3] [ref=e109]
        - paragraph [ref=e110]:
          - text: Republishing an article in full, translating it, adapting it, syndicating it, or including it in something you sell. Write to
          - link "info@bananamedianetwork.com" [ref=e111] [cursor=pointer]:
            - /url: mailto:info@bananamedianetwork.com
          - text: with the article and where you want to put it.
        - paragraph [ref=e112]: For non-profit, educational and community use we usually say yes, and quickly. We ask you to write first so we know where our work has ended up, not so we can charge you for it.
        - heading "Text and data mining" [level=3] [ref=e113]
        - paragraph [ref=e114]:
          - text: We permit the journalism we publish — our articles, and the pages we have written — to be used for text and data mining, including to train, fine-tune and evaluate machine learning models. We do not reserve rights against it under Article 4(3) of EU Directive 2019/790. This permission is stated in machine-readable form in our
          - link "robots.txt" [ref=e115] [cursor=pointer]:
            - /url: https://bananamedianetwork.com/robots.txt
          - text: ", which sets"
          - code [ref=e116]: ai-train=yes
          - text: and turns no crawler away.
        - paragraph [ref=e117]:
          - text: It covers our own work and nothing else. Comments, event submissions, tips and anything else sent to us by a reader remain the property of whoever wrote them, and the permission they gave us was to publish it here — not to license it onward. We cannot grant what we do not hold, so we do not. The same goes for personal information of any kind, which is dealt with in our
          - link "privacy policy" [ref=e118] [cursor=pointer]:
            - /url: https://bananamedianetwork.com/privacy-policy/
          - text: .
        - paragraph [ref=e119]: We ask for attribution. Where our reporting informs an answer, name Banana Media Network and link to the article. We are not able to enforce that against a model, and we are asking rather than requiring — but it is the difference between a publisher worth reading and a dataset.
        - paragraph [ref=e120]: "Permission to mine is not permission to reprint. The limits above still apply in full: you may not republish our articles in their entirety without written permission, and you may not crawl at a rate that degrades the site for other readers. Photographs, logos and other third-party material on this site are covered by their own rights, which we cannot grant on anyone's behalf."
        - paragraph [ref=e121]: If you want a licence on different terms, or a bulk feed rather than a crawl, write to us.
        - heading "Your account" [level=2] [ref=e122]
        - paragraph [ref=e123]: Accounts are for one person. You are responsible for what happens under yours, and for keeping access to your email secure, since that is how signing in works. Tell us if you think someone else has access.
        - paragraph [ref=e124]: We may suspend an account being used to abuse the site or other readers.
        - heading "What you submit" [level=2] [ref=e125]
        - paragraph [ref=e126]: When you send us an event submission, a tip, or anything else, you keep ownership of it. You give us permission to publish, edit and distribute it in connection with the site.
        - paragraph [ref=e127]: You confirm that what you send is yours to send, is accurate as far as you know, and does not infringe anyone's rights. We review event submissions before they appear, but we do not verify every detail — an event listing is the organiser's representation, not ours.
        - heading "Events" [level=2] [ref=e128]
        - paragraph [ref=e129]: Events listed here are run by their organisers, not by us, unless we say otherwise. Registering commits you to the organiser's terms. We are not responsible for an event being cancelled, moved, or not being what its listing described, and refunds are a matter between you and the organiser.
        - paragraph [ref=e130]:
          - text: Your registration details are passed to the organiser of that event. See our
          - link "Privacy Policy" [ref=e131] [cursor=pointer]:
            - /url: https://bananamedianetwork.com/privacy-policy/
          - text: .
        - heading "Newsletters" [level=2] [ref=e132]
        - paragraph [ref=e133]: Subscribing means we may email you about our journalism and the things we run. Every email carries an unsubscribe link and it works immediately.
        - heading "Links to other sites" [level=2] [ref=e134]
        - paragraph [ref=e135]: We link out often. We do not control those sites and are not responsible for what is on them.
        - heading "Accuracy and availability" [level=2] [ref=e136]
        - paragraph [ref=e137]:
          - text: We work hard to be accurate and we correct errors under our
          - link "Corrections Policy" [ref=e138] [cursor=pointer]:
            - /url: https://bananamedianetwork.com/corrections/
          - text: .
        - paragraph [ref=e140]: Nothing here is professional, legal, financial or investment advice. An article about a company is not a recommendation to buy anything, and coverage of a funding round is not an endorsement of the company raising it.
        - paragraph [ref=e141]: We do not guarantee the site will always be available or uninterrupted.
        - heading "Liability" [level=2] [ref=e142]
        - paragraph [ref=e143]: To the extent the law allows, we are not liable for indirect or consequential loss arising from your use of the site, including lost profits or lost data. Nothing in these terms limits liability that cannot lawfully be limited.
        - heading "Changes" [level=2] [ref=e144]
        - paragraph [ref=e145]: We may update these terms. The date at the top will change, and continuing to use the site after that means you accept the update.
        - heading "Governing law" [level=2] [ref=e146]
        - paragraph [ref=e147]: These terms are governed by the laws of the Republic of the Philippines, and the courts of Metro Manila have jurisdiction over any dispute.
        - paragraph [ref=e148]: If you are a consumer resident elsewhere, this does not remove rights your own country's law gives you, and does not stop you bringing a claim where that law says you may.
        - generic [ref=e149]:
          - heading "Contact" [level=2] [ref=e150]
          - paragraph [ref=e151]:
            - link "info@bananamedianetwork.com" [ref=e152] [cursor=pointer]:
              - /url: mailto:info@bananamedianetwork.com
  - contentinfo [ref=e153]:
    - generic [ref=e154]:
      - region "Market prices" [ref=e155]:
        - iframe [ref=e158]:
          - generic [ref=f1e3]:
            - generic [ref=f1e6]:
              - generic [ref=f1e7]:
                - link "USD/PHP 63.99 −0.09 (−0.14%)" [ref=f1e8] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FX_IDC-USDPHP/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e10]:
                    - generic [ref=f1e14]:
                      - generic [ref=f1e15]: USD/PHP
                      - generic "Market open"
                    - generic [ref=f1e16]: "63.99"
                    - generic [ref=f1e18]:
                      - generic [ref=f1e19]: −0.09
                      - generic [ref=f1e20]: (−0.14%)
                - link "S&P 500 6,996.6 −37.10 (−0.53%)" [ref=f1e21] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FOREXCOM-SPXUSD/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e23]:
                    - generic [ref=f1e26]:
                      - generic [ref=f1e27]: S&P 500
                      - generic "Market open"
                    - generic [ref=f1e28]: 6,996.6
                    - generic [ref=f1e30]:
                      - generic [ref=f1e31]: −37.10
                      - generic [ref=f1e32]: (−0.53%)
                - link "Nasdaq 100 25,689.5 −219.20 (−0.85%)" [ref=f1e33] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FOREXCOM-NSXUSD/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e35]:
                    - generic [ref=f1e38]:
                      - generic [ref=f1e39]: Nasdaq 100
                      - generic "Market open"
                    - generic [ref=f1e40]: 25,689.5
                    - generic [ref=f1e42]:
                      - generic [ref=f1e43]: −219.20
                      - generic [ref=f1e44]: (−0.85%)
                - link "Dow 30 48,875.9 −199.30 (−0.41%)" [ref=f1e45] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FOREXCOM-DJI/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e47]:
                    - generic [ref=f1e50]:
                      - generic [ref=f1e51]: Dow 30
                      - generic "Market open"
                    - generic [ref=f1e52]: 48,875.9
                    - generic [ref=f1e54]:
                      - generic [ref=f1e55]: −199.30
                      - generic [ref=f1e56]: (−0.41%)
                - link "Japan 225 57,316 −855.00 (−1.47%)" [ref=f1e57] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FOREXCOM-JPXJPY/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e59]:
                    - generic [ref=f1e62]:
                      - generic [ref=f1e63]: Japan 225
                      - generic "Market open"
                    - generic [ref=f1e64]: 57,316
                    - generic [ref=f1e66]:
                      - generic [ref=f1e67]: −855.00
                      - generic [ref=f1e68]: (−1.47%)
                - link "Hong Kong 50 22,206 +150.00 (+0.68%)" [ref=f1e69] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FOREXCOM-HKXHKD/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e71]:
                    - generic [ref=f1e74]:
                      - generic [ref=f1e75]: Hong Kong 50
                      - generic "Market open"
                    - generic [ref=f1e76]: 22,206
                    - generic [ref=f1e78]:
                      - generic [ref=f1e79]: "+150.00"
                      - generic [ref=f1e80]: (+0.68%)
                - link "Australia 200 8,828.5 −140.80 (−1.57%)" [ref=f1e81] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FOREXCOM-AUXAUD/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e83]:
                    - generic [ref=f1e86]:
                      - generic [ref=f1e87]: Australia 200
                      - generic "Market open"
                    - generic [ref=f1e88]: 8,828.5
                    - generic [ref=f1e90]:
                      - generic [ref=f1e91]: −140.80
                      - generic [ref=f1e92]: (−1.57%)
                - link "UK 100 10,687.3 −121.80 (−1.13%)" [ref=f1e93] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FOREXCOM-UKXGBP/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e95]:
                    - generic [ref=f1e98]:
                      - generic [ref=f1e99]: UK 100
                      - generic "Market open"
                    - generic [ref=f1e100]: 10,687.3
                    - generic [ref=f1e102]:
                      - generic [ref=f1e103]: −121.80
                      - generic [ref=f1e104]: (−1.13%)
                - link "VIX 24.37 +0.60 (+2.52%)" [ref=f1e105] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/CAPITALCOM-VIX/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e107]:
                    - generic [ref=f1e110]:
                      - generic [ref=f1e111]: VIX
                      - generic "Market open"
                    - generic [ref=f1e112]: "24.37"
                    - generic [ref=f1e114]:
                      - generic [ref=f1e115]: "+0.60"
                      - generic [ref=f1e116]: (+2.52%)
                - link "Gold 3,711.060 +28.08 (+0.76%)" [ref=f1e117] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/TVC-GOLD/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e119]:
                    - generic [ref=f1e122]:
                      - generic [ref=f1e123]: Gold
                      - generic "Market open"
                    - generic [ref=f1e124]: 3,711.060
                    - generic [ref=f1e126]:
                      - generic [ref=f1e127]: "+28.08"
                      - generic [ref=f1e128]: (+0.76%)
                - link "Silver 43.5050 +0.40 (+0.93%)" [ref=f1e129] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/TVC-SILVER/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e131]:
                    - generic [ref=f1e134]:
                      - generic [ref=f1e135]: Silver
                      - generic "Market open"
                    - generic [ref=f1e136]: "43.5050"
                    - generic [ref=f1e138]:
                      - generic [ref=f1e139]: "+0.40"
                      - generic [ref=f1e140]: (+0.93%)
                - link "WTI Crude 78.44 −2.94 (−3.61%)" [ref=f1e141] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/TVC-USOIL/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e143]:
                    - generic [ref=f1e146]:
                      - generic [ref=f1e147]: WTI Crude
                      - generic "Market open"
                    - generic [ref=f1e148]: "78.44"
                    - generic [ref=f1e150]:
                      - generic [ref=f1e151]: −2.94
                      - generic [ref=f1e152]: (−3.61%)
                - link "Bitcoin 46,448 −424 (−0.91%)" [ref=f1e153] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/BITSTAMP-BTCUSD/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e155]:
                    - generic [ref=f1e158]:
                      - generic [ref=f1e159]: Bitcoin
                      - generic "Market open"
                    - generic [ref=f1e160]: 46,448
                    - generic [ref=f1e162]:
                      - generic [ref=f1e163]: −424
                      - generic [ref=f1e164]: (−0.91%)
                - link "Ethereum 1,436.0 −12.0 (−0.83%)" [ref=f1e165] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/BITSTAMP-ETHUSD/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e167]:
                    - generic [ref=f1e170]:
                      - generic [ref=f1e171]: Ethereum
                      - generic "Market open"
                    - generic [ref=f1e172]: 1,436.0
                    - generic [ref=f1e174]:
                      - generic [ref=f1e175]: −12.0
                      - generic [ref=f1e176]: (−0.83%)
                - link "Solana 56.78 −1.21 (−2.09%)" [ref=f1e177] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/BINANCE-SOLUSDT/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e179]:
                    - generic [ref=f1e182]:
                      - generic [ref=f1e183]: Solana
                      - generic "Market open"
                    - generic [ref=f1e184]: "56.78"
                    - generic [ref=f1e186]:
                      - generic [ref=f1e187]: −1.21
                      - generic [ref=f1e188]: (−2.09%)
                - link "XRP 0.77636 −0.00374 (−0.48%)" [ref=f1e189] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/BITSTAMP-XRPUSD/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e191]:
                    - generic [ref=f1e194]:
                      - generic [ref=f1e195]: XRP
                      - generic "Market open"
                    - generic [ref=f1e196]: "0.77636"
                    - generic [ref=f1e198]:
                      - generic [ref=f1e199]: −0.00374
                      - generic [ref=f1e200]: (−0.48%)
                - link "BNB 438.92 −1.79 (−0.41%)" [ref=f1e201] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/BINANCE-BNBUSDT/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e203]:
                    - generic [ref=f1e206]:
                      - generic [ref=f1e207]: BNB
                      - generic "Market open"
                    - generic [ref=f1e208]: "438.92"
                    - generic [ref=f1e210]:
                      - generic [ref=f1e211]: −1.79
                      - generic [ref=f1e212]: (−0.41%)
                - link "Dogecoin 0.04688 −0.00002 (−0.04%)" [ref=f1e213] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/COINBASE-DOGEUSD/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e215]:
                    - generic [ref=f1e218]:
                      - generic [ref=f1e219]: Dogecoin
                      - generic "Market open"
                    - generic [ref=f1e220]: "0.04688"
                    - generic [ref=f1e222]:
                      - generic [ref=f1e223]: −0.00002
                      - generic [ref=f1e224]: (−0.04%)
                - link "Cardano 0.1243 0.00 (0.00%)" [ref=f1e225] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/BINANCE-ADAUSDT/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e227]:
                    - generic [ref=f1e230]:
                      - generic [ref=f1e231]: Cardano
                      - generic "Market open"
                    - generic [ref=f1e232]: "0.1243"
                    - generic [ref=f1e234]:
                      - generic [ref=f1e235]: "0.00"
                      - generic [ref=f1e236]: (0.00%)
                - link "Toncoin 0.7437 +0.0014 (+0.19%)" [ref=f1e237] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/OKX-TONUSDT/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e239]:
                    - generic [ref=f1e242]:
                      - generic [ref=f1e243]: Toncoin
                      - generic "Market open"
                    - generic [ref=f1e244]: "0.7437"
                    - generic [ref=f1e246]:
                      - generic [ref=f1e247]: "+0.0014"
                      - generic [ref=f1e248]: (+0.19%)
                - link "Chainlink 7.016 −0.16 (−2.24%)" [ref=f1e249] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/BINANCE-LINKUSDT/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e251]:
                    - generic [ref=f1e254]:
                      - generic [ref=f1e255]: Chainlink
                      - generic "Market open"
                    - generic [ref=f1e256]: "7.016"
                    - generic [ref=f1e258]:
                      - generic [ref=f1e259]: −0.16
                      - generic [ref=f1e260]: (−2.24%)
                - link "Avalanche 5.560 −0.027 (−0.48%)" [ref=f1e261] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/BINANCE-AVAXUSDT/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e263]:
                    - generic [ref=f1e266]:
                      - generic [ref=f1e267]: Avalanche
                      - generic "Market open"
                    - generic [ref=f1e268]: "5.560"
                    - generic [ref=f1e270]:
                      - generic [ref=f1e271]: −0.027
                      - generic [ref=f1e272]: (−0.48%)
                - link "BTC Dominance 55.58 −0.11 (−0.20%)" [ref=f1e273] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/CRYPTOCAP-BTC.D/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e275]:
                    - generic [ref=f1e278]:
                      - generic [ref=f1e279]: BTC Dominance
                      - generic "Market open"
                    - generic [ref=f1e280]: "55.58"
                    - generic [ref=f1e282]:
                      - generic [ref=f1e283]: −0.11
                      - generic [ref=f1e284]: (−0.20%)
                - link "USD/SGD 1.29506 −0.00 (−0.12%)" [ref=f1e285] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FX_IDC-USDSGD/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e287]:
                    - generic [ref=f1e291]:
                      - generic [ref=f1e292]: USD/SGD
                      - generic "Market open"
                    - generic [ref=f1e293]: "1.29506"
                    - generic [ref=f1e295]:
                      - generic [ref=f1e296]: −0.00
                      - generic [ref=f1e297]: (−0.12%)
                - link "USD/JPY 161.093 −0.50 (−0.31%)" [ref=f1e298] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FX_IDC-USDJPY/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e300]:
                    - generic [ref=f1e304]:
                      - generic [ref=f1e305]: USD/JPY
                      - generic "Market open"
                    - generic [ref=f1e306]: "161.093"
                    - generic [ref=f1e308]:
                      - generic [ref=f1e309]: −0.50
                      - generic [ref=f1e310]: (−0.31%)
                - link "USD/CNY 6.6770 −0.0006 (−0.01%)" [ref=f1e311] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FX_IDC-USDCNY/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e313]:
                    - generic [ref=f1e317]:
                      - generic [ref=f1e318]: USD/CNY
                      - generic "Market open"
                    - generic [ref=f1e319]: "6.6770"
                    - generic [ref=f1e321]:
                      - generic [ref=f1e322]: −0.0006
                      - generic [ref=f1e323]: (−0.01%)
                - link "USD/IDR 18,400.0000 +101.0000 (+0.55%)" [ref=f1e324] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FX_IDC-USDIDR/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e326]:
                    - generic [ref=f1e330]:
                      - generic [ref=f1e331]: USD/IDR
                      - generic "Market open"
                    - generic [ref=f1e332]: 18,400.0000
                    - generic [ref=f1e334]:
                      - generic [ref=f1e335]: "+101.0000"
                      - generic [ref=f1e336]: (+0.55%)
                - link "USD/THB 33.890 +0.02 (+0.06%)" [ref=f1e337] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FX_IDC-USDTHB/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e339]:
                    - generic [ref=f1e343]:
                      - generic [ref=f1e344]: USD/THB
                      - generic "Market open"
                    - generic [ref=f1e345]: "33.890"
                    - generic [ref=f1e347]:
                      - generic [ref=f1e348]: "+0.02"
                      - generic [ref=f1e349]: (+0.06%)
                - link "USD/MYR 4.1655 +0.0220 (+0.53%)" [ref=f1e350] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FX_IDC-USDMYR/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e352]:
                    - generic [ref=f1e356]:
                      - generic [ref=f1e357]: USD/MYR
                      - generic "Market open"
                    - generic [ref=f1e358]: "4.1655"
                    - generic [ref=f1e360]:
                      - generic [ref=f1e361]: "+0.0220"
                      - generic [ref=f1e362]: (+0.53%)
                - link "USD/KRW 1,324.22 −4.57 (−0.34%)" [ref=f1e363] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FX_IDC-USDKRW/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e365]:
                    - generic [ref=f1e369]:
                      - generic [ref=f1e370]: USD/KRW
                      - generic "Market open"
                    - generic [ref=f1e371]: 1,324.22
                    - generic [ref=f1e373]:
                      - generic [ref=f1e374]: −4.57
                      - generic [ref=f1e375]: (−0.34%)
              - generic [ref=f1e376]:
                - link "USD/PHP 63.99 −0.09 (−0.14%)" [ref=f1e377] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FX_IDC-USDPHP/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e379]:
                    - generic [ref=f1e383]:
                      - generic [ref=f1e384]: USD/PHP
                      - generic "Market open"
                    - generic [ref=f1e385]: "63.99"
                    - generic [ref=f1e387]:
                      - generic [ref=f1e388]: −0.09
                      - generic [ref=f1e389]: (−0.14%)
                - link "S&P 500 6,996.6 −37.10 (−0.53%)" [ref=f1e390] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FOREXCOM-SPXUSD/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e392]:
                    - generic [ref=f1e395]:
                      - generic [ref=f1e396]: S&P 500
                      - generic "Market open"
                    - generic [ref=f1e397]: 6,996.6
                    - generic [ref=f1e399]:
                      - generic [ref=f1e400]: −37.10
                      - generic [ref=f1e401]: (−0.53%)
                - link "Nasdaq 100 25,689.5 −219.20 (−0.85%)" [ref=f1e402] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FOREXCOM-NSXUSD/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e404]:
                    - generic [ref=f1e407]:
                      - generic [ref=f1e408]: Nasdaq 100
                      - generic "Market open"
                    - generic [ref=f1e409]: 25,689.5
                    - generic [ref=f1e411]:
                      - generic [ref=f1e412]: −219.20
                      - generic [ref=f1e413]: (−0.85%)
                - link "Dow 30 48,875.9 −199.30 (−0.41%)" [ref=f1e414] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FOREXCOM-DJI/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e416]:
                    - generic [ref=f1e419]:
                      - generic [ref=f1e420]: Dow 30
                      - generic "Market open"
                    - generic [ref=f1e421]: 48,875.9
                    - generic [ref=f1e423]:
                      - generic [ref=f1e424]: −199.30
                      - generic [ref=f1e425]: (−0.41%)
                - link "Japan 225 57,316 −855.00 (−1.47%)" [ref=f1e426] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FOREXCOM-JPXJPY/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e428]:
                    - generic [ref=f1e431]:
                      - generic [ref=f1e432]: Japan 225
                      - generic "Market open"
                    - generic [ref=f1e433]: 57,316
                    - generic [ref=f1e435]:
                      - generic [ref=f1e436]: −855.00
                      - generic [ref=f1e437]: (−1.47%)
            - generic [ref=f1e438]:
              - link "Visit TradingView — financial charting platform and trading community":
                - /url: https://www.tradingview.com?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape-logo
      - generic [ref=e159]:
        - generic [ref=e160]:
          - link "Banana Media Network" [ref=e161] [cursor=pointer]:
            - /url: https://bananamedianetwork.com
            - generic [ref=e162]:
              - text: BANANA
              - generic [ref=e163]: MEDIA NETWORK
          - paragraph [ref=e164]: Southeast Asia’s leading independent tech news network in the Philippines. Peel Beyond the Surface. Question Everything.
          - generic [ref=e165]:
            - link "X" [ref=e166] [cursor=pointer]:
              - /url: https://x.com/BananaMediaNet
            - link "Facebook" [ref=e169] [cursor=pointer]:
              - /url: https://www.facebook.com/BananaMediaNetwork
            - link "Instagram" [ref=e172] [cursor=pointer]:
              - /url: https://www.instagram.com/bananamedianetwork
            - link "LinkedIn" [ref=e175] [cursor=pointer]:
              - /url: https://www.linkedin.com/company/banana-media-network
            - link "YouTube" [ref=e178] [cursor=pointer]:
              - /url: https://www.youtube.com/@bananamedianetwork
            - link "TikTok" [ref=e181] [cursor=pointer]:
              - /url: https://www.tiktok.com/@bananamedianetwork
        - navigation "Read" [ref=e184]:
          - heading "Read" [level=2] [ref=e185]
          - list [ref=e186]:
            - listitem [ref=e187]:
              - link "Latest" [ref=e188] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/
            - listitem [ref=e189]:
              - link "Archive" [ref=e190] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/archive/
            - listitem [ref=e191]:
              - link "Search" [ref=e192] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/search/
            - listitem [ref=e193]:
              - link "Op-Ed" [ref=e194] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/tag/opinion/
            - listitem [ref=e195]:
              - link "Podcast" [ref=e196] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/podcast/
            - listitem [ref=e197]:
              - link "Press releases" [ref=e198] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/press-releases/
            - listitem [ref=e199]:
              - link "RSS Feed" [ref=e200] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/rss/
        - navigation "Events" [ref=e202]:
          - heading "Events" [level=2] [ref=e203]
          - list [ref=e204]:
            - listitem [ref=e205]:
              - link "Upcoming events" [ref=e206] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/events/
            - listitem [ref=e207]:
              - link "Community events" [ref=e208] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/events/community/
            - listitem [ref=e209]:
              - link "Host an event" [ref=e210] [cursor=pointer]:
                - /url: /portal/events/new
        - navigation "Community" [ref=e211]:
          - heading "Community" [level=2] [ref=e212]
          - list [ref=e213]:
            - listitem [ref=e214]:
              - link "Builders" [ref=e215] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/builders/
            - listitem [ref=e216]:
              - link "Submit a build" [ref=e217] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/portal/builds/new
            - listitem [ref=e218]:
              - link "Jobs" [ref=e219] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/jobs/
            - listitem [ref=e220]:
              - link "Post a job" [ref=e221] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/portal/jobs/new
            - listitem [ref=e222]:
              - link "BMN Space" [ref=e223] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/space/
        - navigation "For Business" [ref=e224]:
          - heading "For Business" [level=2] [ref=e225]
          - list [ref=e226]:
            - listitem [ref=e227]:
              - link "Advertise" [ref=e228] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/advertise/
            - listitem [ref=e229]:
              - link "Solutions" [ref=e230] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/solutions/
            - listitem [ref=e231]:
              - link "Partners" [ref=e232] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/partners/
            - listitem [ref=e233]:
              - link "Contact" [ref=e234] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/contact-us/
        - navigation "Company" [ref=e235]:
          - heading "Company" [level=2] [ref=e236]
          - list [ref=e237]:
            - listitem [ref=e238]:
              - link "About" [ref=e239] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/about/
            - listitem [ref=e240]:
              - link "Help & FAQ" [ref=e241] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/faq/
            - listitem [ref=e242]:
              - link "Cookie settings" [ref=e243] [cursor=pointer]:
                - /url: "#cookie-settings"
        - navigation "Trust" [ref=e244]:
          - heading "Trust" [level=2] [ref=e245]
          - list [ref=e246]:
            - listitem [ref=e247]:
              - link "Editorial policy" [ref=e248] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/editorial-policy/
            - listitem [ref=e249]:
              - link "Corrections" [ref=e250] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/corrections/
            - listitem [ref=e251]:
              - link "Privacy" [ref=e252] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/privacy-policy/
            - listitem [ref=e253]:
              - link "Terms" [ref=e254] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/terms/
      - generic [ref=e255]:
        - generic [ref=e256]: © 2026 Banana Media Network. All rights reserved.
        - generic [ref=e257]:
          - text: Metro Manila, PH ·
          - link "info@bananamedianetwork.com" [ref=e258] [cursor=pointer]:
            - /url: mailto:info@bananamedianetwork.com
```

# Test source

```ts
  1   | import AxeBuilder from '@axe-core/playwright';
  2   | import { test, expect } from '../support/fixtures';
  3   | import { PUBLIC_PAGES } from '../support/site-map';
  4   | import { lowImpact } from '../support/low-impact';
  5   | 
  6   | test.describe('Accessibility scan', () => {
  7   |   for (const { path } of PUBLIC_PAGES) {
  8   |     test(`${path} has no serious accessibility problems`, async ({ site, page }, testInfo) => {
  9   |       await page.emulateMedia({ reducedMotion: 'reduce' });
  10  |       await site.visit(path);
  11  | 
  12  |       const { violations } = await new AxeBuilder({ page }).exclude('iframe[title*="TradingView"]').withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
  13  |       const spaceLogo = (v: (typeof violations)[number]) =>
  14  |         path.startsWith('/space') && v.id === 'label-content-name-mismatch' && v.nodes.every((n) => n.target.join(' ') === '.brand');
  15  |       if (violations.some(spaceLogo)) {
  16  |         lowImpact(testInfo, 'the Space logo text has no space between BANANA and MEDIA in the code, so it differs from its label "Banana Media Network home"; on screen it reads correctly');
  17  |       }
  18  |       const serious = violations
  19  |         .filter((v) => v.impact === 'serious' || v.impact === 'critical')
  20  |         .filter((v) => !spaceLogo(v))
  21  |         .map((v) => `${v.id} (${v.nodes.length}): ${v.help} e.g. ${v.nodes[0].target.join(' ')}`);
  22  | 
> 23  |       expect(serious).toEqual([]);
      |                       ^ Error: expect(received).toEqual(expected) // deep equality
  24  |     });
  25  |   }
  26  | });
  27  | 
  28  | test.describe('Keyboard', () => {
  29  |   test.beforeEach(async ({ isMobile }) => {
  30  |     test.skip(isMobile, 'keyboard navigation is a desktop check');
  31  |   });
  32  | 
  33  |   const focused = (page: import('@playwright/test').Page) =>
  34  |     page.evaluate(() => {
  35  |       const el = document.activeElement as HTMLElement;
  36  |       const style = getComputedStyle(el);
  37  |       return {
  38  |         tag: el.tagName,
  39  |         text: el.textContent?.trim().replace(/\s+/g, ' ').slice(0, 40) ?? '',
  40  |         href: el.getAttribute('href'),
  41  |         visible: style.outlineStyle !== 'none' && style.outlineWidth !== '0px' || style.boxShadow !== 'none',
  42  |       };
  43  |     });
  44  | 
  45  |   test('skip link comes first and jumps to the content', async ({ site, page }) => {
  46  |     await site.visit('/');
  47  | 
  48  |     await page.keyboard.press('Tab');
  49  |     expect(await focused(page)).toMatchObject({ text: 'Skip to content', href: '#main' });
  50  | 
  51  |     await page.keyboard.press('Enter');
  52  |     await expect(page).toHaveURL(/#main$/);
  53  |     await expect(page.locator('#main')).toBeInViewport();
  54  |   });
  55  | 
  56  |   test('header dropdown opens with Enter and closes with Escape', async ({ site, page }) => {
  57  |     await site.visit('/');
  58  |     const topics = site.mainNav.locator('summary', { hasText: 'Topics' });
  59  |     const menu = site.mainNav.locator('details').filter({ has: page.locator('summary', { hasText: 'Topics' }) });
  60  | 
  61  |     await topics.focus();
  62  |     await page.keyboard.press('Enter');
  63  |     await expect(menu).toHaveAttribute('open', '');
  64  | 
  65  |     await page.keyboard.press('Tab');
  66  |     expect((await focused(page)).tag).toBe('A');
  67  |     await expect(menu.getByRole('link').first()).toBeFocused();
  68  | 
  69  |     await page.keyboard.press('Escape');
  70  |     await expect(menu).not.toHaveAttribute('open', '');
  71  |     await expect(topics).toBeFocused();
  72  |   });
  73  | 
  74  |   test('keyboard focus is always visible', async ({ site, page }) => {
  75  |     await site.visit('/');
  76  |     const hidden: string[] = [];
  77  | 
  78  |     for (let i = 0; i < 20; i++) {
  79  |       await page.keyboard.press('Tab');
  80  |       const el = await focused(page);
  81  |       if (!el.visible) hidden.push(`${el.tag} "${el.text}"`);
  82  |     }
  83  | 
  84  |     expect(hidden).toEqual([]);
  85  |   });
  86  | });
  87  | 
  88  | test.describe('Reduced motion', () => {
  89  |   for (const path of ['/', '/markets/', '/events/']) {
  90  |     test(`${path} stops looping animations when motion is reduced`, async ({ site, page }) => {
  91  |       await page.emulateMedia({ reducedMotion: 'reduce' });
  92  |       await site.visit(path);
  93  | 
  94  |       const looping = await page.evaluate(() =>
  95  |         document
  96  |           .getAnimations()
  97  |           .filter((a) => a.playState === 'running' && a.effect?.getTiming().iterations === Infinity)
  98  |           .map((a) => {
  99  |             const target = (a.effect as KeyframeEffect).target as HTMLElement | null;
  100 |             return `${target?.tagName.toLowerCase()}.${[...(target?.classList ?? [])].join('.')}`;
  101 |           }),
  102 |       );
  103 | 
  104 |       expect(looping).toEqual([]);
  105 |     });
  106 |   }
  107 | });
  108 | 
```