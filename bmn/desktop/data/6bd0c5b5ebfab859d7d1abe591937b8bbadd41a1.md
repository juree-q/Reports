# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: accessibility.spec.ts >> Accessibility scan >> /privacy-policy/ has no serious accessibility problems
- Location: tests/accessibility.spec.ts:7:5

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
          - /url: /portal/login?next=%2Fprivacy-policy%2F
  - main [ref=e44]:
    - article [ref=e45]:
      - figure [ref=e47]:
        - img "Server room with rows of cabinets under blue network cables" [ref=e48]
      - generic [ref=e49]:
        - heading "Privacy Policy" [level=1] [ref=e50]
        - complementary [ref=e51]:
          - generic [ref=e52]: "Share:"
          - link "Share on X" [ref=e53] [cursor=pointer]:
            - /url: https://x.com/intent/post?text=Privacy+Policy&url=https%3A%2F%2Fbananamedianetwork.com%2Fprivacy-policy%2F
          - link "Share on Facebook" [ref=e56] [cursor=pointer]:
            - /url: https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fbananamedianetwork.com%2Fprivacy-policy%2F
          - link "Share on LinkedIn" [ref=e59] [cursor=pointer]:
            - /url: https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fbananamedianetwork.com%2Fprivacy-policy%2F
          - link "Share on Reddit" [ref=e62] [cursor=pointer]:
            - /url: https://www.reddit.com/submit?url=https%3A%2F%2Fbananamedianetwork.com%2Fprivacy-policy%2F&title=Privacy+Policy
          - link "Share on Telegram" [ref=e65] [cursor=pointer]:
            - /url: https://t.me/share/url?url=https%3A%2F%2Fbananamedianetwork.com%2Fprivacy-policy%2F&text=Privacy+Policy
          - link "Share on WhatsApp" [ref=e68] [cursor=pointer]:
            - /url: https://wa.me/?text=Privacy+Policy%20https%3A%2F%2Fbananamedianetwork.com%2Fprivacy-policy%2F
          - link "Share by email" [ref=e71] [cursor=pointer]:
            - /url: mailto:?subject=Privacy+Policy&body=https%3A%2F%2Fbananamedianetwork.com%2Fprivacy-policy%2F
          - button "Copy link" [ref=e74] [cursor=pointer]
      - generic [ref=e78]:
        - paragraph [ref=e79]: Last updated 15 October 2026
        - paragraph [ref=e80]: This explains what personal information we collect, why, who else sees it, and what you can ask us to do about it.
        - paragraph [ref=e81]: Banana Media Network publishes technology and business journalism at bananamedianetwork.com. We are based in Metro Manila, Philippines, and we handle personal information in line with the Data Privacy Act of 2012 (Republic Act No. 10173).
        - paragraph [ref=e82]:
          - text: We have readers in a lot of countries, so this policy is written to hold up outside the Philippines too. If you are in the European Economic Area or the United Kingdom, the sections on lawful bases, international transfers and your rights are written with you in mind. If you are in the United States, see
          - link "US state privacy rights" [ref=e83] [cursor=pointer]:
            - /url: "#bmn-us-privacy"
          - text: .
        - generic [ref=e84]:
          - heading "The short version" [level=2] [ref=e85]
          - paragraph [ref=e86]: Everything below this box says the same thing in the exact language a regulator needs. This part is for you.
          - generic [ref=e87]:
            - term [ref=e88]: Do you sell my information?
            - definition [ref=e89]: No. Not to advertisers, not to data brokers, not to anyone. There is no version of this site where your email address is for sale.
            - term [ref=e90]: Are you tracking me right now?
            - definition [ref=e91]: Only if you said yes. Until you answer the cookie banner, the analytics and advertising scripts do not run at all. We do keep a count of page views that sets no cookie and cannot be traced to you — that one runs either way.
            - term [ref=e92]: What do you actually have of mine?
            - definition [ref=e93]: Whatever you handed over, and nothing more. If you never made an account, subscribed, registered for an event or posted in BMN Space, we have no record of you — only the ordinary server logs every website keeps.
            - term [ref=e94]: Who else can see it?
            - definition [ref=e95]: The companies named further down, each doing one job — sending the newsletter, delivering the contact form, and so on. We name them rather than writing "our partners", because you cannot check a claim like that.
            - term [ref=e96]: Can I get it deleted?
            - definition [ref=e97]:
              - text: Yes. Email
              - link "info@bananamedianetwork.com" [ref=e98] [cursor=pointer]:
                - /url: mailto:info@bananamedianetwork.com
              - text: and we will do it. You do not have to explain why, quote a law, or use any particular wording.
            - term [ref=e99]: Where is my data kept?
            - definition [ref=e100]: In systems we run ourselves, not inside someone else's publishing platform. Your account, your posts and your comments stay with us, which is a shorter journey than most sites can describe.
        - heading "What we collect" [level=2] [ref=e101]
        - heading "When you subscribe" [level=3] [ref=e102]
        - paragraph [ref=e103]: Your email address, and your name if you give it. Brevo, which sends our emails, may record whether an email was opened and which links were clicked, so we can tell whether a newsletter was worth sending. Every email has an unsubscribe link, and it works immediately.
        - heading "When you register for an event" [level=3] [ref=e104]
        - paragraph [ref=e105]: Your name, email address, and anything else the organiser asks for on the registration form. If the event uses check-in, we record whether and when you were checked in at the door.
        - paragraph [ref=e106]: We share this with the organiser of that event, which is the point of registering. Once shared, the organiser handles it under their own policy rather than ours. We do not sell it and we do not pass it to anyone else.
        - heading "When you submit an event" [level=3] [ref=e107]
        - paragraph [ref=e108]: Your name, email address, the organisation you represent, and the details of the event. We use your email to tell you whether the submission was approved. Your email address is never published.
        - paragraph [ref=e109]:
          - text: The organisation you name, and any hosts you name, appear on the published event page and are gathered onto
          - link "community pages" [ref=e110] [cursor=pointer]:
            - /url: https://bananamedianetwork.com/events/community/
          - text: . Each named host gets a standing page of their own, at a fixed address, listing every event they have fronted here along with the name, job title, photograph, biography and links you entered for them. Naming someone as a host publishes all of that about them, indefinitely — so ask them before you do. To have a host page removed, email
          - link "info@bananamedianetwork.com" [ref=e111] [cursor=pointer]:
            - /url: mailto:info@bananamedianetwork.com
          - text: ", whether you are the organiser or the host."
        - paragraph [ref=e112]: Those pages also show how many people registered for each event, and totals per organiser and per host. That is a count and nothing else. No attendee is named or listed anywhere on them, and there is no public ranking of attendees.
        - heading "Your own attendance page" [level=3] [ref=e113]
        - paragraph [ref=e114]:
          - text: You can choose to publish the events you have attended on a page of your own. It is
          - strong [ref=e115]: off unless you turn it on
          - text: . Until you do, nothing about which events you attended appears anywhere public, and there is nothing to find.
        - paragraph [ref=e116]: If you turn it on, the page lists the events you were checked in at — the name you gave at the door, the events, and their dates. It does not show your email address. Its address is a random code rather than your name, so nobody can look for you by guessing. Turning it off removes the page immediately.
        - paragraph [ref=e117]: Only events you were actually checked in at appear. Registering for an event and not going does not put it there. If you once attended as a walk-in using the same email address you later signed up with, those events are matched to you as well — the address is the link, and we match it exactly, never approximately.
        - paragraph [ref=e118]:
          - text: Find the setting on
          - link "your account page" [ref=e119] [cursor=pointer]:
            - /url: https://bananamedianetwork.com/account/
          - text: .
        - heading "When you create an account" [level=3] [ref=e120]
        - paragraph [ref=e121]: Your email address and a password. We never store the password itself, only a salted one-way hash of it, and we can never read it back. If you ask to stay signed in, your session lasts up to a year on that device. Sign-in and forms are rate-limited to stop guessing and abuse.
        - paragraph [ref=e122]: Your account gets a generated username and a default picture. In BMN Space, your posts, comments, votes, karma and the date you joined appear under that username. Your real name, email address and photo are never shown there. Stories you save, your daily tasks and your submissions in progress are visible only to you.
        - paragraph [ref=e123]: When you submit a press release, a build or a job, we publish it after our editors review it, with the details and photos you provided. Your email address is never published.
        - heading "When you contact us" [level=3] [ref=e124]
        - paragraph [ref=e125]: The contact form is handled by Web3Forms, which delivers the message to our inbox, and is protected from spam by hCaptcha. We keep what you send so we can reply and refer back to it.
        - heading "When you book a call" [level=3] [ref=e126]
        - paragraph [ref=e127]:
          - text: The
          - strong [ref=e128]: Book a 45-minute call
          - text: link takes you off this site to Cal.com, where the booking happens. Nothing about it is stored here, and we do not receive anything you do not type into their form.
        - paragraph [ref=e129]: Cal.com collects your name, email address, the time you chose and anything you write in the notes. It records your timezone so the slots it shows you are in your own local time. The booking is then written to our Google Calendar and Google generates the Google Meet link, so the same details reach Google as well.
        - paragraph [ref=e130]:
          - text: Your cancel and reschedule links are in the confirmation email Cal.com sends you. We keep the calendar entry while it is useful as a record of who we have spoken to, and you can ask us to delete it at
          - link "info@bananamedianetwork.com" [ref=e131] [cursor=pointer]:
            - /url: mailto:info@bananamedianetwork.com
          - text: .
        - heading "Automatically" [level=3] [ref=e132]
        - paragraph [ref=e133]: "Our servers record the usual request information: IP address, browser and device type, the page requested, and the referring page. Cloudflare, our content delivery network, records the same for security and abuse prevention."
        - paragraph [ref=e134]:
          - text: We also run
          - strong [ref=e135]: Cloudflare Web Analytics
          - text: ", which counts page views, referrers and countries. It sets"
          - strong [ref=e136]: no cookie
          - text: "and builds no profile of you: there is no identifier that follows you between visits, and nothing it records can be traced back to a person. Because it stores nothing on your device it is not covered by the cookie banner, and it runs whatever you answer there."
        - paragraph [ref=e137]: If you accept analytics cookies, Google Analytics 4 records which pages you visit, what brought you here, and roughly where you are — country and city, worked out from your IP address, which Google Analytics does not store. We read it in aggregate. If you do not accept them, none of it is collected at all.
        - paragraph [ref=e138]: We count how many times each article is read, as daily totals. No IP address, account or other identifier is stored with those counts.
        - paragraph [ref=e139]: When you play a podcast episode we count the play. We store a one-way hash of your IP address and browser identifier rather than the values themselves, so repeated plays are not double-counted and the record cannot be traced back to you.
        - heading "Cookies and similar technologies" [level=2] [ref=e140]
        - paragraph [ref=e141]: "We use cookies for three purposes:"
        - list [ref=e142]:
          - listitem [ref=e143]:
            - strong [ref=e144]: Essential.
            - text: Keeping you signed in, and remembering whether you chose light or dark mode. The site does not work properly without these, so they are set without asking.
          - listitem [ref=e145]:
            - strong [ref=e146]: Analytics.
            - text: Understanding which articles are read and how people arrive, in aggregate.
          - listitem [ref=e147]:
            - strong [ref=e148]: Advertising.
            - text: Where we display advertising, our partners and their vendors may set cookies to measure performance and to limit how often you see the same advertisement.
        - generic [ref=e149]:
          - paragraph [ref=e150]:
            - strong [ref=e151]: Analytics and advertising cookies are not set until you accept them.
            - text: A banner asks on your first visit. Until you answer it, those scripts are held back and nothing beyond the essential cookies is stored.
          - paragraph [ref=e152]:
            - text: You can change your answer whenever you like from the
            - strong [ref=e153]: Cookie settings
            - text: link in the footer. Declining costs you nothing except our count of you. If your browser sends a Global Privacy Control signal, we take that as a decision to decline and we do not show you the banner at all.
        - paragraph [ref=e154]: Third parties that may set cookies through this site include Google — for analytics, and, where advertising is displayed, as an advertising vendor. Google uses advertising cookies to serve advertisements based on your prior visits to this and other websites.
        - paragraph [ref=e155]:
          - text: TradingView, which provides the live market price bar, may also set cookies when that bar loads. See
          - link "TradingView's privacy policy" [ref=e156] [cursor=pointer]:
            - /url: https://www.tradingview.com/privacy-policy/?ref=bananamedianetwork.com
          - text: .
        - paragraph [ref=e158]:
          - strong [ref=e159]: Opting out of personalised advertising.
          - text: You can turn it off in
          - link "Google Ads Settings" [ref=e160] [cursor=pointer]:
            - /url: https://adssettings.google.com/?ref=bananamedianetwork.com
          - text: ", or opt out of a wider set of vendors at"
          - link "aboutads.info" [ref=e161] [cursor=pointer]:
            - /url: https://www.aboutads.info/choices/?ref=bananamedianetwork.com
          - text: and
          - link "youronlinechoices.eu" [ref=e162] [cursor=pointer]:
            - /url: https://www.youronlinechoices.eu/?ref=bananamedianetwork.com
          - text: . Most browsers also let you refuse or delete cookies, though refusing essential ones will stop you signing in.
        - heading "Why we are allowed to use it" [level=2] [ref=e163]
        - paragraph [ref=e164]: "If you are in the EEA or the UK, the law asks us to name a lawful basis for each use rather than just describing it. Ours are:"
        - list [ref=e165]:
          - listitem [ref=e166]:
            - strong [ref=e167]: Consent
            - text: — analytics and advertising cookies, and subscribing to a newsletter. Withdraw it and we stop.
          - listitem [ref=e168]:
            - strong [ref=e169]: Performance of a contract
            - text: — running your account, and passing your registration to the organiser of the event you registered for. We cannot do the thing you asked for without these.
          - listitem [ref=e170]:
            - strong [ref=e171]: Legitimate interests
            - text: — server and security logging, abuse prevention, cookieless page-view counts, aggregate podcast play counts, and answering a business enquiry you brought to us, including a call you booked. We use the least identifying form that still works, which is why play counts are hashed rather than stored against you and why the page-view counter sets nothing on your device.
          - listitem [ref=e172]:
            - strong [ref=e173]: Legal obligation
            - text: — where the law requires us to keep or disclose something.
        - heading "Who processes data on our behalf" [level=2] [ref=e174]
        - paragraph [ref=e175]: Listed by what each one does, with the operator named after it. Naming them is a disclosure and not a recommendation — we are saying who touches your information, not endorsing anybody. The law would let us write "an email provider" and stop there. We would rather you could check.
        - list [ref=e176]:
          - listitem [ref=e177]:
            - strong [ref=e178]: Hosting
            - text: — a rented virtual server that holds the site's database. The one entry given as a category rather than a company, because publishing where a database physically sits is a security question and not a transparency one. Ask and we will tell you.
          - listitem [ref=e179]:
            - strong [ref=e180]: Content delivery and security
            - text: — Cloudflare, which also produces the cookieless page-view count described above.
          - listitem [ref=e181]:
            - strong [ref=e182]: Newsletter and transactional email
            - text: — Brevo.
          - listitem [ref=e183]:
            - strong [ref=e184]: Contact form delivery
            - text: — Web3Forms.
          - listitem [ref=e185]:
            - strong [ref=e186]: Readership measurement
            - text: — Google Analytics, only where you accepted analytics cookies.
          - listitem [ref=e187]:
            - strong [ref=e188]: Advertising
            - text: — Google, where advertising is displayed.
          - listitem [ref=e189]:
            - strong [ref=e190]: Spam protection on the contact form
            - text: — hCaptcha, run by Intuition Machines.
          - listitem [ref=e191]:
            - strong [ref=e192]: Call scheduling
            - text: — Cal.com, with Google providing the calendar entry and the video link.
          - listitem [ref=e193]:
            - strong [ref=e194]: Market prices
            - text: — TradingView, whose live price bar loads from TradingView. Your browser contacts TradingView directly, which receives your IP address and browser details.
        - paragraph [ref=e195]: We ask you to question what you read here. It would be a strange thing to ask while declining to say who we hand your email address to.
        - paragraph [ref=e196]:
          - strong [ref=e197]: Our own systems are not on that list, because they are not a service.
          - text: Your account, your posts and comments and your event registrations stay in systems we operate — there is no publishing company in the middle to name.
        - heading "Your profile picture" [level=3] [ref=e198]
        - paragraph [ref=e199]: Every account starts with a default picture. We do not fetch pictures of you from other services, and nothing about your picture is sent anywhere.
        - heading "Where your information goes" [level=2] [ref=e200]
        - paragraph [ref=e201]: Some of these operate outside the Philippines, so your information may be processed abroad, including in the United States and the European Union.
        - paragraph [ref=e202]:
          - strong [ref=e203]: Our own systems hold the rest.
          - text: Your account, your event registrations and your comments sit in a database we operate, not in a third party's product — so the list above is shorter than it would otherwise be, and each entry on it does one job rather than holding everything.
        - paragraph [ref=e204]: Where personal information is transferred out of the EEA or the UK, we rely on the Standard Contractual Clauses approved by the European Commission, and the UK Addendum to them, as incorporated in these providers' data processing terms.
        - paragraph [ref=e205]:
          - text: Our
          - link "Terms of Use" [ref=e206] [cursor=pointer]:
            - /url: https://bananamedianetwork.com/terms/
          - text: cover what you may do with what you find here, and what happens to anything you submit.
        - heading "What we do not do" [level=2] [ref=e207]
        - paragraph [ref=e208]: We do not sell your personal information. We do not share your email address with advertisers. We do not use your registration for one event to market unrelated events to you without asking first.
        - heading "AI training and your information" [level=2] [ref=e209]
        - paragraph [ref=e210]:
          - text: We allow our published journalism to be used to train AI models. That permission is set out in our
          - link "Terms of Use" [ref=e211] [cursor=pointer]:
            - /url: https://bananamedianetwork.com/terms/
          - text: and declared in our
          - link "robots.txt" [ref=e212] [cursor=pointer]:
            - /url: https://bananamedianetwork.com/robots.txt
          - text: ", and it is a decision about our own articles."
        - paragraph [ref=e213]:
          - strong [ref=e214]: It does not extend to you.
          - text: Your personal information is not part of it. We do not include subscriber records, email addresses, event registrations, attendance history or member accounts in any dataset, feed or licence, and we do not make them available to a crawler. Nothing on this page changed when that permission was given.
        - paragraph [ref=e215]: "Comments are also excluded, and for a reason worth stating plainly: a comment belongs to the person who wrote it. You give us permission to display it here — not to license it to anyone else. That is not ours to grant, so we do not grant it."
        - paragraph [ref=e216]: "What an AI company can reach is what any reader can reach: the articles and pages we have published. If you have posted something publicly on this site and want it taken down, ask us and we will remove it — though we cannot reach into a model that has already read it, which is true of a search engine's cache as well."
        - heading "How long we keep it" [level=2] [ref=e217]
        - list [ref=e218]:
          - listitem [ref=e219]:
            - strong [ref=e220]: Accounts
            - text: — until you ask us to delete yours. Your BMN Space posts and comments stay up until you or our moderators remove them.
          - listitem [ref=e221]:
            - strong [ref=e222]: Subscriber records
            - text: — until you unsubscribe or ask us to delete them.
          - listitem [ref=e223]:
            - strong [ref=e224]: Event registrations
            - text: — up to two years after the event, so organisers can report on attendance.
          - listitem [ref=e225]:
            - strong [ref=e226]: Contact messages
            - text: — up to two years.
          - listitem [ref=e227]:
            - strong [ref=e228]: Booked calls
            - text: — the calendar entry stays for up to two years, the same as a contact message, because that is what it is a record of. Cal.com keeps its own copy under its own policy.
          - listitem [ref=e229]:
            - strong [ref=e230]: Server and security logs
            - text: — typically 30 days.
          - listitem [ref=e231]:
            - strong [ref=e232]: Podcast play counts
            - text: — indefinitely, but only in the hashed form described above, which is not linked to you.
          - listitem [ref=e233]:
            - strong [ref=e234]: Page-view counts
            - text: — retained by Cloudflare on its own schedule, as totals rather than as anything attached to a visitor. There is nothing here to delete on request because there is nothing identifying you in it.
        - heading "US state privacy rights" [level=2] [ref=e235]
        - paragraph [ref=e236]: If you live in California, Colorado, Connecticut, Virginia, or another state with a comprehensive privacy law, you have the right to know what we hold about you, to have it corrected or deleted, and to opt out of its sale or of targeted advertising. The section below is how you exercise all of it. We do not charge you for asking and we do not treat you differently afterwards.
        - paragraph [ref=e237]: We do not sell personal information, and we do not share it for cross-context behavioural advertising as California defines that term. Where advertising is displayed, declining advertising cookies and the vendor opt-outs above cover it. We do not use sensitive personal information to target advertising, and we do not knowingly process the personal information of anyone under 16 for it.
        - heading "Your rights" [level=2] [ref=e238]
        - paragraph [ref=e239]: Wherever you live, you can ask us to show you what we hold about you, correct it, delete it, or stop using it. You can withdraw consent at any time, and you can object to direct marketing outright.
        - paragraph [ref=e240]: If you are in the EEA or the UK you can also ask us to restrict how we use it, and to send you a copy in a portable form. Nothing here is decided by automated profiling — a person handles these.
        - paragraph [ref=e241]:
          - text: Write to
          - link "info@bananamedianetwork.com" [ref=e242] [cursor=pointer]:
            - /url: mailto:info@bananamedianetwork.com
          - text: . We reply within 30 days and we do not charge for it. We may ask you to confirm who you are before handing over a copy of anything, which protects you rather than obstructs you.
        - paragraph [ref=e243]:
          - text: If you are not satisfied with how we handled it, you can complain to the
          - link "National Privacy Commission of the Philippines" [ref=e244] [cursor=pointer]:
            - /url: https://privacy.gov.ph/?ref=bananamedianetwork.com
          - text: . In the EEA you may complain to your own country's data protection authority instead, and in the UK to the
          - link "Information Commissioner's Office" [ref=e245] [cursor=pointer]:
            - /url: https://ico.org.uk/?ref=bananamedianetwork.com
          - text: .
        - heading "Children" [level=2] [ref=e246]
        - paragraph [ref=e247]: This site is not intended for children under 13, and we do not knowingly collect their information. Where local law sets a higher age for consenting to data processing — 16 in much of the EEA — we apply that age instead. If you believe a child has given us personal information, tell us and we will remove it.
        - heading "Security" [level=2] [ref=e248]
        - paragraph [ref=e249]: The site is served over HTTPS, and access to member and registration data is restricted to people who need it. No system is perfectly secure and we will not pretend otherwise, but if a breach affects you we will notify you and the National Privacy Commission as the law requires.
        - heading "Changes" [level=2] [ref=e250]
        - paragraph [ref=e251]: We will update the date at the top when this policy changes. If a change materially affects how we use your information, we will say so by email or by a notice on the site.
        - generic [ref=e252]:
          - heading "Contact" [level=2] [ref=e253]
          - paragraph [ref=e254]:
            - text: Banana Media NetworkMetro Manila, Philippines
            - link "info@bananamedianetwork.com" [ref=e255] [cursor=pointer]:
              - /url: mailto:info@bananamedianetwork.com
          - paragraph [ref=e256]: Privacy questions and requests go to the same address, and reach the person responsible for data protection here.
  - contentinfo [ref=e257]:
    - generic [ref=e258]:
      - region "Market prices" [ref=e259]:
        - iframe [ref=e262]:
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
                - link "S&P 500 7,024.3 −9.70 (−0.14%)" [ref=f1e21] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FOREXCOM-SPXUSD/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e23]:
                    - generic [ref=f1e26]:
                      - generic [ref=f1e27]: S&P 500
                      - generic "Market open"
                    - generic [ref=f1e28]: 7,024.3
                    - generic [ref=f1e30]:
                      - generic [ref=f1e31]: −9.70
                      - generic [ref=f1e32]: (−0.14%)
                - link "Nasdaq 100 25,802.7 −103.90 (−0.40%)" [ref=f1e33] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FOREXCOM-NSXUSD/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e35]:
                    - generic [ref=f1e38]:
                      - generic [ref=f1e39]: Nasdaq 100
                      - generic "Market open"
                    - generic [ref=f1e40]: 25,802.7
                    - generic [ref=f1e42]:
                      - generic [ref=f1e43]: −103.90
                      - generic [ref=f1e44]: (−0.40%)
                - link "Dow 30 49,042.8 −32.30 (−0.07%)" [ref=f1e45] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FOREXCOM-DJI/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e47]:
                    - generic [ref=f1e50]:
                      - generic [ref=f1e51]: Dow 30
                      - generic "Market open"
                    - generic [ref=f1e52]: 49,042.8
                    - generic [ref=f1e54]:
                      - generic [ref=f1e55]: −32.30
                      - generic [ref=f1e56]: (−0.07%)
                - link "Japan 225 57,943 −228.00 (−0.39%)" [ref=f1e57] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FOREXCOM-JPXJPY/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e59]:
                    - generic [ref=f1e62]:
                      - generic [ref=f1e63]: Japan 225
                      - generic "Market open"
                    - generic [ref=f1e64]: 57,943
                    - generic [ref=f1e66]:
                      - generic [ref=f1e67]: −228.00
                      - generic [ref=f1e68]: (−0.39%)
                - link "Hong Kong 50 22,055 −2.00 (−0.01%)" [ref=f1e69] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FOREXCOM-HKXHKD/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e71]:
                    - generic [ref=f1e74]:
                      - generic [ref=f1e75]: Hong Kong 50
                      - generic "Market open"
                    - generic [ref=f1e76]: 22,055
                    - generic [ref=f1e78]:
                      - generic [ref=f1e79]: −2.00
                      - generic [ref=f1e80]: (−0.01%)
                - link "Australia 200 8,913.0 −56.3 (−0.63%)" [ref=f1e81] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FOREXCOM-AUXAUD/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e83]:
                    - generic [ref=f1e86]:
                      - generic [ref=f1e87]: Australia 200
                      - generic "Market open"
                    - generic [ref=f1e88]: 8,913.0
                    - generic [ref=f1e90]:
                      - generic [ref=f1e91]: −56.3
                      - generic [ref=f1e92]: (−0.63%)
                - link "UK 100 10,783.5 −25.80 (−0.24%)" [ref=f1e93] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FOREXCOM-UKXGBP/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e95]:
                    - generic [ref=f1e98]:
                      - generic [ref=f1e99]: UK 100
                      - generic "Market open"
                    - generic [ref=f1e100]: 10,783.5
                    - generic [ref=f1e102]:
                      - generic [ref=f1e103]: −25.80
                      - generic [ref=f1e104]: (−0.24%)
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
                - link "Gold 3,665.380 −17.67 (−0.48%)" [ref=f1e117] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/TVC-GOLD/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e119]:
                    - generic [ref=f1e122]:
                      - generic [ref=f1e123]: Gold
                      - generic "Market open"
                    - generic [ref=f1e124]: 3,665.380
                    - generic [ref=f1e126]:
                      - generic [ref=f1e127]: −17.67
                      - generic [ref=f1e128]: (−0.48%)
                - link "Silver 42.9610 −0.15 (−0.34%)" [ref=f1e129] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/TVC-SILVER/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e131]:
                    - generic [ref=f1e134]:
                      - generic [ref=f1e135]: Silver
                      - generic "Market open"
                    - generic [ref=f1e136]: "42.9610"
                    - generic [ref=f1e138]:
                      - generic [ref=f1e139]: −0.15
                      - generic [ref=f1e140]: (−0.34%)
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
                - link "Bitcoin 47,122 +249.00 (+0.53%)" [ref=f1e153] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/BITSTAMP-BTCUSD/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e155]:
                    - generic [ref=f1e158]:
                      - generic [ref=f1e159]: Bitcoin
                      - generic "Market open"
                    - generic [ref=f1e160]: 47,122
                    - generic [ref=f1e162]:
                      - generic [ref=f1e163]: "+249.00"
                      - generic [ref=f1e164]: (+0.53%)
                - link "Ethereum 1,454.1 +6.10 (+0.42%)" [ref=f1e165] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/BITSTAMP-ETHUSD/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e167]:
                    - generic [ref=f1e170]:
                      - generic [ref=f1e171]: Ethereum
                      - generic "Market open"
                    - generic [ref=f1e172]: 1,454.1
                    - generic [ref=f1e174]:
                      - generic [ref=f1e175]: "+6.10"
                      - generic [ref=f1e176]: (+0.42%)
                - link "Solana 58.43 +0.44 (+0.76%)" [ref=f1e177] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/BINANCE-SOLUSDT/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e179]:
                    - generic [ref=f1e182]:
                      - generic [ref=f1e183]: Solana
                      - generic "Market open"
                    - generic [ref=f1e184]: "58.43"
                    - generic [ref=f1e186]:
                      - generic [ref=f1e187]: "+0.44"
                      - generic [ref=f1e188]: (+0.76%)
                - link "XRP 0.78150 +0.00140 (+0.18%)" [ref=f1e189] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/BITSTAMP-XRPUSD/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e191]:
                    - generic [ref=f1e194]:
                      - generic [ref=f1e195]: XRP
                      - generic "Market open"
                    - generic [ref=f1e196]: "0.78150"
                    - generic [ref=f1e198]:
                      - generic [ref=f1e199]: "+0.00140"
                      - generic [ref=f1e200]: (+0.18%)
                - link "BNB 443.51 +2.80 (+0.64%)" [ref=f1e201] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/BINANCE-BNBUSDT/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e203]:
                    - generic [ref=f1e206]:
                      - generic [ref=f1e207]: BNB
                      - generic "Market open"
                    - generic [ref=f1e208]: "443.51"
                    - generic [ref=f1e210]:
                      - generic [ref=f1e211]: "+2.80"
                      - generic [ref=f1e212]: (+0.64%)
                - link "Dogecoin 0.04731 +0.00 (+0.87%)" [ref=f1e213] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/COINBASE-DOGEUSD/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e215]:
                    - generic [ref=f1e218]:
                      - generic [ref=f1e219]: Dogecoin
                      - generic "Market open"
                    - generic [ref=f1e220]: "0.04731"
                    - generic [ref=f1e222]:
                      - generic [ref=f1e223]: "+0.00"
                      - generic [ref=f1e224]: (+0.87%)
                - link "Cardano 0.1248 +0.0005 (+0.40%)" [ref=f1e225] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/BINANCE-ADAUSDT/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e227]:
                    - generic [ref=f1e230]:
                      - generic [ref=f1e231]: Cardano
                      - generic "Market open"
                    - generic [ref=f1e232]: "0.1248"
                    - generic [ref=f1e234]:
                      - generic [ref=f1e235]: "+0.0005"
                      - generic [ref=f1e236]: (+0.40%)
                - link "Toncoin 0.7408 −0.0015 (−0.20%)" [ref=f1e237] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/OKX-TONUSDT/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e239]:
                    - generic [ref=f1e242]:
                      - generic [ref=f1e243]: Toncoin
                      - generic "Market open"
                    - generic [ref=f1e244]: "0.7408"
                    - generic [ref=f1e246]:
                      - generic [ref=f1e247]: −0.0015
                      - generic [ref=f1e248]: (−0.20%)
                - link "Chainlink 7.245 +0.07 (+0.95%)" [ref=f1e249] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/BINANCE-LINKUSDT/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e251]:
                    - generic [ref=f1e254]:
                      - generic [ref=f1e255]: Chainlink
                      - generic "Market open"
                    - generic [ref=f1e256]: "7.245"
                    - generic [ref=f1e258]:
                      - generic [ref=f1e259]: "+0.07"
                      - generic [ref=f1e260]: (+0.95%)
                - link "Avalanche 5.634 +0.05 (+0.84%)" [ref=f1e261] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/BINANCE-AVAXUSDT/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e263]:
                    - generic [ref=f1e266]:
                      - generic [ref=f1e267]: Avalanche
                      - generic "Market open"
                    - generic [ref=f1e268]: "5.634"
                    - generic [ref=f1e270]:
                      - generic [ref=f1e271]: "+0.05"
                      - generic [ref=f1e272]: (+0.84%)
                - link "BTC Dominance 55.74 +0.04 (+0.07%)" [ref=f1e273] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/CRYPTOCAP-BTC.D/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e275]:
                    - generic [ref=f1e278]:
                      - generic [ref=f1e279]: BTC Dominance
                      - generic "Market open"
                    - generic [ref=f1e280]: "55.74"
                    - generic [ref=f1e282]:
                      - generic [ref=f1e283]: "+0.04"
                      - generic [ref=f1e284]: (+0.07%)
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
                - link "USD/JPY 161.578 −0.02 (−0.01%)" [ref=f1e298] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FX_IDC-USDJPY/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e300]:
                    - generic [ref=f1e304]:
                      - generic [ref=f1e305]: USD/JPY
                      - generic "Market open"
                    - generic [ref=f1e306]: "161.578"
                    - generic [ref=f1e308]:
                      - generic [ref=f1e309]: −0.02
                      - generic [ref=f1e310]: (−0.01%)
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
                - link "USD/THB 34.010 +0.14 (+0.42%)" [ref=f1e337] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FX_IDC-USDTHB/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e339]:
                    - generic [ref=f1e343]:
                      - generic [ref=f1e344]: USD/THB
                      - generic "Market open"
                    - generic [ref=f1e345]: "34.010"
                    - generic [ref=f1e347]:
                      - generic [ref=f1e348]: "+0.14"
                      - generic [ref=f1e349]: (+0.42%)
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
                - link "USD/KRW 1,332.68 +3.89 (+0.29%)" [ref=f1e363] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FX_IDC-USDKRW/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e365]:
                    - generic [ref=f1e369]:
                      - generic [ref=f1e370]: USD/KRW
                      - generic "Market open"
                    - generic [ref=f1e371]: 1,332.68
                    - generic [ref=f1e373]:
                      - generic [ref=f1e374]: "+3.89"
                      - generic [ref=f1e375]: (+0.29%)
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
                - link "S&P 500 7,024.3 −9.70 (−0.14%)" [ref=f1e390] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FOREXCOM-SPXUSD/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e392]:
                    - generic [ref=f1e395]:
                      - generic [ref=f1e396]: S&P 500
                      - generic "Market open"
                    - generic [ref=f1e397]: 7,024.3
                    - generic [ref=f1e399]:
                      - generic [ref=f1e400]: −9.70
                      - generic [ref=f1e401]: (−0.14%)
                - link "Nasdaq 100 25,802.7 −103.90 (−0.40%)" [ref=f1e402] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FOREXCOM-NSXUSD/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e404]:
                    - generic [ref=f1e407]:
                      - generic [ref=f1e408]: Nasdaq 100
                      - generic "Market open"
                    - generic [ref=f1e409]: 25,802.7
                    - generic [ref=f1e411]:
                      - generic [ref=f1e412]: −103.90
                      - generic [ref=f1e413]: (−0.40%)
                - link "Dow 30 49,042.8 −32.30 (−0.07%)" [ref=f1e414] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FOREXCOM-DJI/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e416]:
                    - generic [ref=f1e419]:
                      - generic [ref=f1e420]: Dow 30
                      - generic "Market open"
                    - generic [ref=f1e421]: 49,042.8
                    - generic [ref=f1e423]:
                      - generic [ref=f1e424]: −32.30
                      - generic [ref=f1e425]: (−0.07%)
                - link "Japan 225 57,943 −228.00 (−0.39%)" [ref=f1e426] [cursor=pointer]:
                  - /url: https://www.tradingview.com/symbols/FOREXCOM-JPXJPY/?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape
                  - generic [ref=f1e428]:
                    - generic [ref=f1e431]:
                      - generic [ref=f1e432]: Japan 225
                      - generic "Market open"
                    - generic [ref=f1e433]: 57,943
                    - generic [ref=f1e435]:
                      - generic [ref=f1e436]: −228.00
                      - generic [ref=f1e437]: (−0.39%)
            - generic [ref=f1e438]:
              - link "Visit TradingView — financial charting platform and trading community":
                - /url: https://www.tradingview.com?utm_source=bananamedianetwork.com&utm_medium=widget&utm_campaign=ticker-tape-logo
      - generic [ref=e263]:
        - generic [ref=e264]:
          - link "Banana Media Network" [ref=e265] [cursor=pointer]:
            - /url: https://bananamedianetwork.com
            - generic [ref=e266]:
              - text: BANANA
              - generic [ref=e267]: MEDIA NETWORK
          - paragraph [ref=e268]: Southeast Asia’s leading independent tech news network in the Philippines. Peel Beyond the Surface. Question Everything.
          - generic [ref=e269]:
            - link "X" [ref=e270] [cursor=pointer]:
              - /url: https://x.com/BananaMediaNet
            - link "Facebook" [ref=e273] [cursor=pointer]:
              - /url: https://www.facebook.com/BananaMediaNetwork
            - link "Instagram" [ref=e276] [cursor=pointer]:
              - /url: https://www.instagram.com/bananamedianetwork
            - link "LinkedIn" [ref=e279] [cursor=pointer]:
              - /url: https://www.linkedin.com/company/banana-media-network
            - link "YouTube" [ref=e282] [cursor=pointer]:
              - /url: https://www.youtube.com/@bananamedianetwork
            - link "TikTok" [ref=e285] [cursor=pointer]:
              - /url: https://www.tiktok.com/@bananamedianetwork
        - navigation "Read" [ref=e288]:
          - heading "Read" [level=2] [ref=e289]
          - list [ref=e290]:
            - listitem [ref=e291]:
              - link "Latest" [ref=e292] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/
            - listitem [ref=e293]:
              - link "Archive" [ref=e294] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/archive/
            - listitem [ref=e295]:
              - link "Search" [ref=e296] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/search/
            - listitem [ref=e297]:
              - link "Op-Ed" [ref=e298] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/tag/opinion/
            - listitem [ref=e299]:
              - link "Podcast" [ref=e300] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/podcast/
            - listitem [ref=e301]:
              - link "Press releases" [ref=e302] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/press-releases/
            - listitem [ref=e303]:
              - link "RSS Feed" [ref=e304] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/rss/
        - navigation "Events" [ref=e306]:
          - heading "Events" [level=2] [ref=e307]
          - list [ref=e308]:
            - listitem [ref=e309]:
              - link "Upcoming events" [ref=e310] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/events/
            - listitem [ref=e311]:
              - link "Community events" [ref=e312] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/events/community/
            - listitem [ref=e313]:
              - link "Host an event" [ref=e314] [cursor=pointer]:
                - /url: /portal/events/new
        - navigation "Community" [ref=e315]:
          - heading "Community" [level=2] [ref=e316]
          - list [ref=e317]:
            - listitem [ref=e318]:
              - link "Builders" [ref=e319] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/builders/
            - listitem [ref=e320]:
              - link "Submit a build" [ref=e321] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/portal/builds/new
            - listitem [ref=e322]:
              - link "Jobs" [ref=e323] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/jobs/
            - listitem [ref=e324]:
              - link "Post a job" [ref=e325] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/portal/jobs/new
            - listitem [ref=e326]:
              - link "BMN Space" [ref=e327] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/space/
        - navigation "For Business" [ref=e328]:
          - heading "For Business" [level=2] [ref=e329]
          - list [ref=e330]:
            - listitem [ref=e331]:
              - link "Advertise" [ref=e332] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/advertise/
            - listitem [ref=e333]:
              - link "Solutions" [ref=e334] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/solutions/
            - listitem [ref=e335]:
              - link "Partners" [ref=e336] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/partners/
            - listitem [ref=e337]:
              - link "Contact" [ref=e338] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/contact-us/
        - navigation "Company" [ref=e339]:
          - heading "Company" [level=2] [ref=e340]
          - list [ref=e341]:
            - listitem [ref=e342]:
              - link "About" [ref=e343] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/about/
            - listitem [ref=e344]:
              - link "Help & FAQ" [ref=e345] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/faq/
            - listitem [ref=e346]:
              - link "Cookie settings" [ref=e347] [cursor=pointer]:
                - /url: "#cookie-settings"
        - navigation "Trust" [ref=e348]:
          - heading "Trust" [level=2] [ref=e349]
          - list [ref=e350]:
            - listitem [ref=e351]:
              - link "Editorial policy" [ref=e352] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/editorial-policy/
            - listitem [ref=e353]:
              - link "Corrections" [ref=e354] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/corrections/
            - listitem [ref=e355]:
              - link "Privacy" [ref=e356] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/privacy-policy/
            - listitem [ref=e357]:
              - link "Terms" [ref=e358] [cursor=pointer]:
                - /url: https://bananamedianetwork.com/terms/
      - generic [ref=e359]:
        - generic [ref=e360]: © 2026 Banana Media Network. All rights reserved.
        - generic [ref=e361]:
          - text: Metro Manila, PH ·
          - link "info@bananamedianetwork.com" [ref=e362] [cursor=pointer]:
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