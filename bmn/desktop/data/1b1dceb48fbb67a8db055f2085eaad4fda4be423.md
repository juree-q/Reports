# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: accessibility.spec.ts >> Accessibility scan >> /editorial-policy/ has no serious accessibility problems
- Location: tests/accessibility.spec.ts:7:5

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "color-contrast (1): Elements must meet minimum color contrast ratio thresholds e.g. .bmn-p-meta",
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
          - /url: /portal/login?next=%2Feditorial-policy%2F
  - main [ref=e44]:
    - article [ref=e45]:
      - figure [ref=e47]:
        - img "Close-up of a vintage typewriter with newspaper pages in grayscale" [ref=e48]
      - generic [ref=e49]:
        - heading "Editorial Policy" [level=1] [ref=e50]
        - complementary [ref=e51]:
          - generic [ref=e52]: "Share:"
          - link "Share on X" [ref=e53] [cursor=pointer]:
            - /url: https://x.com/intent/post?text=Editorial+Policy&url=https%3A%2F%2Fbananamedianetwork.com%2Feditorial-policy%2F
          - link "Share on Facebook" [ref=e56] [cursor=pointer]:
            - /url: https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fbananamedianetwork.com%2Feditorial-policy%2F
          - link "Share on LinkedIn" [ref=e59] [cursor=pointer]:
            - /url: https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fbananamedianetwork.com%2Feditorial-policy%2F
          - link "Share on Reddit" [ref=e62] [cursor=pointer]:
            - /url: https://www.reddit.com/submit?url=https%3A%2F%2Fbananamedianetwork.com%2Feditorial-policy%2F&title=Editorial+Policy
          - link "Share on Telegram" [ref=e65] [cursor=pointer]:
            - /url: https://t.me/share/url?url=https%3A%2F%2Fbananamedianetwork.com%2Feditorial-policy%2F&text=Editorial+Policy
          - link "Share on WhatsApp" [ref=e68] [cursor=pointer]:
            - /url: https://wa.me/?text=Editorial+Policy%20https%3A%2F%2Fbananamedianetwork.com%2Feditorial-policy%2F
          - link "Share by email" [ref=e71] [cursor=pointer]:
            - /url: mailto:?subject=Editorial+Policy&body=https%3A%2F%2Fbananamedianetwork.com%2Feditorial-policy%2F
          - button "Copy link" [ref=e74] [cursor=pointer]
      - generic [ref=e78]:
        - paragraph [ref=e79]: Last updated 10 August 2026
        - paragraph [ref=e80]:
          - emphasis [ref=e81]: Peel Beyond the Surface. Question Everything.
          - text: That is easy to put on a homepage and harder to hold to, so here is what we actually do, in terms specific enough that you can hold us to them.
        - heading "Who we are" [level=2] [ref=e82]
        - paragraph [ref=e83]: We are an independent publication covering technology, artificial intelligence, blockchain, startups and business, published from Metro Manila, Philippines. We are not owned by, funded by, or operated on behalf of any company we write about. Where a relationship exists — an investor, a partner, a sponsor — we disclose it in the article itself, not in a footnote nobody reads.
        - heading "How we report" [level=2] [ref=e84]
        - paragraph [ref=e85]:
          - strong [ref=e86]: We attribute.
          - text: Every article carries the name of the person who wrote it. Anonymous bylines are used only for staff summaries of public announcements, and are labelled as such.
        - paragraph [ref=e87]:
          - strong [ref=e88]: We name sources where we can.
          - text: Anonymity is granted when someone would face real consequences for speaking, not for convenience. When we grant it, we say why in the article.
        - paragraph [ref=e89]:
          - strong [ref=e90]: We verify before we publish.
          - text: Claims of fact are checked against primary sources — filings, documents, and people with direct knowledge — not against other outlets' coverage. Where we cannot confirm something, we say so rather than implying it.
        - paragraph [ref=e91]:
          - strong [ref=e92]: We seek comment.
          - text: Anyone facing criticism in an article gets a fair chance to respond before publication, and their response is included. If they decline, we say that too.
        - paragraph [ref=e93]:
          - strong [ref=e94]: We link out.
          - text: When we cite a report, a filing, or another outlet's scoop, we link to it and credit it by name.
        - heading "AI and how we use it" [level=2] [ref=e95]
        - paragraph [ref=e96]: "We use AI tools for research assistance, transcription, and drafting suggestions. We do not publish AI-generated articles under a human byline. A person is responsible for every article we publish: they verified the facts in it, and they answer for them."
        - heading "Advertising and sponsored content" [level=2] [ref=e97]
        - paragraph [ref=e99]: Sponsored content is labelled Sponsored in the article itself, not only in the metadata. Advertisers do not see articles before publication, do not choose what we cover, and cannot have coverage removed. Buying an advertisement buys an advertisement.
        - paragraph [ref=e100]:
          - text: Where an article contains affiliate links we say so at the top. Affiliate arrangements never determine whether a product gets a favourable review. Our
          - link "advertising page" [ref=e101] [cursor=pointer]:
            - /url: https://bananamedianetwork.com/advertise/
          - text: sets out the commercial side.
        - heading "Gifts, travel and events" [level=2] [ref=e102]
        - paragraph [ref=e103]: We do not accept payment for coverage. Where a company covers travel or accommodation for us to attend an event, we disclose it in any article that results. Review units are returned or disclosed. Our staff do not hold positions in companies they cover, and disclose any they hold in adjacent ones.
        - heading "Corrections" [level=2] [ref=e104]
        - paragraph [ref=e105]:
          - text: We get things wrong, and when we do we fix them visibly rather than quietly. Our
          - link "Corrections Policy" [ref=e106] [cursor=pointer]:
            - /url: https://bananamedianetwork.com/corrections/
          - text: sets out how, and how to tell us.
        - heading "Reader contributions" [level=2] [ref=e107]
        - paragraph [ref=e108]:
          - text: We accept press releases, story tips and event submissions through
          - link "our contact form" [ref=e109] [cursor=pointer]:
            - /url: https://bananamedianetwork.com/contact-us/
          - text: and
          - link "event submission form" [ref=e110] [cursor=pointer]:
            - /url: https://bananamedianetwork.com/events/create-event/
          - text: . Receiving something does not commit us to publishing it. Every event submission is reviewed by a person before it appears.
        - generic [ref=e111]:
          - heading "Talk to us" [level=2] [ref=e112]
          - paragraph [ref=e113]:
            - text: Questions about anything on this page, or about a specific article, go to
            - link "info@bananamedianetwork.com" [ref=e114] [cursor=pointer]:
              - /url: mailto:info@bananamedianetwork.com
            - text: . We read all of it.
  - contentinfo [ref=e115]:
    - generic [ref=e116]:
      - region "Market prices" [ref=e117]:
        - iframe [ref=e120]:
          - generic [ref=f1e3]:
            - generic [ref=f1e6]:
              - generic [ref=f1e7]:
                - link "USD/PHP 64.16 +0.08 (+0.13%)" [ref=f1e8] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FX_IDC-USDPHP/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e10]:
                    - generic [ref=f1e14]:
                      - generic [ref=f1e15]: USD/PHP
                      - generic "Market open"
                    - generic [ref=f1e16]: "64.16"
                    - generic [ref=f1e18]:
                      - generic [ref=f1e19]: "+0.08"
                      - generic [ref=f1e20]: (+0.13%)
                - link "S&P 500 7,024.6 −9.10 (−0.13%)" [ref=f1e21] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FOREXCOM-SPXUSD/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e23]:
                    - generic [ref=f1e26]:
                      - generic [ref=f1e27]: S&P 500
                      - generic "Market open"
                    - generic [ref=f1e28]: 7,024.6
                    - generic [ref=f1e30]:
                      - generic [ref=f1e31]: −9.10
                      - generic [ref=f1e32]: (−0.13%)
                - link "Nasdaq 100 25,803.2 −105.50 (−0.41%)" [ref=f1e33] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FOREXCOM-NSXUSD/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e35]:
                    - generic [ref=f1e38]:
                      - generic [ref=f1e39]: Nasdaq 100
                      - generic "Market open"
                    - generic [ref=f1e40]: 25,803.2
                    - generic [ref=f1e42]:
                      - generic [ref=f1e43]: −105.50
                      - generic [ref=f1e44]: (−0.41%)
                - link "Dow 30 49,031.3 −43.80 (−0.09%)" [ref=f1e45] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FOREXCOM-DJI/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e47]:
                    - generic [ref=f1e50]:
                      - generic [ref=f1e51]: Dow 30
                      - generic "Market open"
                    - generic [ref=f1e52]: 49,031.3
                    - generic [ref=f1e54]:
                      - generic [ref=f1e55]: −43.80
                      - generic [ref=f1e56]: (−0.09%)
                - link "Japan 225 57,948 −223.00 (−0.38%)" [ref=f1e57] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FOREXCOM-JPXJPY/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e59]:
                    - generic [ref=f1e62]:
                      - generic [ref=f1e63]: Japan 225
                      - generic "Market open"
                    - generic [ref=f1e64]: 57,948
                    - generic [ref=f1e66]:
                      - generic [ref=f1e67]: −223.00
                      - generic [ref=f1e68]: (−0.38%)
                - link "Hong Kong 50 22,014 −43.00 (−0.19%)" [ref=f1e69] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FOREXCOM-HKXHKD/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e71]:
                    - generic [ref=f1e74]:
                      - generic [ref=f1e75]: Hong Kong 50
                      - generic "Market open"
                    - generic [ref=f1e76]: 22,014
                    - generic [ref=f1e78]:
                      - generic [ref=f1e79]: −43.00
                      - generic [ref=f1e80]: (−0.19%)
                - link "Australia 200 8,911.0 −30.00 (−0.34%)" [ref=f1e81] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FOREXCOM-AUXAUD/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e83]:
                    - generic [ref=f1e86]:
                      - generic [ref=f1e87]: Australia 200
                      - generic "Market open"
                    - generic [ref=f1e88]: 8,911.0
                    - generic [ref=f1e90]:
                      - generic [ref=f1e91]: −30.00
                      - generic [ref=f1e92]: (−0.34%)
                - link "UK 100 10,782.5 −26.5 (−0.25%)" [ref=f1e93] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FOREXCOM-UKXGBP/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e95]:
                    - generic [ref=f1e98]:
                      - generic [ref=f1e99]: UK 100
                      - generic "Market open"
                    - generic [ref=f1e100]: 10,782.5
                    - generic [ref=f1e102]:
                      - generic [ref=f1e103]: −26.5
                      - generic [ref=f1e104]: (−0.25%)
                - link "VIX 23.67 −0.10 (−0.42%)" [ref=f1e105] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/CAPITALCOM-VIX/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e107]:
                    - generic [ref=f1e110]:
                      - generic [ref=f1e111]: VIX
                      - generic "Market open"
                    - generic [ref=f1e112]: "23.67"
                    - generic [ref=f1e114]:
                      - generic [ref=f1e115]: −0.10
                      - generic [ref=f1e116]: (−0.42%)
                - link "Gold 3,659.330 −23.65 (−0.64%)" [ref=f1e117] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/TVC-GOLD/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e119]:
                    - generic [ref=f1e122]:
                      - generic [ref=f1e123]: Gold
                      - generic "Market open"
                    - generic [ref=f1e124]: 3,659.330
                    - generic [ref=f1e126]:
                      - generic [ref=f1e127]: −23.65
                      - generic [ref=f1e128]: (−0.64%)
                - link "Silver 42.7792 −0.33 (−0.76%)" [ref=f1e129] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/TVC-SILVER/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e131]:
                    - generic [ref=f1e134]:
                      - generic [ref=f1e135]: Silver
                      - generic "Market open"
                    - generic [ref=f1e136]: "42.7792"
                    - generic [ref=f1e138]:
                      - generic [ref=f1e139]: −0.33
                      - generic [ref=f1e140]: (−0.76%)
                - link "WTI Crude 80.75 −0.63 (−0.77%)" [ref=f1e141] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/TVC-USOIL/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e143]:
                    - generic [ref=f1e146]:
                      - generic [ref=f1e147]: WTI Crude
                      - generic "Market open"
                    - generic [ref=f1e148]: "80.75"
                    - generic [ref=f1e150]:
                      - generic [ref=f1e151]: −0.63
                      - generic [ref=f1e152]: (−0.77%)
                - link "Bitcoin 47,148 +275.00 (+0.59%)" [ref=f1e153] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/BITSTAMP-BTCUSD/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e155]:
                    - generic [ref=f1e158]:
                      - generic [ref=f1e159]: Bitcoin
                      - generic "Market open"
                    - generic [ref=f1e160]: 47,148
                    - generic [ref=f1e162]:
                      - generic [ref=f1e163]: "+275.00"
                      - generic [ref=f1e164]: (+0.59%)
                - link "Ethereum 1,455.9 +7.80 (+0.54%)" [ref=f1e165] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/BITSTAMP-ETHUSD/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e167]:
                    - generic [ref=f1e170]:
                      - generic [ref=f1e171]: Ethereum
                      - generic "Market open"
                    - generic [ref=f1e172]: 1,455.9
                    - generic [ref=f1e174]:
                      - generic [ref=f1e175]: "+7.80"
                      - generic [ref=f1e176]: (+0.54%)
                - link "Solana 58.47 +0.48 (+0.83%)" [ref=f1e177] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/BINANCE-SOLUSDT/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e179]:
                    - generic [ref=f1e182]:
                      - generic [ref=f1e183]: Solana
                      - generic "Market open"
                    - generic [ref=f1e184]: "58.47"
                    - generic [ref=f1e186]:
                      - generic [ref=f1e187]: "+0.48"
                      - generic [ref=f1e188]: (+0.83%)
                - link "XRP 0.78191 +0.00 (+0.23%)" [ref=f1e189] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/BITSTAMP-XRPUSD/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e191]:
                    - generic [ref=f1e194]:
                      - generic [ref=f1e195]: XRP
                      - generic "Market open"
                    - generic [ref=f1e196]: "0.78191"
                    - generic [ref=f1e198]:
                      - generic [ref=f1e199]: "+0.00"
                      - generic [ref=f1e200]: (+0.23%)
                - link "BNB 443.79 +3.08 (+0.70%)" [ref=f1e201] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/BINANCE-BNBUSDT/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e203]:
                    - generic [ref=f1e206]:
                      - generic [ref=f1e207]: BNB
                      - generic "Market open"
                    - generic [ref=f1e208]: "443.79"
                    - generic [ref=f1e210]:
                      - generic [ref=f1e211]: "+3.08"
                      - generic [ref=f1e212]: (+0.70%)
                - link "Dogecoin 0.04729 +0.00039 (+0.83%)" [ref=f1e213] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/COINBASE-DOGEUSD/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e215]:
                    - generic [ref=f1e218]:
                      - generic [ref=f1e219]: Dogecoin
                      - generic "Market open"
                    - generic [ref=f1e220]: "0.04729"
                    - generic [ref=f1e222]:
                      - generic [ref=f1e223]: "+0.00039"
                      - generic [ref=f1e224]: (+0.83%)
                - link "Cardano 0.1249 +0.0006 (+0.48%)" [ref=f1e225] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/BINANCE-ADAUSDT/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e227]:
                    - generic [ref=f1e230]:
                      - generic [ref=f1e231]: Cardano
                      - generic "Market open"
                    - generic [ref=f1e232]: "0.1249"
                    - generic [ref=f1e234]:
                      - generic [ref=f1e235]: "+0.0006"
                      - generic [ref=f1e236]: (+0.48%)
                - link "Toncoin 0.7415 −0.0008 (−0.11%)" [ref=f1e237] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/OKX-TONUSDT/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e239]:
                    - generic [ref=f1e242]:
                      - generic [ref=f1e243]: Toncoin
                      - generic "Market open"
                    - generic [ref=f1e244]: "0.7415"
                    - generic [ref=f1e246]:
                      - generic [ref=f1e247]: −0.0008
                      - generic [ref=f1e248]: (−0.11%)
                - link "Chainlink 7.246 +0.069 (+0.96%)" [ref=f1e249] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/BINANCE-LINKUSDT/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e251]:
                    - generic [ref=f1e254]:
                      - generic [ref=f1e255]: Chainlink
                      - generic "Market open"
                    - generic [ref=f1e256]: "7.246"
                    - generic [ref=f1e258]:
                      - generic [ref=f1e259]: "+0.069"
                      - generic [ref=f1e260]: (+0.96%)
                - link "Avalanche 5.640 +0.05 (+0.95%)" [ref=f1e261] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/BINANCE-AVAXUSDT/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e263]:
                    - generic [ref=f1e266]:
                      - generic [ref=f1e267]: Avalanche
                      - generic "Market open"
                    - generic [ref=f1e268]: "5.640"
                    - generic [ref=f1e270]:
                      - generic [ref=f1e271]: "+0.05"
                      - generic [ref=f1e272]: (+0.95%)
                - link "BTC Dominance 55.75 +0.05 (+0.09%)" [ref=f1e273] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/CRYPTOCAP-BTC.D/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e275]:
                    - generic [ref=f1e278]:
                      - generic [ref=f1e279]: BTC Dominance
                      - generic "Market open"
                    - generic [ref=f1e280]: "55.75"
                    - generic [ref=f1e282]:
                      - generic [ref=f1e283]: "+0.05"
                      - generic [ref=f1e284]: (+0.09%)
                - link "USD/SGD 1.29770 +0.00 (+0.08%)" [ref=f1e285] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FX_IDC-USDSGD/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e287]:
                    - generic [ref=f1e291]:
                      - generic [ref=f1e292]: USD/SGD
                      - generic "Market open"
                    - generic [ref=f1e293]: "1.29770"
                    - generic [ref=f1e295]:
                      - generic [ref=f1e296]: "+0.00"
                      - generic [ref=f1e297]: (+0.08%)
                - link "USD/JPY 161.562 −0.03 (−0.02%)" [ref=f1e298] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FX_IDC-USDJPY/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e300]:
                    - generic [ref=f1e304]:
                      - generic [ref=f1e305]: USD/JPY
                      - generic "Market open"
                    - generic [ref=f1e306]: "161.562"
                    - generic [ref=f1e308]:
                      - generic [ref=f1e309]: −0.03
                      - generic [ref=f1e310]: (−0.02%)
                - link "USD/CNY 6.6776 0.0000 (0.00%)" [ref=f1e311] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FX_IDC-USDCNY/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e313]:
                    - generic [ref=f1e317]:
                      - generic [ref=f1e318]: USD/CNY
                      - generic "Market open"
                    - generic [ref=f1e319]: "6.6776"
                    - generic [ref=f1e321]:
                      - generic [ref=f1e322]: "0.0000"
                      - generic [ref=f1e323]: (0.00%)
                - link "USD/IDR 18,299.0000 0.0000 (0.00%)" [ref=f1e324] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FX_IDC-USDIDR/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e326]:
                    - generic [ref=f1e330]:
                      - generic [ref=f1e331]: USD/IDR
                      - generic "Market open"
                    - generic [ref=f1e332]: 18,299.0000
                    - generic [ref=f1e334]:
                      - generic [ref=f1e335]: "0.0000"
                      - generic [ref=f1e336]: (0.00%)
                - link "USD/THB 34.034 +0.17 (+0.49%)" [ref=f1e337] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FX_IDC-USDTHB/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e339]:
                    - generic [ref=f1e343]:
                      - generic [ref=f1e344]: USD/THB
                      - generic "Market open"
                    - generic [ref=f1e345]: "34.034"
                    - generic [ref=f1e347]:
                      - generic [ref=f1e348]: "+0.17"
                      - generic [ref=f1e349]: (+0.49%)
                - link "USD/MYR 4.1640 +0.0205 (+0.49%)" [ref=f1e350] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FX_IDC-USDMYR/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e352]:
                    - generic [ref=f1e356]:
                      - generic [ref=f1e357]: USD/MYR
                      - generic "Market open"
                    - generic [ref=f1e358]: "4.1640"
                    - generic [ref=f1e360]:
                      - generic [ref=f1e361]: "+0.0205"
                      - generic [ref=f1e362]: (+0.49%)
                - link "USD/KRW 1,332.98 +4.19 (+0.32%)" [ref=f1e363] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FX_IDC-USDKRW/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e365]:
                    - generic [ref=f1e369]:
                      - generic [ref=f1e370]: USD/KRW
                      - generic "Market open"
                    - generic [ref=f1e371]: 1,332.98
                    - generic [ref=f1e373]:
                      - generic [ref=f1e374]: "+4.19"
                      - generic [ref=f1e375]: (+0.32%)
              - generic [ref=f1e376]:
                - link "USD/PHP 64.16 +0.08 (+0.13%)" [ref=f1e377] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FX_IDC-USDPHP/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e379]:
                    - generic [ref=f1e383]:
                      - generic [ref=f1e384]: USD/PHP
                      - generic "Market open"
                    - generic [ref=f1e385]: "64.16"
                    - generic [ref=f1e387]:
                      - generic [ref=f1e388]: "+0.08"
                      - generic [ref=f1e389]: (+0.13%)
                - link "S&P 500 7,024.6 −9.10 (−0.13%)" [ref=f1e390] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FOREXCOM-SPXUSD/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e392]:
                    - generic [ref=f1e395]:
                      - generic [ref=f1e396]: S&P 500
                      - generic "Market open"
                    - generic [ref=f1e397]: 7,024.6
                    - generic [ref=f1e399]:
                      - generic [ref=f1e400]: −9.10
                      - generic [ref=f1e401]: (−0.13%)
                - link "Nasdaq 100 25,803.2 −105.50 (−0.41%)" [ref=f1e402] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FOREXCOM-NSXUSD/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e404]:
                    - generic [ref=f1e407]:
                      - generic [ref=f1e408]: Nasdaq 100
                      - generic "Market open"
                    - generic [ref=f1e409]: 25,803.2
                    - generic [ref=f1e411]:
                      - generic [ref=f1e412]: −105.50
                      - generic [ref=f1e413]: (−0.41%)
                - link "Dow 30 49,031.3 −43.80 (−0.09%)" [ref=f1e414] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FOREXCOM-DJI/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e416]:
                    - generic [ref=f1e419]:
                      - generic [ref=f1e420]: Dow 30
                      - generic "Market open"
                    - generic [ref=f1e421]: 49,031.3
                    - generic [ref=f1e423]:
                      - generic [ref=f1e424]: −43.80
                      - generic [ref=f1e425]: (−0.09%)
                - link "Japan 225 57,948 −223.00 (−0.38%)" [ref=f1e426] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FOREXCOM-JPXJPY/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e428]:
                    - generic [ref=f1e431]:
                      - generic [ref=f1e432]: Japan 225
                      - generic "Market open"
                    - generic [ref=f1e433]: 57,948
                    - generic [ref=f1e435]:
                      - generic [ref=f1e436]: −223.00
                      - generic [ref=f1e437]: (−0.38%)
            - generic [ref=f1e438]:
              - link "Visit TradingView — financial charting platform and trading community":
                - /url: https://www.tradingview.com?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape-logo
      - generic [ref=e121]:
        - generic [ref=e122]:
          - link "Banana Media Network" [ref=e123] [cursor=pointer]:
            - /url: https://bananamedianetwork.com
            - generic [ref=e124]:
              - text: BANANA
              - generic [ref=e125]: MEDIA NETWORK
          - paragraph [ref=e126]: Southeast Asia’s leading independent tech news network in the Philippines. Peel Beyond the Surface. Question Everything.
          - generic [ref=e127]:
            - link "X" [ref=e128] [cursor=pointer]:
              - /url: https://x.com/BananaMediaNet
            - link "Facebook" [ref=e131] [cursor=pointer]:
              - /url: https://www.facebook.com/BananaMediaNetwork
            - link "Instagram" [ref=e134] [cursor=pointer]:
              - /url: https://www.instagram.com/bananamedianetwork
            - link "LinkedIn" [ref=e137] [cursor=pointer]:
              - /url: https://www.linkedin.com/company/banana-media-network
            - link "YouTube" [ref=e140] [cursor=pointer]:
              - /url: https://www.youtube.com/@bananamedianetwork
            - link "TikTok" [ref=e143] [cursor=pointer]:
              - /url: https://www.tiktok.com/@bananamedianetwork
        - navigation "Read" [ref=e146]:
          - heading "Read" [level=2] [ref=e147]
          - list [ref=e148]:
            - listitem [ref=e149]:
              - link "Latest" [ref=e150] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/
            - listitem [ref=e151]:
              - link "Archive" [ref=e152] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/archive/
            - listitem [ref=e153]:
              - link "Search" [ref=e154] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/search/
            - listitem [ref=e155]:
              - link "Op-Ed" [ref=e156] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/tag/opinion/
            - listitem [ref=e157]:
              - link "Podcast" [ref=e158] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/podcast/
            - listitem [ref=e159]:
              - link "Press releases" [ref=e160] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/press-releases/
            - listitem [ref=e161]:
              - link "RSS Feed" [ref=e162] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/rss/
        - navigation "Events" [ref=e164]:
          - heading "Events" [level=2] [ref=e165]
          - list [ref=e166]:
            - listitem [ref=e167]:
              - link "Upcoming events" [ref=e168] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/events/
            - listitem [ref=e169]:
              - link "Community events" [ref=e170] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/events/community/
            - listitem [ref=e171]:
              - link "Host an event" [ref=e172] [cursor=pointer]:
                - /url: /portal/events/new
        - navigation "Community" [ref=e173]:
          - heading "Community" [level=2] [ref=e174]
          - list [ref=e175]:
            - listitem [ref=e176]:
              - link "Builders" [ref=e177] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/builders/
            - listitem [ref=e178]:
              - link "Submit a build" [ref=e179] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/portal/builds/new
            - listitem [ref=e180]:
              - link "Jobs" [ref=e181] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/jobs/
            - listitem [ref=e182]:
              - link "Post a job" [ref=e183] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/portal/jobs/new
            - listitem [ref=e184]:
              - link "BMN Space" [ref=e185] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/space/
        - navigation "For Business" [ref=e186]:
          - heading "For Business" [level=2] [ref=e187]
          - list [ref=e188]:
            - listitem [ref=e189]:
              - link "Advertise" [ref=e190] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/advertise/
            - listitem [ref=e191]:
              - link "Solutions" [ref=e192] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/solutions/
            - listitem [ref=e193]:
              - link "Partners" [ref=e194] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/partners/
            - listitem [ref=e195]:
              - link "Contact" [ref=e196] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/contact-us/
        - navigation "Company" [ref=e197]:
          - heading "Company" [level=2] [ref=e198]
          - list [ref=e199]:
            - listitem [ref=e200]:
              - link "About" [ref=e201] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/about/
            - listitem [ref=e202]:
              - link "Help & FAQ" [ref=e203] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/faq/
            - listitem [ref=e204]:
              - link "Cookie settings" [ref=e205] [cursor=pointer]:
                - /url: "#cookie-settings"
        - navigation "Trust" [ref=e206]:
          - heading "Trust" [level=2] [ref=e207]
          - list [ref=e208]:
            - listitem [ref=e209]:
              - link "Editorial policy" [ref=e210] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/editorial-policy/
            - listitem [ref=e211]:
              - link "Corrections" [ref=e212] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/corrections/
            - listitem [ref=e213]:
              - link "Privacy" [ref=e214] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/privacy-policy/
            - listitem [ref=e215]:
              - link "Terms" [ref=e216] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/terms/
      - generic [ref=e217]:
        - generic [ref=e218]: © 2026 Banana Media Network. All rights reserved.
        - generic [ref=e219]:
          - text: Metro Manila, PH ·
          - link "info@bananamedianetwork.com" [ref=e220] [cursor=pointer]:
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