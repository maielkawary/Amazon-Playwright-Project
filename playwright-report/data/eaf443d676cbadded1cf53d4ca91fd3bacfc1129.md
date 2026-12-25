# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: specs\region.spec.ts >> ChangeRegion ArrowDown Cancel
- Location: tests\specs\region.spec.ts:21:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByTestId('icp-cancel-button')

```

# Page snapshot

```yaml
- generic [ref=f4e2]:
  - navigation "Shortcuts menu" [ref=f4e3]:
    - heading "Skip to" [level=2] [ref=f4e4]
    - list "Skip to" [ref=f4e5]:
      - listitem [ref=f4e6]:
        - link "main content" [ref=f4e7] [cursor=pointer]:
          - /url: "#skippedLink"
          - text: Main content
    - separator [aria-hidden] [ref=f4e8]
    - heading "Keyboard shortcuts" [level=2] [ref=f4e9]
    - list "Keyboard shortcuts" [ref=f4e10]:
      - listitem [ref=f4e11]:
        - link "Search, ALT, forward slash" [ref=f4e12] [cursor=pointer]:
          - /url: javascript:void(0)
          - generic [aria-hidden] [ref=f4e13]:
            - generic [ref=f4e14]: Search
            - generic [ref=f4e15]:
              - generic [ref=f4e16]: ALT
              - generic [ref=f4e17]: +
              - generic [ref=f4e18]: /
      - listitem [ref=f4e19]:
        - link "Cart, shift, ALT, c" [ref=f4e20] [cursor=pointer]:
          - /url: javascript:void(0)
          - generic [aria-hidden] [ref=f4e21]:
            - generic [ref=f4e22]: Cart
            - generic [ref=f4e23]:
              - generic [ref=f4e24]: shift
              - generic [ref=f4e25]: +
              - generic [ref=f4e26]: ALT
              - generic [ref=f4e27]: +
              - generic [ref=f4e28]: C
      - listitem [ref=f4e29]:
        - link "Home, shift, ALT, h" [ref=f4e30] [cursor=pointer]:
          - /url: javascript:void(0)
          - generic [aria-hidden] [ref=f4e31]:
            - generic [ref=f4e32]: Home
            - generic [ref=f4e33]:
              - generic [ref=f4e34]: shift
              - generic [ref=f4e35]: +
              - generic [ref=f4e36]: ALT
              - generic [ref=f4e37]: +
              - generic [ref=f4e38]: H
      - listitem [ref=f4e39]:
        - link "Your orders, shift, ALT, o" [ref=f4e40] [cursor=pointer]:
          - /url: javascript:void(0)
          - generic [aria-hidden] [ref=f4e41]:
            - generic [ref=f4e42]: Orders
            - generic [ref=f4e43]:
              - generic [ref=f4e44]: shift
              - generic [ref=f4e45]: +
              - generic [ref=f4e46]: ALT
              - generic [ref=f4e47]: +
              - generic [ref=f4e48]: O
      - listitem [ref=f4e49]:
        - button "Show/hide shortcuts, shift, ALT, z" [ref=f4e50] [cursor=pointer]:
          - generic [aria-hidden] [ref=f4e51]:
            - generic [ref=f4e52]: Show/Hide shortcuts
            - generic [ref=f4e53]:
              - generic [ref=f4e54]: shift
              - generic [ref=f4e55]: +
              - generic [ref=f4e56]: ALT
              - generic [ref=f4e57]: +
              - generic [ref=f4e58]: Z
    - generic [ref=f4e59]: To move between items, use your keyboard's up or down arrows.
  - banner [ref=f4e65]:
    - navigation "Primary" [ref=f4e66]:
      - generic [ref=f4e67]:
        - generic [ref=f4e68]:
          - link "Amazon.eg" [ref=f4e70] [cursor=pointer]:
            - /url: /-/en/ref=nav_logo
            - generic: .eg
          - button "Delivering to New Cairo... Update location" [ref=f4e73] [cursor=pointer]:
            - generic [ref=f4e75]:
              - generic [ref=f4e76]: Delivering to New Cairo...
              - generic [ref=f4e77]: Update location
        - search [ref=f4e80]:
          - generic [ref=f4e83]:
            - generic [ref=f4e84]: All
            - combobox [ref=f4e87] [cursor=pointer]:
              - option "All Categories" [selected]
              - option "Amazon Bazaar"
              - option "Amazon Devices"
              - option "Amazon Fashion"
              - option "Amazon Global Store"
              - option "Amazon Now"
              - option "Amazon Resale"
              - option "Arts, Crafts & Sewing"
              - option "Audible Audiobooks"
              - option "Automotive Parts & Accessories"
              - option "Baby"
              - option "Beauty & Personal Care"
              - option "Books"
              - option "Electronics"
              - option "Gift Cards"
              - option "Grocery & Gourmet Food"
              - option "Health, Household & Baby Care"
              - option "Home & Garden"
              - option "Home Related"
              - option "Industrial & Scientific"
              - option "Musical Instruments"
              - option "Office Products"
              - option "Pet Supplies"
              - option "Software"
              - option "Sports"
              - option "Subscribe & Save"
              - option "Tools & Home Improvement"
              - option "Toys & Games"
              - option "Video Games"
          - searchbox "Search Amazon.eg" [ref=f4e90]
          - generic "Go" [ref=f4e93] [cursor=pointer]:
            - button "Go" [ref=f4e94]
        - generic [ref=f4e96]:
          - generic [ref=f4e97]:
            - link "Choose a language for shopping in Amazon Egypt. The current selection is English (EN)." [ref=f4e98] [cursor=pointer]:
              - /url: /-/en/customer-preferences/edit?ie=UTF8&preferencesReturnUrl=%2F&ref_=topnav_lang
              - generic [ref=f4e101]:
                - img "Egypt" [ref=f4e102]
                - generic [ref=f4e103]: EN
            - button "Expand to Change Language or Country" [ref=f4e104] [cursor=pointer]
          - generic [ref=f4e105]:
            - link "Hello, sign in Account & Lists" [ref=f4e106] [cursor=pointer]:
              - /url: https://www.amazon.eg/-/en/ap/signin?openid.return_to=https%3A%2F%2Fwww.amazon.eg%2Fcustomer-preferences%2Fcountry%3Fref_%3Dnav_ya_signin%26preferencesReturnUrl%3D%2F&openid.identity=http%3A%2F%2Fspecs.openid.net%2Fauth%2F2.0%2Fidentifier_select&openid.assoc_handle=egflex&openid.mode=checkid_setup&openid.claimed_id=http%3A%2F%2Fspecs.openid.net%2Fauth%2F2.0%2Fidentifier_select&openid.ns=http%3A%2F%2Fspecs.openid.net%2Fauth%2F2.0
              - generic [ref=f4e107]: Hello, sign in
              - generic [ref=f4e109]: Account & Lists
            - button "Expand Account and Lists" [ref=f4e110] [cursor=pointer]
          - link "Orders" [ref=f4e111] [cursor=pointer]:
            - /url: /-/en/gp/css/order-history?ref_=nav_orders_first
          - link "0 items in cart" [ref=f4e114] [cursor=pointer]:
            - /url: /-/en/gp/cart/view.html?ref_=nav_cart
            - generic [aria-hidden] [ref=f4e116]: "0"
            - generic [aria-hidden] [ref=f4e119]: Cart
      - generic [ref=f4e120]:
        - button "Open All Categories Menu" [ref=f4e122] [cursor=pointer]:
          - generic [ref=f4e124]: All
        - list [ref=f4e128]:
          - listitem [ref=f4e129]:
            - link "Amazon Now" [ref=f4e131] [cursor=pointer]:
              - /url: /-/en/tez/browse?qcbrand=sAuWWBROaG&ref_=nav_cs_yalla
          - listitem [ref=f4e132]:
            - link "Today's Deals" [ref=f4e134] [cursor=pointer]:
              - /url: /-/en/deals?ref_=nav_cs_gb
          - listitem [ref=f4e135]:
            - link "Coupons" [ref=f4e137] [cursor=pointer]:
              - /url: /-/en/coupons?ref_=nav_cs_coupons
          - listitem [ref=f4e138]:
            - link "Mobile Phones" [ref=f4e140] [cursor=pointer]:
              - /url: /-/en/%D9%85%D9%88%D8%A8%D8%A7%D9%8A%D9%84%D8%A7%D8%AA/b/?ie=UTF8&node=21832883031&ref_=nav_cs_mobiles
          - listitem [ref=f4e141]:
            - link "Electronics" [ref=f4e143] [cursor=pointer]:
              - /url: /-/en/%D8%A5%D9%84%D9%83%D8%AA%D8%B1%D9%88%D9%86%D9%8A%D8%A7%D8%AA/b/?ie=UTF8&node=18018102031&ref_=nav_cs_electronics
          - listitem [ref=f4e144]:
            - link "Grocery" [ref=f4e146] [cursor=pointer]:
              - /url: /-/en/gp/browse.html?node=26082334031&ref_=nav_cs_supermarket
          - listitem [ref=f4e147]:
            - generic [ref=f4e148]:
              - link "Prime" [ref=f4e149] [cursor=pointer]:
                - /url: /-/en/prime?ref_=nav_cs_primelink_nonmember
              - button "Prime Details" [ref=f4e150] [cursor=pointer]
          - listitem [ref=f4e151]:
            - link "Home" [ref=f4e153] [cursor=pointer]:
              - /url: /-/en/%D8%A7%D9%84%D9%85%D9%86%D8%B2%D9%84-%D9%88%D8%A7%D9%84%D9%85%D8%B7%D8%A8%D8%AE/b/?ie=UTF8&node=18021933031&ref_=nav_cs_home
          - listitem [ref=f4e154]:
            - link "Fashion" [ref=f4e156] [cursor=pointer]:
              - /url: /-/en/%D9%85%D9%88%D8%B6%D8%A9/b/?ie=UTF8&node=18018165031&ref_=nav_cs_fashion
          - listitem [ref=f4e157]:
            - link "Appliances" [ref=f4e159] [cursor=pointer]:
              - /url: /-/en/%D8%A7%D9%84%D8%A3%D8%AC%D9%87%D8%B2%D8%A9-%D8%A7%D9%84%D9%85%D9%86%D8%B2%D9%84%D9%8A%D8%A9/b/?ie=UTF8&node=21863792031&ref_=nav_cs_appliances
          - listitem [ref=f4e160]:
            - link "Help" [ref=f4e162] [cursor=pointer]:
              - /url: /-/en/gp/help/customer/display.html?nodeId=508510&ref_=nav_cs_help
          - listitem [ref=f4e163]:
            - link "Gift Cards" [ref=f4e165] [cursor=pointer]:
              - /url: /-/en/gp/browse.html?node=18019080031&ref_=nav_cs_gc
          - listitem [ref=f4e166]:
            - link "Prime Video" [ref=f4e168] [cursor=pointer]:
              - /url: /gp/video/ssoredirect/?pvp=/ref%3Ddvm_crs_nav_eg_xs_dk_disc?ref_=nav_cs_prime_video
          - listitem [ref=f4e169]:
            - link "Sell" [ref=f4e171] [cursor=pointer]:
              - /url: /-/en/gp/browse.html?node=86421114031&ld=AZEGSOA_pcdisc_C&ref_=nav_cs_sell
          - listitem [ref=f4e172]:
            - link "Subscribe and Save" [ref=f4e174] [cursor=pointer]:
              - /url: /-/en/auto-deliveries/landing?ref_=nav_cs_sns
          - listitem [ref=f4e175]:
            - link "Perfumes" [ref=f4e177] [cursor=pointer]:
              - /url: /-/en/%D8%B9%D8%B7%D9%88%D8%B1/b/?ie=UTF8&node=21826026031&ref_=nav_cs_perfumes
          - listitem [ref=f4e178]:
            - link "Toys & Games" [ref=f4e180] [cursor=pointer]:
              - /url: /-/en/%D8%AF%D9%85%D9%89-%D9%88%D8%A3%D9%84%D8%B9%D8%A7%D8%A8/b/?ie=UTF8&node=18022503031&ref_=nav_cs_toys
          - listitem [ref=f4e181]:
            - link "Same-Day Delivery" [ref=f4e183] [cursor=pointer]:
              - /url: /-/en/fmc/ssd-storefront?speed=SSD&ref_=nav_cs_SSD_nav_storefront
          - listitem [ref=f4e184]:
            - link "Video Games" [ref=f4e186] [cursor=pointer]:
              - /url: /-/en/%D8%A3%D9%84%D8%B9%D8%A7%D8%A8-%D8%A7%D9%84%D9%81%D9%8A%D8%AF%D9%8A%D9%88/b/?ie=UTF8&node=18022560031&ref_=nav_cs_videogames
          - listitem [ref=f4e187]:
            - link "Your amazon.eg" [ref=f4e189] [cursor=pointer]:
              - /url: /-/en/gp/yourstore/home?ref_=nav_cs_ys
        - link "swm-en" [ref=f4e193] [cursor=pointer]:
          - /url: /-/en/l/214178193031/?_encoding=UTF8&ref_=nav_swm_swm-en&pf_rd_p=1ae3484d-d18a-4bc9-aedd-fbb82f62341c&pf_rd_s=nav-sitewide-msg&pf_rd_t=4201&pf_rd_i=navbar-4201&pf_rd_m=ARBP9OOSHTCHU&pf_rd_r=01BBXQM7PYCVJPZC4CBK
          - img "swm-en" [ref=f4e194]
      - dialog [ref=f4e195]
  - generic [ref=f4e201]:
    - heading "Website (Country/Region)" [level=3] [ref=f4e203]
    - generic [ref=f4e204]:
      - generic [ref=f4e206]:
        - generic [ref=f4e207]: "Select your preferred country/region website:"
        - paragraph [ref=f4e210]:
          - generic [ref=f4e211]:
            - combobox [active] [ref=f4e212]:
              - option "Australia"
              - option "Belgium (Belgique)"
              - option "Brazil (Brasil)"
              - option "Canada"
              - option "China (中国)"
              - option "Egypt (مصر)"
              - option "France" [selected]
              - option "Germany (Deutschland)"
              - option "India"
              - option "Ireland"
              - option "Italy (Italia)"
              - option "Japan (日本)"
              - option "Mexico (México)"
              - option "Netherlands (Nederland)"
              - option "Poland (Polska)"
              - option "Saudi Arabia (المملكة العربية السعودية)"
              - option "Singapore"
              - option "South Africa"
              - option "Spain (España)"
              - option "Sweden (Sverige)"
              - option "Turkey (Türkiye)"
              - option "United Arab Emirates"
              - option "United Kingdom"
              - option "United States"
            - generic [aria-hidden] [ref=f4e215] [cursor=pointer]: France
        - generic [ref=f4e217]: "NOTE: A new country/region website selection will open in a new tab."
      - generic [ref=f4e220]:
        - generic [ref=f4e221]: Changing country/region website
        - generic [ref=f4e222]: Changing the country/region you shop from may affect factors including price, shipping options and product availability.
    - generic [ref=f4e226]:
      - link [ref=f4e229] [cursor=pointer]:
        - /url: /
        - button "Cancel" [ref=f4e230]
      - link [ref=f4e233] [cursor=pointer]:
        - /url: https://www.amazon.fr/?ref_=icp_country_from_eg
        - button "Go to website" [ref=f4e234]
  - complementary "Your recently viewed items and featured recommendations" [ref=f4e235]:
    - generic [ref=f4e243]:
      - heading "See personalized recommendations" [level=2] [ref=f4e244]
      - link "Sign in" [ref=f4e247] [cursor=pointer]:
        - /url: https://www.amazon.eg/ap/signin?openid.mode=checkid_setup&openid.ns=http%3A%2F%2Fspecs.openid.net%2Fauth%2F2.0&openid.return_to=https%3A%2F%2Fwww.amazon.eg%2Fref%3Drhf_sign_in&openid.assoc_handle=egflex&openid.pape.max_auth_age=0
      - generic [ref=f4e248]:
        - text: New customer?
        - link "Start here." [ref=f4e249] [cursor=pointer]:
          - /url: https://www.amazon.eg/ap/register?openid.mode=checkid_setup&openid.ns=http%3A%2F%2Fspecs.openid.net%2Fauth%2F2.0&openid.return_to=https%3A%2F%2Fwww.amazon.eg%2Fref%3Drhf_sign_in&openid.assoc_handle=egflex
  - contentinfo [ref=f4e250]:
    - button "Back to top" [ref=f4e251] [cursor=pointer]
    - generic [ref=f4e253]:
      - generic [ref=f4e254]:
        - heading "Get to Know Us" [level=2] [ref=f4e255]
        - list [ref=f4e256]:
          - listitem [ref=f4e257]:
            - link "About Amazon" [ref=f4e258] [cursor=pointer]:
              - /url: /-/en/b?node=22624915031
          - listitem [ref=f4e259]:
            - link "Careers" [ref=f4e260] [cursor=pointer]:
              - /url: http://amazon.jobs
          - listitem [ref=f4e261]:
            - link "Amazon Science" [ref=f4e262] [cursor=pointer]:
              - /url: https://www.amazon.science
      - generic [ref=f4e264]:
        - heading "Shop with Us" [level=2] [ref=f4e265]
        - list [ref=f4e266]:
          - listitem [ref=f4e267]:
            - link "Your Account" [ref=f4e268] [cursor=pointer]:
              - /url: https://www.amazon.eg/-/en/gp/css/homepage.html?ref_=footer_ya
          - listitem [ref=f4e269]:
            - link "Your Orders" [ref=f4e270] [cursor=pointer]:
              - /url: https://www.amazon.eg/-/en/gp/css/order-history?ref_=footer_yo
          - listitem [ref=f4e271]:
            - link "Your Addresses" [ref=f4e272] [cursor=pointer]:
              - /url: https://www.amazon.eg/-/en/a/addresses?ref_=footer_yad
          - listitem [ref=f4e273]:
            - link "Your Lists" [ref=f4e274] [cursor=pointer]:
              - /url: /-/en/gp/registry/wishlist?requiresSignIn=1&ref_=footer_wl
      - generic [ref=f4e276]:
        - heading "Make Money with Us" [level=2] [ref=f4e277]
        - list [ref=f4e278]:
          - listitem [ref=f4e279]:
            - link "Protect and build your brand" [ref=f4e280] [cursor=pointer]:
              - /url: https://brandservices.amazon.eg/?ref=AOEGABRLGNRFOOT&ld=AOEGABRLGNRFOOT
          - listitem [ref=f4e281]:
            - link "Advertise Your Products" [ref=f4e282] [cursor=pointer]:
              - /url: https://advertising.amazon.eg/?ref=footer_advtsing_eg
          - listitem [ref=f4e283]:
            - link "Sell on Amazon" [ref=f4e284] [cursor=pointer]:
              - /url: https://sell.amazon.eg/beginners-guide.html?lang=en-US&ref_=AZEGSOA_footer_sell_EN&ld=AZEGSOA_footer_sell_EN
          - listitem [ref=f4e285]:
            - link "Fulfillment by Amazon" [ref=f4e286] [cursor=pointer]:
              - /url: https://sell.amazon.eg/fulfillment-by-amazon.html?lang=en-US&ref_=AZEGSOA_footer_FBA_EN&ld=AZEGSOA_footer_FBA_EN
          - listitem [ref=f4e287]:
            - link "Supply to Amazon" [ref=f4e288] [cursor=pointer]:
              - /url: https://supply.amazon.com/?ref_=footer_sta&lang=en-AE
      - generic [ref=f4e290]:
        - heading "Let Us Help You" [level=2] [ref=f4e291]
        - list [ref=f4e292]:
          - listitem [ref=f4e293]:
            - link "Help" [ref=f4e294] [cursor=pointer]:
              - /url: /-/en/gp/help/customer/display.html?nodeId=508510
          - listitem [ref=f4e295]:
            - link "Shipping & Delivery" [ref=f4e296] [cursor=pointer]:
              - /url: /-/en/gp/help/customer/display.html?nodeId=201910060&ref_=footer_shiprates
          - listitem [ref=f4e297]:
            - link "Returns & Replacements" [ref=f4e298] [cursor=pointer]:
              - /url: /-/en/spr/returns
          - listitem [ref=f4e299]:
            - link "Recalls and Product Safety Alerts" [ref=f4e300] [cursor=pointer]:
              - /url: https://www.amazon.eg/-/en/your-product-safety-alerts?ref_=footer_bsx_ypsa
          - listitem [ref=f4e301]:
            - link "Amazon App Download" [ref=f4e302] [cursor=pointer]:
              - /url: /-/en/b?node=22624924031
    - generic [ref=f4e304]:
      - link "Amazon Egypt Home" [ref=f4e307] [cursor=pointer]:
        - /url: /-/en/?ref_=footer_logo
      - generic [ref=f4e310]:
        - generic [ref=f4e311]:
          - link "Choose a language for shopping. Current selection is English." [ref=f4e312] [cursor=pointer]:
            - /url: /-/en/customer-preferences/edit?ie=UTF8&preferencesReturnUrl=%2F&ref_=footer_lang
            - generic [ref=f4e314]: English
          - button "Expand to Change Language or Country" [ref=f4e315] [cursor=pointer]
        - button "Choose a country/region for shopping. The current selection is Egypt." [ref=f4e317] [cursor=pointer]:
          - generic [ref=f4e319]: Egypt
    - generic "More on Amazon" [ref=f4e320]:
      - generic "More on Amazon" [ref=f4e321]:
        - list [ref=f4e322]:
          - listitem [ref=f4e323]:
            - link [ref=f4e324] [cursor=pointer]:
              - /url: https://advertising.amazon.com/?ref=footer_advtsing_2_eg
              - paragraph [ref=f4e325]: Amazon Advertising
              - generic [ref=f4e326]: Find, attract, andengage customers
          - listitem [ref=f4e327]:
            - link "Sell on Amazon Start Selling Online Today!" [ref=f4e328] [cursor=pointer]:
              - /url: https://sell.amazon.eg/?lang=en-US&ref_=AZEGSOA_footer_affiliate_EN&ld=AZEGSOA_footer_affiliate_EN
              - paragraph [ref=f4e329]: Sell on Amazon
              - generic [ref=f4e330]: Start Selling Online Today!
          - listitem [ref=f4e331]:
            - link [ref=f4e332] [cursor=pointer]:
              - /url: https://aws.amazon.com/what-is-cloud-computing/?sc_channel=EL&sc_campaign=AE_amazonfooter
              - paragraph [ref=f4e333]: Amazon Web Services
              - generic [ref=f4e334]: Scalable CloudComputing Services
          - listitem [ref=f4e335]:
            - link [ref=f4e336] [cursor=pointer]:
              - /url: https://www.goodreads.com/
              - paragraph [ref=f4e337]: Goodreads
              - generic [ref=f4e338]: Book reviews& recommendations
          - listitem [ref=f4e339]:
            - link [ref=f4e340] [cursor=pointer]:
              - /url: https://www.audible.com/
              - paragraph [ref=f4e341]: Audible
              - generic [ref=f4e342]: DownloadAudio Books
          - listitem [ref=f4e343]:
            - link [ref=f4e344] [cursor=pointer]:
              - /url: https://www.imdb.com/
              - paragraph [ref=f4e345]: IMDb
              - generic [ref=f4e346]: Movies, TV& Celebrities
          - listitem [ref=f4e347]:
            - link [ref=f4e348] [cursor=pointer]:
              - /url: http://www.alexa.com/
              - paragraph [ref=f4e349]: Alexa
              - generic [ref=f4e350]: Actionable Analyticsfor the Web
          - listitem [ref=f4e351]:
            - link [ref=f4e352] [cursor=pointer]:
              - /url: http://www.shopbop.com/welcome
              - paragraph [ref=f4e353]: Shopbop
              - generic [ref=f4e354]: DesignerFashion Brands
    - generic [ref=f4e355]:
      - list [ref=f4e356]:
        - listitem [ref=f4e357]:
          - link "Conditions of Use & Sale" [ref=f4e358] [cursor=pointer]:
            - /url: /-/en/gp/help/customer/display.html?nodeId=201909000&ref_=footer_cou
        - listitem [ref=f4e359]:
          - link "Privacy Notice" [ref=f4e360] [cursor=pointer]:
            - /url: /-/en/gp/help/customer/display.html?nodeId=201909010&ref_=footer_privacy
        - listitem [ref=f4e361]:
          - link "Interest-Based Ads" [ref=f4e362] [cursor=pointer]:
            - /url: /-/en/gp/help/customer/display.html?nodeId=202075050&ref_=footer_ads
      - generic [ref=f4e363]: ©1996–2026, Amazon.com, Inc. or its affiliates
  - iframe [ref=f4e365]:
    - iframe [ref=f5e2]
```

# Test source

```ts
  1  | import {expect, type Locator, type Page} from '@playwright/test';
  2  | 
  3  | export class HomePageNavBar {
  4  | //====================================locators=========================================
  5  | readonly page: Page;
  6  | readonly submitButton: Locator;
  7  | readonly cancelButton: Locator;
  8  | readonly languageAR_radioButton: Locator;
  9  | readonly languageEN_radioButton: Locator;
  10 | readonly performanceIconNavBar: Locator;
  11 | readonly allButtonMenu: Locator;
  12 | readonly closeMenuButton: Locator;
  13 | readonly languageInAllMenu: Locator;
  14 | readonly arrowDownLanguageOption: Locator;
  15 | readonly arabicOptionFromArrowDown: Locator;
  16 | readonly englishOptionFromArrowDown: Locator;
  17 | readonly changeCountryRegionButton: Locator;
  18 | readonly changeCountryDropdownList: Locator;
  19 | readonly countryFranceOption: Locator;
  20 | 
  21 | //====================================variables=========================================
  22 | readonly AR: string = 'AR';
  23 | readonly EN: string = 'EN';
  24 | readonly Egypt: string = 'Egypt';
  25 | readonly France: string = 'France';
  26 | readonly USA: string = 'United States';
  27 | readonly eg: string = 'eg';
  28 | readonly fr: string = 'fr';
  29 | //====================================constructor=======================================
  30 | constructor(page: Page) {
  31 |     this.page = page;
  32 |     this.submitButton = this.page.getByTestId("icp-save-button");
  33 |     this.cancelButton = this.page.getByTestId("icp-cancel-button");
  34 |     this.languageAR_radioButton = this.page.getByTestId("icp-lop-section").locator('span:has-text("AR")').first();
  35 |     this.languageEN_radioButton = this.page.getByTestId("icp-lop-section").locator('span:has-text("EN")').first();
  36 |     //this.languageAR_radioButton = this.page.locator("#international-customer-select-preferences-form").locator('label:has-text("AR")');
  37 |     //this.languageEN_radioButton = this.page.locator("#international-customer-select-preferences-form").locator('label:has-text("EN")');
  38 |     this.performanceIconNavBar = this.page.locator("#nav-tools").locator('#icp-nav-flyout');
  39 |     this.allButtonMenu = this.page.locator("#nav-main").locator('#nav-hamburger-menu');
  40 |     this.closeMenuButton = this.page.getByRole('button', { name: 'Close Menu' }).first();
  41 |     this.languageInAllMenu = this.page.locator("a#hmenu-icp-language").first();
  42 |     this.arrowDownLanguageOption = this.page.locator("#icp-nav-flyout").getByRole('button', {name: 'Expand to Change Language or Country'}).first();
  43 |     this.arabicOptionFromArrowDown = this.page.getByRole('link', { name: 'العربية - AR' });
  44 |     this.englishOptionFromArrowDown = this.page.getByRole('link', { name: 'English - EN' });
  45 |     this.changeCountryRegionButton = this.page.getByRole('link', { name: 'Change country/region' });
  46 |     this.changeCountryDropdownList = this.page.locator("#icp-dropdown-selected-item-prompt");
  47 |     this.countryFranceOption = this.page.getByRole('option', { name: 'France' });
  48 | }
  49 | //====================================methods=========================================
  50 | //------------------------------------Actions-----------------------------------------
  51 | async changeLanguageTo(language: string, submit: boolean = true) {
  52 |     await this.page.waitForLoadState('domcontentloaded');
  53 |     if (language === this.AR) {
  54 |         await this.languageAR_radioButton.click();
  55 |     } else if (language === this.EN) {
  56 |         await this.languageEN_radioButton.click();
  57 |     }
  58 |     if (submit) {
  59 |         await this.submitButton.click();
  60 |     } else {
  61 |         await this.cancelButton.click();
  62 |     }
  63 |     await this.page.waitForLoadState('domcontentloaded');
  64 | }
  65 | 
  66 | async changeCountyTo(country: string, submit: boolean = true) {
  67 |     await this.changeCountryRegionButton.click();
  68 |     await this.changeCountryDropdownList.click();
  69 |     await this.page.getByRole('option', { name: `${country}` }).click();
  70 |     if (submit) {
  71 |         await this.submitButton.click();
  72 |     } else {
> 73 |         await this.cancelButton.click();
     |                                 ^ Error: locator.click: Test timeout of 30000ms exceeded.
  74 |     }
  75 | }
  76 | 
  77 | 
  78 | //------------------------------------Assertions--------------------------------------
  79 | async checkLanguageInNavBar(expectedLanguage: string) {
  80 |     await expect(this.performanceIconNavBar).toContainText(expectedLanguage);       
  81 | }
  82 | async checkCountryInNavBar(expectedCountry: string, [newPage]: Page[] = []) {
  83 |     //just copied from chatgpt///////////////////////////
  84 |   [newPage] = await Promise.all([
  85 |     this.page.waitForEvent('popup'),
  86 |     this.page.getByRole('button', { name: 'Go to website' }).click()
  87 |     ]);
  88 |   /////////////////////////////////////////////////////
  89 |     await newPage.locator("#icp-nav-flyout").getByRole('button', {name: 'Expand to Change Language or Country'}).first().click();
  90 |     await expect(newPage.getByText(`You are shopping on Amazon.${expectedCountry}`)).toBeVisible();
  91 | }
  92 | }
```