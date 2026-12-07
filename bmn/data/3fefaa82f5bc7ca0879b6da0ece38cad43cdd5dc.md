# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: community-boards.spec.ts >> Builders >> category buttons show as many builds as their count
- Location: tests/community-boards.spec.ts:20:3

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "Finance 1: shows 0",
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
        - button "All" [ref=e84] [cursor=pointer]
        - button "Finance 1" [ref=e85] [cursor=pointer]:
          - text: Finance
          - generic [ref=e86]: "1"
        - button "Health 0" [ref=e87] [cursor=pointer]:
          - text: Health
          - generic [ref=e88]: "0"
        - button "AI Agent 0" [ref=e89] [cursor=pointer]:
          - text: AI Agent
          - generic [ref=e90]: "0"
        - button "Others 0" [active] [ref=e91] [cursor=pointer]:
          - text: Others
          - generic [ref=e92]: "0"
      - paragraph [ref=e93]: No builds in this category yet.
  - contentinfo [ref=e94]:
    - generic [ref=e95]:
      - region "Market prices" [ref=e96]:
        - iframe [ref=e99]:
          - generic [ref=f1e3]:
            - generic [ref=f1e6]:
              - generic [ref=f1e7]:
                - link "USD/PHP 64.16 +0.22 (+0.34%)" [ref=f1e8] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FX_IDC-USDPHP/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e10]:
                    - generic [ref=f1e14]:
                      - generic [ref=f1e15]: USD/PHP
                      - generic "Market open"
                    - generic [ref=f1e16]: "64.16"
                    - generic [ref=f1e18]:
                      - generic [ref=f1e19]: "+0.22"
                      - generic [ref=f1e20]: (+0.34%)
                - link "S&P 500 7,287.7 −2.80 (−0.04%)" [ref=f1e21] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FOREXCOM-SPXUSD/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e23]:
                    - generic [ref=f1e26]:
                      - generic [ref=f1e27]: S&P 500
                      - generic "Market open"
                    - generic [ref=f1e28]: 7,287.7
                    - generic [ref=f1e30]:
                      - generic [ref=f1e31]: −2.80
                      - generic [ref=f1e32]: (−0.04%)
                - link "Nasdaq 100 26,799.2 −89.50 (−0.33%)" [ref=f1e33] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FOREXCOM-NSXUSD/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e35]:
                    - generic [ref=f1e38]:
                      - generic [ref=f1e39]: Nasdaq 100
                      - generic "Market open"
                    - generic [ref=f1e40]: 26,799.2
                    - generic [ref=f1e42]:
                      - generic [ref=f1e43]: −89.50
                      - generic [ref=f1e44]: (−0.33%)
                - link "Dow 30 50,711.0 −31.80 (−0.06%)" [ref=f1e45] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FOREXCOM-DJI/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e47]:
                    - generic [ref=f1e50]:
                      - generic [ref=f1e51]: Dow 30
                      - generic "Market open"
                    - generic [ref=f1e52]: 50,711.0
                    - generic [ref=f1e54]:
                      - generic [ref=f1e55]: −31.80
                      - generic [ref=f1e56]: (−0.06%)
                - link "Japan 225 59,688 −377.00 (−0.63%)" [ref=f1e57] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FOREXCOM-JPXJPY/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e59]:
                    - generic [ref=f1e62]:
                      - generic [ref=f1e63]: Japan 225
                      - generic "Market open"
                    - generic [ref=f1e64]: 59,688
                    - generic [ref=f1e66]:
                      - generic [ref=f1e67]: −377.00
                      - generic [ref=f1e68]: (−0.63%)
                - link "Hong Kong 50 22,345 +58 (+0.26%)" [ref=f1e69] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FOREXCOM-HKXHKD/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e71]:
                    - generic [ref=f1e74]:
                      - generic [ref=f1e75]: Hong Kong 50
                      - generic "Market open"
                    - generic [ref=f1e76]: 22,345
                    - generic [ref=f1e78]:
                      - generic [ref=f1e79]: "+58"
                      - generic [ref=f1e80]: (+0.26%)
                - link "Australia 200 9,170.6 −22.30 (−0.24%)" [ref=f1e81] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FOREXCOM-AUXAUD/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e83]:
                    - generic [ref=f1e86]:
                      - generic [ref=f1e87]: Australia 200
                      - generic "Market open"
                    - generic [ref=f1e88]: 9,170.6
                    - generic [ref=f1e90]:
                      - generic [ref=f1e91]: −22.30
                      - generic [ref=f1e92]: (−0.24%)
                - link "UK 100 10,968.5 +8.00 (+0.07%)" [ref=f1e93] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FOREXCOM-UKXGBP/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e95]:
                    - generic [ref=f1e98]:
                      - generic [ref=f1e99]: UK 100
                      - generic "Market open"
                    - generic [ref=f1e100]: 10,968.5
                    - generic [ref=f1e102]:
                      - generic [ref=f1e103]: "+8.00"
                      - generic [ref=f1e104]: (+0.07%)
                - link "VIX 20.95 −0.07 (−0.33%)" [ref=f1e105] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/CAPITALCOM-VIX/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e107]:
                    - generic [ref=f1e110]:
                      - generic [ref=f1e111]: VIX
                      - generic "Market open"
                    - generic [ref=f1e112]: "20.95"
                    - generic [ref=f1e114]:
                      - generic [ref=f1e115]: −0.07
                      - generic [ref=f1e116]: (−0.33%)
                - link "Gold 3,784.090 −10.80 (−0.28%)" [ref=f1e117] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/TVC-GOLD/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e119]:
                    - generic [ref=f1e122]:
                      - generic [ref=f1e123]: Gold
                      - generic "Market open"
                    - generic [ref=f1e124]: 3,784.090
                    - generic [ref=f1e126]:
                      - generic [ref=f1e127]: −10.80
                      - generic [ref=f1e128]: (−0.28%)
                - link "Silver 46.0830 −0.22 (−0.47%)" [ref=f1e129] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/TVC-SILVER/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e131]:
                    - generic [ref=f1e134]:
                      - generic [ref=f1e135]: Silver
                      - generic "Market open"
                    - generic [ref=f1e136]: "46.0830"
                    - generic [ref=f1e138]:
                      - generic [ref=f1e139]: −0.22
                      - generic [ref=f1e140]: (−0.47%)
                - link "WTI Crude 84.40 +1.32 (+1.59%)" [ref=f1e141] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/TVC-USOIL/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e143]:
                    - generic [ref=f1e146]:
                      - generic [ref=f1e147]: WTI Crude
                      - generic "Market open"
                    - generic [ref=f1e148]: "84.40"
                    - generic [ref=f1e150]:
                      - generic [ref=f1e151]: "+1.32"
                      - generic [ref=f1e152]: (+1.59%)
                - link "Bitcoin 48,090 +1,684.00 (+3.63%)" [ref=f1e153] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/BITSTAMP-BTCUSD/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e155]:
                    - generic [ref=f1e158]:
                      - generic [ref=f1e159]: Bitcoin
                      - generic "Market open"
                    - generic [ref=f1e160]: 48,090
                    - generic [ref=f1e162]:
                      - generic [ref=f1e163]: +1,684.00
                      - generic [ref=f1e164]: (+3.63%)
                - link "Ethereum 1,495.2 +64.4 (+4.50%)" [ref=f1e165] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/BITSTAMP-ETHUSD/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e167]:
                    - generic [ref=f1e170]:
                      - generic [ref=f1e171]: Ethereum
                      - generic "Market open"
                    - generic [ref=f1e172]: 1,495.2
                    - generic [ref=f1e174]:
                      - generic [ref=f1e175]: "+64.4"
                      - generic [ref=f1e176]: (+4.50%)
                - link "Solana 62.07 +0.87 (+1.42%)" [ref=f1e177] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/BINANCE-SOLUSDT/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e179]:
                    - generic [ref=f1e182]:
                      - generic [ref=f1e183]: Solana
                      - generic "Market open"
                    - generic [ref=f1e184]: "62.07"
                    - generic [ref=f1e186]:
                      - generic [ref=f1e187]: "+0.87"
                      - generic [ref=f1e188]: (+1.42%)
                - link "XRP 0.79156 +0.02182 (+2.83%)" [ref=f1e189] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/BITSTAMP-XRPUSD/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e191]:
                    - generic [ref=f1e194]:
                      - generic [ref=f1e195]: XRP
                      - generic "Market open"
                    - generic [ref=f1e196]: "0.79156"
                    - generic [ref=f1e198]:
                      - generic [ref=f1e199]: "+0.02182"
                      - generic [ref=f1e200]: (+2.83%)
                - link "BNB 464.00 +5.43 (+1.18%)" [ref=f1e201] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/BINANCE-BNBUSDT/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e203]:
                    - generic [ref=f1e206]:
                      - generic [ref=f1e207]: BNB
                      - generic "Market open"
                    - generic [ref=f1e208]: "464.00"
                    - generic [ref=f1e210]:
                      - generic [ref=f1e211]: "+5.43"
                      - generic [ref=f1e212]: (+1.18%)
                - link "Dogecoin 0.05010 +0.00 (+2.18%)" [ref=f1e213] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/COINBASE-DOGEUSD/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e215]:
                    - generic [ref=f1e218]:
                      - generic [ref=f1e219]: Dogecoin
                      - generic "Market open"
                    - generic [ref=f1e220]: "0.05010"
                    - generic [ref=f1e222]:
                      - generic [ref=f1e223]: "+0.00"
                      - generic [ref=f1e224]: (+2.18%)
                - link "Cardano 0.1306 +0.0015 (+1.16%)" [ref=f1e225] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/BINANCE-ADAUSDT/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e227]:
                    - generic [ref=f1e230]:
                      - generic [ref=f1e231]: Cardano
                      - generic "Market open"
                    - generic [ref=f1e232]: "0.1306"
                    - generic [ref=f1e234]:
                      - generic [ref=f1e235]: "+0.0015"
                      - generic [ref=f1e236]: (+1.16%)
                - link "Toncoin 0.7997 +0.0038 (+0.48%)" [ref=f1e237] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/OKX-TONUSDT/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e239]:
                    - generic [ref=f1e242]:
                      - generic [ref=f1e243]: Toncoin
                      - generic "Market open"
                    - generic [ref=f1e244]: "0.7997"
                    - generic [ref=f1e246]:
                      - generic [ref=f1e247]: "+0.0038"
                      - generic [ref=f1e248]: (+0.48%)
                - link "Chainlink 7.659 +0.111 (+1.47%)" [ref=f1e249] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/BINANCE-LINKUSDT/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e251]:
                    - generic [ref=f1e254]:
                      - generic [ref=f1e255]: Chainlink
                      - generic "Market open"
                    - generic [ref=f1e256]: "7.659"
                    - generic [ref=f1e258]:
                      - generic [ref=f1e259]: "+0.111"
                      - generic [ref=f1e260]: (+1.47%)
                - link "Avalanche 5.796 +0.123 (+2.17%)" [ref=f1e261] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/BINANCE-AVAXUSDT/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e263]:
                    - generic [ref=f1e266]:
                      - generic [ref=f1e267]: Avalanche
                      - generic "Market open"
                    - generic [ref=f1e268]: "5.796"
                    - generic [ref=f1e270]:
                      - generic [ref=f1e271]: "+0.123"
                      - generic [ref=f1e272]: (+2.17%)
                - link "BTC Dominance 55.81 +0.49 (+0.88%)" [ref=f1e273] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/CRYPTOCAP-BTC.D/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e275]:
                    - generic [ref=f1e278]:
                      - generic [ref=f1e279]: BTC Dominance
                      - generic "Market open"
                    - generic [ref=f1e280]: "55.81"
                    - generic [ref=f1e282]:
                      - generic [ref=f1e283]: "+0.49"
                      - generic [ref=f1e284]: (+0.88%)
                - link "USD/SGD 1.29390 −0.00 (−0.06%)" [ref=f1e285] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FX_IDC-USDSGD/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e287]:
                    - generic [ref=f1e291]:
                      - generic [ref=f1e292]: USD/SGD
                      - generic "Market open"
                    - generic [ref=f1e293]: "1.29390"
                    - generic [ref=f1e295]:
                      - generic [ref=f1e296]: −0.00
                      - generic [ref=f1e297]: (−0.06%)
                - link "USD/JPY 160.619 −0.036 (−0.02%)" [ref=f1e298] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FX_IDC-USDJPY/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e300]:
                    - generic [ref=f1e304]:
                      - generic [ref=f1e305]: USD/JPY
                      - generic "Market open"
                    - generic [ref=f1e306]: "160.619"
                    - generic [ref=f1e308]:
                      - generic [ref=f1e309]: −0.036
                      - generic [ref=f1e310]: (−0.02%)
                - link "USD/CNY 6.6653 −0.0043 (−0.06%)" [ref=f1e311] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FX_IDC-USDCNY/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e313]:
                    - generic [ref=f1e317]:
                      - generic [ref=f1e318]: USD/CNY
                      - generic "Market open"
                    - generic [ref=f1e319]: "6.6653"
                    - generic [ref=f1e321]:
                      - generic [ref=f1e322]: −0.0043
                      - generic [ref=f1e323]: (−0.06%)
                - link "USD/IDR 18,404.0000 −11.0000 (−0.06%)" [ref=f1e324] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FX_IDC-USDIDR/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e326]:
                    - generic [ref=f1e330]:
                      - generic [ref=f1e331]: USD/IDR
                      - generic "Market open"
                    - generic [ref=f1e332]: 18,404.0000
                    - generic [ref=f1e334]:
                      - generic [ref=f1e335]: −11.0000
                      - generic [ref=f1e336]: (−0.06%)
                - link "USD/THB 33.813 −0.092 (−0.27%)" [ref=f1e337] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FX_IDC-USDTHB/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e339]:
                    - generic [ref=f1e343]:
                      - generic [ref=f1e344]: USD/THB
                      - generic "Market open"
                    - generic [ref=f1e345]: "33.813"
                    - generic [ref=f1e347]:
                      - generic [ref=f1e348]: −0.092
                      - generic [ref=f1e349]: (−0.27%)
                - link "USD/MYR 4.1640 −0.0220 (−0.53%)" [ref=f1e350] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FX_IDC-USDMYR/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e352]:
                    - generic [ref=f1e356]:
                      - generic [ref=f1e357]: USD/MYR
                      - generic "Market open"
                    - generic [ref=f1e358]: "4.1640"
                    - generic [ref=f1e360]:
                      - generic [ref=f1e361]: −0.0220
                      - generic [ref=f1e362]: (−0.53%)
                - link "USD/KRW 1,310.64 −7.44 (−0.56%)" [ref=f1e363] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FX_IDC-USDKRW/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e365]:
                    - generic [ref=f1e369]:
                      - generic [ref=f1e370]: USD/KRW
                      - generic "Market open"
                    - generic [ref=f1e371]: 1,310.64
                    - generic [ref=f1e373]:
                      - generic [ref=f1e374]: −7.44
                      - generic [ref=f1e375]: (−0.56%)
              - generic [ref=f1e376]:
                - link "USD/PHP 64.16 +0.22 (+0.34%)" [ref=f1e377] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FX_IDC-USDPHP/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e379]:
                    - generic [ref=f1e383]:
                      - generic [ref=f1e384]: USD/PHP
                      - generic "Market open"
                    - generic [ref=f1e385]: "64.16"
                    - generic [ref=f1e387]:
                      - generic [ref=f1e388]: "+0.22"
                      - generic [ref=f1e389]: (+0.34%)
                - link "S&P 500 7,287.7 −2.80 (−0.04%)" [ref=f1e390] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FOREXCOM-SPXUSD/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e392]:
                    - generic [ref=f1e395]:
                      - generic [ref=f1e396]: S&P 500
                      - generic "Market open"
                    - generic [ref=f1e397]: 7,287.7
                    - generic [ref=f1e399]:
                      - generic [ref=f1e400]: −2.80
                      - generic [ref=f1e401]: (−0.04%)
                - link "Nasdaq 100 26,799.2 −89.50 (−0.33%)" [ref=f1e402] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FOREXCOM-NSXUSD/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e404]:
                    - generic [ref=f1e407]:
                      - generic [ref=f1e408]: Nasdaq 100
                      - generic "Market open"
                    - generic [ref=f1e409]: 26,799.2
                    - generic [ref=f1e411]:
                      - generic [ref=f1e412]: −89.50
                      - generic [ref=f1e413]: (−0.33%)
                - link "Dow 30 50,711.0 −31.8 (−0.06%)" [ref=f1e414] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FOREXCOM-DJI/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e416]:
                    - generic [ref=f1e419]:
                      - generic [ref=f1e420]: Dow 30
                      - generic "Market open"
                    - generic [ref=f1e421]: 50,711.0
                    - generic [ref=f1e423]:
                      - generic [ref=f1e424]: −31.8
                      - generic [ref=f1e425]: (−0.06%)
                - link "Japan 225 59,688 −377.00 (−0.63%)" [ref=f1e426] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FOREXCOM-JPXJPY/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e428]:
                    - generic [ref=f1e431]:
                      - generic [ref=f1e432]: Japan 225
                      - generic "Market open"
                    - generic [ref=f1e433]: 59,688
                    - generic [ref=f1e435]:
                      - generic [ref=f1e436]: −377.00
                      - generic [ref=f1e437]: (−0.63%)
            - generic [ref=f1e438]:
              - link "Visit TradingView — financial charting platform and trading community":
                - /url: https://www.tradingview.com?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape-logo
      - generic [ref=e100]:
        - generic [ref=e101]:
          - link "Banana Media Network" [ref=e102] [cursor=pointer]:
            - /url: https://bananamedianetwork.com
            - generic [ref=e103]:
              - text: BANANA
              - generic [ref=e104]: MEDIA NETWORK
          - paragraph [ref=e105]: Southeast Asia’s leading independent tech news network in the Philippines. Peel Beyond the Surface. Question Everything.
          - generic [ref=e106]:
            - link "X" [ref=e107] [cursor=pointer]:
              - /url: https://x.com/BananaMediaNet
            - link "Facebook" [ref=e110] [cursor=pointer]:
              - /url: https://www.facebook.com/BananaMediaNetwork
            - link "Instagram" [ref=e113] [cursor=pointer]:
              - /url: https://www.instagram.com/bananamedianetwork
            - link "LinkedIn" [ref=e116] [cursor=pointer]:
              - /url: https://www.linkedin.com/company/banana-media-network
            - link "YouTube" [ref=e119] [cursor=pointer]:
              - /url: https://www.youtube.com/@bananamedianetwork
            - link "TikTok" [ref=e122] [cursor=pointer]:
              - /url: https://www.tiktok.com/@bananamedianetwork
        - navigation "Read" [ref=e125]:
          - heading "Read" [level=2] [ref=e126]
          - list [ref=e127]:
            - listitem [ref=e128]:
              - link "Latest" [ref=e129] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/
            - listitem [ref=e130]:
              - link "Archive" [ref=e131] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/archive/
            - listitem [ref=e132]:
              - link "Search" [ref=e133] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/search/
            - listitem [ref=e134]:
              - link "Op-Ed" [ref=e135] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/tag/opinion/
            - listitem [ref=e136]:
              - link "Podcast" [ref=e137] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/podcast/
            - listitem [ref=e138]:
              - link "Press releases" [ref=e139] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/press-releases/
            - listitem [ref=e140]:
              - link "RSS Feed" [ref=e141] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/rss/
        - navigation "Events" [ref=e143]:
          - heading "Events" [level=2] [ref=e144]
          - list [ref=e145]:
            - listitem [ref=e146]:
              - link "Upcoming events" [ref=e147] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/events/
            - listitem [ref=e148]:
              - link "Community events" [ref=e149] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/events/community/
            - listitem [ref=e150]:
              - link "Host an event" [ref=e151] [cursor=pointer]:
                - /url: /portal/events/new
        - navigation "Community" [ref=e152]:
          - heading "Community" [level=2] [ref=e153]
          - list [ref=e154]:
            - listitem [ref=e155]:
              - link "Builders" [ref=e156] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/builders/
            - listitem [ref=e157]:
              - link "Submit a build" [ref=e158] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/portal/builds/new
            - listitem [ref=e159]:
              - link "Jobs" [ref=e160] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/jobs/
            - listitem [ref=e161]:
              - link "Post a job" [ref=e162] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/portal/jobs/new
            - listitem [ref=e163]:
              - link "BMN Space" [ref=e164] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/space/
        - navigation "For Business" [ref=e165]:
          - heading "For Business" [level=2] [ref=e166]
          - list [ref=e167]:
            - listitem [ref=e168]:
              - link "Advertise" [ref=e169] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/advertise/
            - listitem [ref=e170]:
              - link "Solutions" [ref=e171] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/solutions/
            - listitem [ref=e172]:
              - link "Partners" [ref=e173] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/partners/
            - listitem [ref=e174]:
              - link "Contact" [ref=e175] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/contact-us/
        - navigation "Company" [ref=e176]:
          - heading "Company" [level=2] [ref=e177]
          - list [ref=e178]:
            - listitem [ref=e179]:
              - link "About" [ref=e180] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/about/
            - listitem [ref=e181]:
              - link "Help & FAQ" [ref=e182] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/faq/
            - listitem [ref=e183]:
              - link "Cookie settings" [ref=e184] [cursor=pointer]:
                - /url: "#cookie-settings"
        - navigation "Trust" [ref=e185]:
          - heading "Trust" [level=2] [ref=e186]
          - list [ref=e187]:
            - listitem [ref=e188]:
              - link "Editorial policy" [ref=e189] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/editorial-policy/
            - listitem [ref=e190]:
              - link "Corrections" [ref=e191] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/corrections/
            - listitem [ref=e192]:
              - link "Privacy" [ref=e193] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/privacy-policy/
            - listitem [ref=e194]:
              - link "Terms" [ref=e195] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/terms/
      - generic [ref=e196]:
        - generic [ref=e197]: © 2026 Banana Media Network. All rights reserved.
        - generic [ref=e198]:
          - text: Metro Manila, PH ·
          - link "info@bananamedianetwork.com" [ref=e199] [cursor=pointer]:
            - /url: mailto:info@bananamedianetwork.com
```

# Test source

```ts
  1   | import { test, expect } from '../support/fixtures';
  2   | import type { Locator } from '@playwright/test';
  3   | 
  4   | const countIn = async (button: Locator) => Number((await button.innerText()).match(/(\d+)\s*$/)?.[1] ?? NaN);
  5   | 
  6   | test.describe('Builders', () => {
  7   |   test.beforeEach(async ({ site, page }) => {
  8   |     const categories = page.waitForResponse('**/api/events/build-categories');
  9   |     await site.visit('/builders/');
  10  |     await categories;
  11  |     await page.evaluate(() => new Promise(requestAnimationFrame));
  12  |   });
  13  | 
  14  |   test('lists builds with Top Builders and Top Categories', async ({ site }) => {
  15  |     await expect(site.main.getByRole('heading', { name: 'Top Builders' })).toBeVisible();
  16  |     await expect(site.main.getByRole('heading', { name: 'Top Categories' })).toBeVisible();
  17  |     expect(await site.main.getByRole('article').count()).toBeGreaterThan(0);
  18  |   });
  19  | 
  20  |   test('category buttons show as many builds as their count', async ({ site }) => {
  21  |     const buttons = site.main.locator('.bld-cat').filter({ hasText: /\d+$/ });
  22  |     const mismatches: string[] = [];
  23  | 
  24  |     for (const button of await buttons.all()) {
  25  |       const expected = await countIn(button);
  26  |       await button.click();
  27  |       const shown = await site.main.getByRole('article').locator('visible=true').count();
  28  |       if (shown !== expected) mismatches.push(`${(await button.innerText()).replace(/\s+/g, ' ')}: shows ${shown}`);
  29  |     }
  30  | 
> 31  |     expect(mismatches).toEqual([]);
      |                        ^ Error: expect(received).toEqual(expected) // deep equality
  32  |   });
  33  | 
  34  |   test('selected category is marked as current', async ({ site }) => {
  35  |     const category = site.main.locator('.bld-cat').filter({ hasNotText: /^All$/ }).first();
  36  | 
  37  |     await category.click();
  38  | 
  39  |     const state = await category.evaluate((button) => ({
  40  |       pressed: button.getAttribute('aria-pressed'),
  41  |       current: button.getAttribute('aria-current'),
  42  |       selected: button.getAttribute('aria-selected'),
  43  |     }));
  44  |     expect(
  45  |       state.pressed === 'true' || state.selected === 'true' || (state.current !== null && state.current !== 'false'),
  46  |       `screen readers cannot tell which category is selected: ${JSON.stringify(state)}`,
  47  |     ).toBe(true);
  48  |   });
  49  | 
  50  |   test('empty category shows a message and All brings builds back', async ({ site }) => {
  51  |     const total = await site.main.getByRole('article').count();
  52  |     const empty = site.main.locator('.bld-cat').filter({ hasText: /\s0$/ }).first();
  53  |     test.skip((await empty.count()) === 0, 'every category has builds');
  54  | 
  55  |     await empty.click();
  56  |     await expect(site.main.getByText('No builds in this category yet.')).toBeVisible();
  57  | 
  58  |     await site.main.locator('.bld-cat', { hasText: /^All$/ }).click();
  59  |     await expect(site.main.getByRole('article').locator('visible=true')).toHaveCount(total);
  60  |   });
  61  | 
  62  |   test('build card opens its page', async ({ site, page }) => {
  63  |     const card = site.main.getByRole('article').first();
  64  |     const title = (await card.getByRole('heading').innerText()).trim();
  65  | 
  66  |     await card.getByRole('heading').click();
  67  | 
  68  |     await expect(page).not.toHaveURL('/builders/');
  69  |     await expect(site.heading()).toContainText(title);
  70  |   });
  71  | 
  72  |   test('submit a build asks to sign in', async ({ site, page }) => {
  73  |     await site.main.getByRole('link', { name: /Submit a build/i }).first().click();
  74  | 
  75  |     await expect(page).toHaveURL(/\/portal\/login/);
  76  |   });
  77  | });
  78  | 
  79  | test.describe('Jobs', () => {
  80  |   test.beforeEach(async ({ site }) => {
  81  |     await site.visit('/jobs/');
  82  |   });
  83  | 
  84  |   test('shows a message when no jobs are open', async ({ site }) => {
  85  |     const listings = site.main.locator('a[href*="/jobs/"]:not([href*="/portal/"])');
  86  |     if ((await listings.count()) > 0) test.skip(true, 'there are open jobs today');
  87  | 
  88  |     await expect(site.main.getByText('No open jobs right now.')).toBeVisible();
  89  |   });
  90  | 
  91  |   test('show closed reveals closed listings and hides them again', async ({ site }) => {
  92  |     const toggle = site.main.getByRole('button', { name: /Show closed/ }).locator('visible=true').first();
  93  |     const closedCount = Number((await toggle.innerText()).match(/\((\d+)\)/)?.[1]);
  94  | 
  95  |     await toggle.click();
  96  |     const hide = site.main.getByRole('button', { name: /Hide closed/ }).locator('visible=true').first();
  97  |     await expect(hide).toHaveAttribute('aria-pressed', 'true');
  98  |     await expect(site.main.locator('a[href*="/jobs/"]:not([href*="/portal/"])').locator('visible=true')).toHaveCount(closedCount);
  99  | 
  100 |     await hide.click();
  101 |     await expect(site.main.locator('a[href*="/jobs/"]:not([href*="/portal/"])').locator('visible=true')).toHaveCount(0);
  102 |   });
  103 | 
  104 |   test('show closed button appears once', async ({ site }) => {
  105 |     await expect(site.main.getByRole('button', { name: /Show closed/ }).locator('visible=true')).toHaveCount(1);
  106 |   });
  107 | 
  108 |   test('employment type counts match the listings', async ({ site }) => {
  109 |     await site.main.getByRole('button', { name: /Show closed/ }).locator('visible=true').first().click();
  110 |     const mismatches: string[] = [];
  111 | 
  112 |     for (const button of await site.main.locator('button').filter({ hasText: /^(Full-time|Part-time|Contract|Internship|Remote)\s+\d+$/ }).all()) {
  113 |       const expected = await countIn(button);
  114 |       await button.click();
  115 |       const shown = await site.main.locator('a[href*="/jobs/"]:not([href*="/portal/"])').locator('visible=true').count();
  116 |       if (shown !== expected) mismatches.push(`${(await button.innerText()).replace(/\s+/g, ' ')}: shows ${shown}`);
  117 |     }
  118 | 
  119 |     expect(mismatches).toEqual([]);
  120 |   });
  121 | 
  122 |   test('job listing opens its page', async ({ site, page }) => {
  123 |     await site.main.getByRole('button', { name: /Show closed/ }).locator('visible=true').first().click();
  124 |     const listing = site.main.locator('a[href*="/jobs/"]:not([href*="/portal/"])').locator('visible=true').first();
  125 |     const href = await listing.getAttribute('href');
  126 | 
  127 |     await listing.click();
  128 | 
  129 |     await expect(page).toHaveURL(href!);
  130 |     await expect(site.heading()).toBeVisible();
  131 |   });
```