# SEO playbook for a new PL/EN web design + local SEO studio in the UK (research notes, 2 Dec 2026)

Builds on `C:\dev\NP\mapa-fraz-seo.md` (1 Dec 2026). Data that file already holds (core volumes, English trade terms, rejected terms) is not repeated except where it changed.

**Method notes for the writer**
- Porter Metrics (DataForSEO) Labs actions **reject `language_code: "pl"` for United Kingdom** (API error 40501). All Labs data below comes from the UK `en` database, which does contain Polish-language queries typed in the UK (flagged `detected_language: pl`). The Google Ads endpoint (`seo.keywords_data_google_ads_keywords_for_keywords`, language `pl`) works but returned mostly English hosting noise when sorted by volume.
- Volumes are Google Ads buckets: "10" usually means 0–10/month. CPC is in USD as returned (Porter gives no currency field). KD is DataForSEO keyword difficulty (0–100). "Intent" is DataForSEO's `main_intent` label. It often mislabels Polish commercial terms as "navigational".
- SERPs were pulled live on 2 Dec 2026 with `seo.serp_organic_live_advanced` (Google, United Kingdom, language `pl`, desktop, unless stated). AI Overviews often came back as an "asynchronous" placeholder: present, but text not loaded.

---

## 1. Keyword universe expansion (Polish + English, UK)

### Takeaway
Polish-language business-intent demand for web and marketing services in the UK is small: about 700–900/month across the core, confirmed again. Two new and larger pools of demand turned up. The first is **Polish-language searches for Polish service providers in the UK** (dentist 590, accountant 170+110+90, lawyer 110+70, hairdresser 110, mechanic 70). These are the *clients' customers*, which makes them strong material for case studies and the sales pitch. The second is **Polish informational "running a business in the UK" queries** (tax, self-employment, Ltd, CIS). Bing volume for every term tested is about 0–10/month, so Bing is not worth optimising for separately.

### Cited Findings

**A. Polish, business intent, web and marketing services (the studio's own market)**

| Keyword | Vol/mo (UK) | KD | CPC (USD) | Intent (DFS) | Current top 3 (2 Dec 2026) | Source |
|---|---|---|---|---|---|---|
| strony internetowe uk / strona internetowa uk (grouped) | 320 (monthly 90–480; Oct 2026 = 110) | n/a (61 on "strona internetowa uk" variant; top results avg ~2.5 ref. domains) | 9.69 | navigational | dispace.uk, 22studio.co.uk, then "Find results on" (Facebook page, Oferteo) + **local pack** (Strony www Manchester 5.0/4 reviews; STRONY123 4.9/34; Lovemyweb LTD Edinburgh 5.0/88) | Porter: `seo.dataforseo_labs_google_keyword_overview`, `seo.serp_organic_live_advanced` |
| pozycjonowanie | 390 (very spiky: 1,000 in Mar/May 2026, 10 in Oct 2026; yearly −89%) | 24 | n/a | informational | not checked | Porter: keyword_overview |
| google ads uk | 170 | 45 | 36.89 | commercial | not checked (English-language term) | Porter: keyword_overview |
| tworzenie stron internetowych | 90 (prior file) | – | – | – | **London, mobile:** local pack STRONY123 (strony123.uk, 4.9/34), Stronit.pl (Gdańsk, PL, 5.0/24), Mateusz Wtorek (PL, 4.9/40); organic blog.webconstructor.pl, moj-startup.pl, olagosciniak.pl | Porter: serp_organic_live_advanced (London, mobile) |
| pozycjonowanie stron uk | 90 | 8 | n/a (low comp.) | commercial | not checked (prior file: Polish SEO agencies) | Porter: keyword_overview |
| strony internetowe | 70 (yearly −78%) | n/a | 7.46 | informational | SERP types: AI Overview, organic, PAA, images | Porter: related_keywords |
| tworzenie stron internetowych uk | 50 (monthly 10–210, peak May 2026) | **4** | n/a (top-of-page bid 9.17–66.15) | commercial | sortlist.com ("10 Best Web Strategy Agencies UK"), instagram.com (WSUK Website Design), instantwebmakers.co.uk. #5 is a YouTube video (Creativo, published 13 Oct 2026) | Porter: keyword_overview, SERP |
| google moja firma | 50 | 19 | 4.08 | navigational | not checked | Porter: keyword_overview |
| opinie google | 50 | 4 | n/a | informational | not checked | Porter: keyword_overview |
| wizytówka google | 40 | n/a | 5.86 | navigational | rise360.pl, markofani.com.pl, veneoperformance.pl (all Poland-focused); full AI Overview; PAA; YouTube video carousel | Porter: keyword_overview, SERP |
| sklep internetowy | 50 | 100 | n/a | transactional | not checked (generic; KD 100) | Porter: keyword_overview |
| polski sklep internetowy uk | 40 | n/a | n/a | navigational | not checked (consumer intent: shoppers, not shop owners) | Porter: keyword_overview |
| projektowanie logo | 30 | 12 | n/a | commercial | not checked | Porter: keyword_overview |
| strony internetowe londyn | 20 | 80 (stale 2023 SERP data) | n/a | navigational | reddit.com (Slovak thread), help.ukraine.pl, koszalincity.pl. **No relevant page in top 10** | Porter: keyword_overview, SERP |
| projekt logo | 20 | 17 | n/a | informational | not checked | Porter: keyword_overview |
| reklama na facebooku | 20 | 6 | 29.90 | commercial | not checked | Porter: keyword_overview |
| drukarnia londyn | 20 | n/a | n/a | navigational | not checked | Porter: keyword_overview |
| strony internetowe manchester | 10 | n/a | n/a | – | Facebook pages, getyourguide.com, tvp.info. **No relevant organic page**; the images pack shows extraprofitmarketing.com/tworzenie-stron-internetowych-manchester and alfamedio.co.uk | Porter: SERP |
| strona internetowa dla firmy | 10 | n/a | n/a | navigational | myweblanding.com, develtio.pl, proformat.pl (PL guides) | Porter: SERP |
| ile kosztuje strona internetowa | 10 | 44 | 5.66 | commercial | olagosciniak.pl, promo-peak.pl, tombrand.pl. **All Poland, prices in PLN**; the AI Overview quotes PLN prices | Porter: keyword_overview, SERP |
| strony internetowe cennik / strona internetowa cena | 10 each | n/a | 2.32 / 4.81 | commercial | not checked | Porter: related_keywords, keyword_overview |
| strony internetowe dla firm | 10 | 54 | n/a | commercial | not checked | Porter: related_keywords |
| projektowanie stron internetowych uk | 10 | 32 | 2.00 | commercial | not checked | Porter: keyword_overview |
| strony www uk | 10 | n/a | n/a | navigational | not checked | Porter: keyword_overview |
| wizytówka google: jak założyć / moja firma / pozycjonowanie / po angielsku / maps | 10 each | n/a | n/a | mixed | not checked | Porter: related_keywords |
| logo dla firmy, sklep internetowy uk, jak założyć sklep internetowy w uk, domena uk, kreator stron internetowych | 10 each | – (sklep internetowy uk KD 86) | – | – | not checked | Porter: keyword_overview |
| "domena co.uk", "reklama firmy uk", "polska firma w uk", "jak dodać firmę do google maps", "agencja marketingowa londyn", "seo londyn" (PL) and other seeds | **no data returned (≈0)** | – | – | – | – | Porter: keyword_overview |

**B. Polish searches for Polish service providers in the UK (the studio's prospects' customers)**

| Keyword | Vol/mo | KD | CPC (USD) | SERP features (DFS serp_info) | Source |
|---|---|---|---|---|---|
| polski dentysta londyn | 590 | n/a | 4.36 | – | Porter: keyword_overview |
| polska księgowa uk (+ "polska ksiegowa uk") | 170 | 12 | 3.08 | organic, Google reviews, knowledge graph | Porter: related_keywords |
| polski księgowy londyn | 110 | n/a | 2.69 | AI Overview, local pack, organic | Porter: related_keywords |
| polscy prawnicy w uk | 110 | 19 | 11.33 | local pack, PAA | Porter: related_keywords |
| polski fryzjer londyn | 110 | **1** | 0.52 | – | Porter: keyword_overview |
| polski lekarz londyn | 110 | 73 | 2.95 | – | Porter: keyword_overview |
| polskie sklepy londyn | 110 | n/a | 0.40 | – | Porter: keyword_overview |
| księgowa uk / księgowy uk / księgowość uk | 90 each | 13 / 2 / n/a | 3.40 | AI Overview, local pack (księgowy uk) | Porter: related_keywords |
| polski księgowy w uk | 70 | n/a | 2.93 | AI Overview, PAA | Porter: related_keywords |
| polski mechanik londyn | 70 | n/a | 1.54 | – | Porter: keyword_overview |
| polski prawnik londyn | 70 | 17 | 10.84 | – | Porter: keyword_overview |
| polski hydraulik londyn | 30 | 10 | 9.94 | – | Porter: keyword_overview |
| polska księgowa uk cennik | 30 | n/a | 1.87 | AI Overview, PAA | Porter: related_keywords |
| polskie firmy budowlane w uk | 20 | 14 | 0.87 | – | Porter: keyword_overview |
| polski księgowy manchester / biuro księgowe londyn | 20 each | 24 / n/a | 2.88 / n/a | local pack | Porter: related_keywords |
| polski elektryk londyn | 10 | 39 | 24.62 | – | Porter: keyword_overview |

**C. Polish informational queries from UK business owners (content that attracts the same audience)**

| Keyword | Vol/mo | KD | CPC (USD) | Notes | Source |
|---|---|---|---|---|---|
| self employed uk (EN) | 590 | 25 | 7.06 | informational; accountant competition (prior file) | Porter: keyword_overview |
| cis uk (EN) | 170 | 10 | 6.63 | construction industry scheme; relevant to Polish builders | Porter: keyword_overview |
| rozliczenie podatku uk | 90 (Jan peak 320) | n/a | 3.99 | seasonal (Jan self-assessment deadline) | Porter: keyword_overview |
| samozatrudnienie w uk | 70 | n/a | 4.79 | AI Overview, PAA | Porter: related_keywords |
| podatek dochodowy w uk kalkulator | 50 | 5 | n/a | a calculator could double as a linkable asset | Porter: related_keywords |
| firma w anglii | 30 | n/a | 0.67 | – | Porter: keyword_overview |
| doradca podatkowy uk | 30 | 13 | 1.62 | – | Porter: related_keywords |
| samozatrudnienie w uk krok po kroku / a benefity | 20 each | 38 / 3 | 7.77 / 11.19 | – | Porter: related_keywords |
| spółka ltd w uk | 20 | n/a | n/a | – | Porter: related_keywords |
| jak założyć firmę w uk; jak założyć firmę w uk self-employed; założenie firmy w uk; rejestracja firmy w uk; koszty prowadzenia firmy w uk; vat w uk; ltd czy self employed | 10 each | 8 / – / 38 / 38 / – / 5 / – | 11.00 / 5.52 / 44.87 / 5.43 / – / 2.08 / – | the long tail is real but tiny | Porter: related_keywords, keyword_overview |

**D. Polish diaspora portal brand demand (for directory and listing value)**
- londynek 33,100/mo (KD 24); londynek net 6,600; polish express 6,600; angolia uk 2,900; londynek ogłoszenia 1,600; polish express uk 480; londynek ogłoszenia praca 320 — Porter: `seo.dataforseo_labs_google_related_keywords` (UK).

**E. Bing**
- `seo.keywords_data_bing_search_volume` (UK) returned 0–10/month for every term tested: strony internetowe uk, strona internetowa uk, tworzenie stron internetowych (uk), strony internetowe (londyn), wizytówka google, google moja firma, pozycjonowanie stron uk, polska księgowa uk, and even the English terms web design for small business, website for plumbers, web design for tradesmen and website for electricians — Porter: `seo.keywords_data_bing_search_volume`.

### Inferences
- The studio's own Polish market is roughly 700–900 searches/month. Most of it sits in one head term ("strony internetowe uk", 320) and is seasonal: Oct 2026 was 110, Mar–Aug runs 320–480. Launching in Dec–Feb gives about 3 months of indexing before the spring peak. (Estimate.)
- The **customer-side** Polish demand (B) is several times larger than the studio's own (A). It is not traffic the studio can sell to directly. It is a pitch: "your Polish customers search 'polski dentysta londyn' 590×/month; I build pages that catch that". It is also the template for case studies (e.g., a niche page "strony dla polskich księgowych w UK" showing those volumes). (Inference.)
- "Wizytówka google"/"google moja firma" plus "opinie google" (≈150/month combined) are informational and dominated by Poland-based blogs with no UK context. A UK-specific guide (UK video verification, UK categories, CMA fake-review law) has a clear content gap. (Inference.)
- Bing is not a channel for this niche (Porter data). It is still worth registering Bing Webmaster Tools and Bing Places because they cost nothing and feed Copilot/ChatGPT search. That last point is not verified here.

### Gaps
- DataForSEO Labs cannot query `pl` for the UK, so the long tail from `related_keywords` comes only from the en database, and some genuinely Polish long-tail queries with zero recorded volume are invisible.
- Top-3 results were not pulled for every row ("not checked") to stay within the tool budget.
- `seo.dataforseo_labs_google_keyword_overview` returned nothing for "domena co.uk", "reklama firmy uk" and several other seeds. Demand is effectively zero or below the reporting threshold.

---

## 2. SERP analysis of the top Polish terms (UK, 2 Dec 2026)

### Takeaway
The SERPs are **weak but no longer empty**. "Strony internetowe uk" now has real Polish-language agency pages in the top 3 (dispace.uk #1, 22studio.co.uk #2), plus a local pack. City terms (londyn, manchester), price queries and the GBP topic have **no UK-relevant Polish page at all**. An AI Overview appeared on 7 of the 8 desktop Polish SERPs checked.

### Cited Findings
- **"strony internetowe uk"** (desktop, UK): (1) AI Overview, async; (2) dispace.uk, "Strony internetowe UK od £490", targets "polskie firmy w UK, Irlandii i całej Europie"; (3) 22studio.co.uk; (4) "Find results on": Facebook "Strony internetowe UK | London" and Oferteo "Strony internetowe Wielka Brytania 2026"; (5–7) **local pack**: "Strony www" (Manchester, 5 yrs, 5.0/4 reviews), STRONY123 (London, 10+ yrs, 4.9/34), Lovemyweb LTD (Edinburgh, 15+ yrs, 5.0/88); then worcesterwebmaker.co.uk (from £599), stronyinternetowe.uk ("strony zwykle po angielsku, a brief, wycena i kontakt po polsku"), ukreklama.co.uk, pozycjonowaniestron.co.uk, webnim.co.uk, a Facebook page, extraprofitmarketing.com (shows review stars 5.0/26 in organic) — Porter: `seo.serp_organic_live_advanced`.
- **Change vs the 1 Dec 2026 map:** Facebook group posts are no longer #1 (now #4 via "Find results on" and #8 organic). mksites.uk and stronywwwlondyn.co.uk were **not** in the desktop UK-wide top 10 for "tworzenie stron internetowych uk" on 2 Dec. The difference may come from device or location settings — Porter SERP comparison with `C:\dev\NP\mapa-fraz-seo.md`.
- **"tworzenie stron internetowych uk"**: AI Overview; sortlist.com (English list page), instagram.com (WSUK), instantwebmakers.co.uk, sitement.uk, a YouTube video (Creativo, "Pozycjonowanie stron w UK dla polskich firm", dated 13 Oct 2026), idomarketing.co.uk, yellowpages.pl (list of "Projektowanie Stron Www w Anglia"), a LinkedIn post (2024) and upmore.pl (2024). **No dedicated Polish-language UK service page in the top 10.** KD 4 — Porter: SERP, keyword_overview.
- **"strony internetowe londyn"**: AI Overview; reddit.com, help.ukraine.pl, koszalincity.pl ("Polskie portale w UK"), YouTube, london.io, pomorska.pl, Facebook and londynek.net news. **Nothing about web design** — Porter: SERP.
- **"strony internetowe manchester"**: AI Overview; Facebook pages, getyourguide.com, tvp.info, ang.pl and a 2011 press.pl article. Only the **images** block shows relevant pages (extraprofitmarketing.com Manchester page, alfamedio.co.uk, a Facebook page "Strony Internetowe UK | Manchester") — Porter: SERP.
- **"tworzenie stron internetowych"** (London, mobile): **local pack first**, with STRONY123 (address "70 Bell Yard", 4.9/34) and **two businesses located in Poland** (Stronit.pl Gdańsk 5.0/24; Mateusz Wtorek 4.9/40); then PAA, then Poland-focused organic pages; no AI Overview — Porter: SERP (location "London,England,United Kingdom", mobile).
- **"wizytówka google"**: a full AI Overview citing business.google.com, support.google.com and semcore.pl; organic is all Poland blogs (rise360.pl 2022, markofani.com.pl, veneoperformance.pl, ministerstworeklamy.pl, emedia.pl, cubegroup.pl 2017, mediart.pl, seobit.pl); PAA ("Czy wizytówka w Google jest bezpłatna?", "Po jakim czasie wizytówka Google jest widoczna?", "Jak założyć wizytówkę Google?"); YouTube video carousel (Paweł Leszczyński, Greenfields) — Porter: SERP.
- **"ile kosztuje strona internetowa"**: a full AI Overview quoting **PLN** price ranges, citing pomoc.home.pl, webwavecms.com and two-colours.com; organic olagosciniak.pl, promo-peak.pl, tombrand.pl, hostinger.com (PL), foxmedio.pl; PAA ("Ile kosztuje tania strona internetowa?", "Ile czasu zajmuje zrobienie strony internetowej?") — Porter: SERP.
- **"strona internetowa dla firmy"**: AI Overview (async); myweblanding.com, develtio.pl, proformat.pl, portaldlabiznesu.pl and other Poland guides; PAA ("Ile kosztuje strona internetowa dla firmy?", "Jak założyć stronę internetową firmy?"); images — Porter: SERP.
- **English reference SERP, "web design for tradesmen"**: a full AI Overview quoting UK price ranges ("one-off builds around £149–£1,950+ … monthly packages starting around £45–£99/month") and citing getatradeswebsite.co.uk, steadyweb.co.uk, webdesignfortrades.co.uk, wigwag.co.uk and britishwebsitedesign.co.uk; organic top 3: getatradeswebsite.co.uk (from £149), webdesigntradesmen.co.uk (£99/mo), steadyweb.co.uk (£45/mo). The **local pack listings had 1, 0 and 3 reviews**, and one shows the GBP category label "Web Designer" — Porter: SERP.

### Inferences
- **Weak spots to target first:** (1) "tworzenie stron internetowych uk" (KD 4, no Polish service page in top 10); (2) city pages for London/Manchester (zero relevant results, though volumes are only 10–20); (3) a **UK price page in Polish with £ prices**, since every "ile kosztuje" result is PLN/Poland-focused; (4) a **UK-specific GBP guide in Polish**, since every "wizytówka google" result is Poland-focused. (Inference from the SERP data above.)
- Polish-language local packs pull listings from **Poland** for a London searcher, so the pool of relevant UK listings is tiny. A UK GBP whose name, description and services clearly match the Polish terms could reach the pack beyond normal proximity limits. This is a hypothesis from one SERP and should be tested with a geo-grid tracker.
- YouTube is a fast entry point: a 7-week-old video ranks #5 for the KD-4 head term, and "wizytówka google" shows a video carousel. Short Polish videos (e.g., "jak zweryfikować wizytówkę Google w UK nagraniem wideo") are a low-cost way to get extra SERP real estate. (Inference.)
- AI Overviews on commercial queries cite **provider homepages that state clear prices** (seen in the "web design for tradesmen" AIO). Publishing explicit £ pricing in plain text is likely to help with AIO citation as well as conversion. (Inference.)

### Gaps
- The AI Overview text did not load for most Polish SERPs (async placeholder). Which sources those AIOs cite is unknown. `seo.serp_google_ai_overview` could force it but was not run.
- Only one device/location combination was checked per keyword. Rankings for SABs vary by searcher location, so the local packs above are snapshots.

---

## 3. Local SEO / Google Business Profile in 2026

### Takeaway
The latest expert survey ranks **primary category, proximity, keywords in the business name, a physical address in the city, and opening hours** as the top Maps factors. "Address showing (not SAB)" is #7. A home-based SAB is therefore structurally disadvantaged in a London-wide pack, but it is **allowed and verifiable** (video verification). Reviews matter more than before: rating #6, review count #9, steady velocity #14. **Virtual offices are explicitly ineligible.**

### Cited Findings
- **Whitespark 2026 Local Search Ranking Factors** (published 6 Nov 2025; 47 experts; 187 factors; adds AI search visibility as a new area). Top local pack/Maps factors: 1 Primary GBP category (227); 2 Proximity of address to searcher (225); 3 Keywords in GBP business title (223); 4 Physical address in city of search (213); 5 Open at time of search (189); 6 High numerical Google rating, 4–5 (181); 7 Address showing on GBP, not SAB (176); 8 Additional GBP categories (173); 9 Quantity of native Google reviews with text (170); 10 Map pin placement (165). "Sustained influx of reviews over time (rather than bursts)" ranks #14 (154). Review and behavioural signals rose in importance, while on-page, link and citation signals dropped slightly — [Whitespark LSRF 2026](https://whitespark.ca/local-search-ranking-factors/).
- Whitespark negative factors: "Showing your address on GBP when business is a service area business" has a negative impact score of 39 and a **suspension risk score of 105**; "Setting service areas larger than 2-hours driving distance" scores 53 negative and 82 suspension risk. Darren Shaw: "I remain unconvinced that showing your address vs hiding your address is a ranking factor" (he suspects a bug) — [Whitespark LSRF 2026](https://whitespark.ca/local-search-ranking-factors/).
- **Sterling Sky hidden-address test:** after hiding a verified address, "We saw a massive decline in rankings" and calls fell sharply; rankings recovered when the address was re-added. The sample was 3 listings (test around June 2023, post dated 22 Sep 2026). The author warns that showing a home address without signage risks suspension — [Sterling Sky](https://www.sterlingsky.ca/hiding-address-google-business-ranking/). A secondary summary cites a 2025 Sterling Sky study of 8,186 businesses in 200 cities that found a negative correlation between hidden address and pack ranking. Not verified at source — [Vendasta summary](https://www.vendasta.com/blog/local-seo-service-area-business-without-storefront/).
- **Google GBP guidelines (UK help page):** eligible businesses "either has a physical location that customers can visit, or travels to customers where they are"; a business without a shopfront gets "one service-area Business Profile" and "should hide your business address"; service areas "shouldn't extend farther than about two hours of driving time"; a virtual office "isn't eligible for a Business Profile"; co-working spaces need "clear signage", must receive customers during hours and must be staffed; "PO boxes or mailboxes located at remote locations aren't acceptable"; "Including unnecessary information in your business name isn't permitted"; "Use as few categories as possible"; descriptions: "No links of any type are allowed" — [Google Business Profile guidelines (en-GB)](https://support.google.com/business/answer/3038177?hl=en-GB).
- **Video verification:** available for storefront, SAB and hybrid businesses; it must be recorded live in-app (no uploads). For SABs it should show street names/numbers, nearby signs, branded vehicles or marketing items, workspace/equipment and proof of management. Rejections include "no nearby area shown" and missing proof of authorization. A business without permanent signage should be listed as an SAB — [Google Help: video verification](https://support.google.com/business/answer/14271705?hl=en). Practitioner guides say printed or temporary signs and plain unbranded vans are typically rejected (unofficial) — [Wiremo checklist](https://wiremo.co/blog/google-business-profile-video-verification/); [Search Engine Land guide](https://searchengineland.com/guide/2025-change-to-gbp-verification).
- **Category:** the UK local pack shows a listing labelled "Web Designer" (Porter SERP, "web design for tradesmen"), so this category label exists in GBP. One agency reported very little pack visibility for web design while it was only a secondary category — [The Media Captain](https://www.themediacaptain.com/choosing-the-right-primary-category-for-google-my-business/). Google: choose specific categories — [Google: choose a category](https://support.google.com/business/answer/7249669?hl=en-GB).
- **How many reviews:** Sterling Sky (small sample) found a ranking boost on reaching 10 reviews — [Search Engine Roundtable on Sterling Sky](https://www.seroundtable.com/google-local-reviews-number-34367.html). Sterling Sky's 2022 test of keywords in review text showed no ranking gain, also with a small sample — [SER](https://seroundtable.com/keywords-local-reviews-google-local-rankings-34334.html). A Search Atlas study (3,269 businesses) attributes 26% to review count and 22.8% to review keyword relevance among top-10 local results. This is vendor data — [summary via SER/SEJ](https://www.searchenginejournal.com/review-signals-influence-in-top-google-local-rankings/556664/).
- **Observed review counts in this niche (Porter SERP):** the Polish-term pack had 4, 34 and 88 reviews; the English "web design for tradesmen" pack had 1, 0 and 3 reviews. Thresholds to appear are low in the English trade niche.
- **BrightLocal Local Consumer Review Survey 2026** (published 11 Feb 2026; **US sample**, n = 1,002): 97% read local reviews; Google is used by 71% for reviews (83% in 2025); **45% use ChatGPT/AI tools for local recommendations (6% in 2025)**; 74% only care about reviews from the last 3 months; **47% won't use a business with fewer than 20 reviews**; 68% require 4+ stars and 31% require 4.5+; 54% visit the website after a positive review; 89% expect owners to respond; 50% are put off by templated replies — [BrightLocal LCRS 2026](https://www.brightlocal.com/research/local-consumer-review-survey/).
- **UK law on reviews:** fake reviews and concealed incentivised reviews have been banned since **6 April 2025** under the DMCC Act, with fines of up to 10% of global turnover; CMA guidance CMA208 was issued 4 Apr 2025; the CMA opened its first 5 investigations on 26 Mar 2026 — [CMS](https://cms.law/en/gbr/legal-updates/no-more-faux-five-stars-the-dmcc-act-bans-fake-reviews); [CMA208](https://assets.publishing.service.gov.uk/media/67eeb64fe9c76fa33048c790/CMA208_-_Fake_reviews_guidance.pdf); [HSF Kramer](https://www.hsfkramer.com/es/notes/crt/2026-03/cma-launches-first-investigations-into-fake-and-misleading-reviews).

### Inferences
- **Can a home-based SAB rank in the London/Manchester pack?** For competitive English terms ("web designer london"), realistically only within a small radius of the verified address, because proximity (#2), physical address in the city (#4) and address showing (#7) all work against an SAB. For **Polish-language terms**, the candidate pool is so thin that Poland-based listings show up in London. An SAB with strong relevance could rank UK-wide on those terms. (Inference; test with a geo-grid.)
- The safest setup: one SAB profile at the real home address (hidden), service areas within about 2 hours, primary category "Web Designer" (verify in the UI), the real trading name without keyword stuffing, a branded item in the verification video (sticker, printed portfolio, laptop with live site, utility or Companies House documents). **Do not use a virtual office** to "show an address". It is explicitly ineligible, and STRONY123's "70 Bell Yard" style address should not be copied. That the address is a virtual office is an unverified suspicion; it needs checking.
- Review target for the first 3 months: 10 (Sterling Sky threshold), then 20 (BrightLocal consumer threshold), with steady velocity of ~1–2 a week rather than bursts. Each client from the first projects should be asked in person; no incentives (DMCC). Polish-language reviews are fine for consumers but have no proven ranking effect. Asking a few clients to mention the service ("strona internetowa", "wizytówka Google") is harmless but unproven. (Inference.)
- The business name must be the real brand. If the brand itself contains a descriptive word (e.g., registered as "X Web Design Ltd"), that is legitimate and benefits from factor #3. That is a naming decision to make *before* Companies House registration. (Inference.)

### Gaps
- No primary source found on whether **Polish-language reviews** or a **Polish-language GBP description** affect ranking for Polish queries.
- No 2025–2026 data found on the ranking effect of GBP posts/products. Whitespark factor scores for posts were not captured; the full page is 370k characters and only the first 100k were read.
- Google's own wording on review solicitation and review gating was not fetched this session.
- BrightLocal LCRS is a US sample. No UK-specific 2026 consumer review survey was found.

---

## 4. Google algorithm and policy changes 2024–2026 relevant to a new small site

### Takeaway
Google ran core updates in Mar/Aug/Nov/Dec 2024, Mar/Jun/Dec 2025, and Mar/May/Nov 2026, plus spam updates (including Aug 2025 and Jun/Aug/Sep 2026). The policies that matter for this business are **doorway abuse** (which explicitly names city/region pages), **scaled content abuse** (which explicitly names gen-AI pages without added value) and **link spam** (which explicitly names widely distributed footer/template links). AI Mode has been live in the UK since July 2025. AI Overviews cut organic CTR sharply on informational queries, but appear far less often on pure local-intent queries, where the local pack dominates.

### Cited Findings
- **Ranking update history (Google Search Status Dashboard):** March 2024 core (5 Mar, 45 days) + March 2024 spam; June 2024 spam; August 2024 core (15 Aug); November 2024 core (11 Nov); December 2024 core (12 Dec) + spam (19 Dec); March 2025 core (13 Mar); June 2025 core (30 Jun); **August 2025 spam (26 Aug, ~27 days, ended 22 Sep)**; December 2025 core (11 Dec); March 2026 spam (24 Mar); March 2026 core (27 Mar–8 Apr); May 2026 core (21 May); June 2026 spam (24 Jun); August 2026 spam (18 Aug); September 2026 spam (24 Sep); **November 2026 core (10 Nov, ~14 days)**. The fetched page also showed an entry labelled "December 2026 core update" with a 24 Nov 2026 date. That is inconsistent and needs verifying on the dashboard. No helpful content or reviews updates are listed in this period — [Google Search Status Dashboard](https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history); [SEL on Aug 2025 spam update](https://searchengineland.com/google-august-2025-spam-update-done-rolling-out-461560); [SEJ on March 2026 core](https://www.searchenginejournal.com/google-confirms-march-2026-core-update-is-complete/).
- **March 2024 core update post (5 Mar 2024):** "we have enhanced our core ranking systems to show more helpful results"; it introduced three spam policies: scaled content abuse, expired domain abuse and site reputation abuse ("will take effect starting May 5, 2024") — [Google Search Central blog](https://developers.google.com/search/blog/2024/03/core-update-spam-policies). The fetch of this post did not find the literal statement that the helpful content system "became part of core ranking". See Gaps.
- **Spam policies (current):** doorway abuse is "when sites or pages are created to rank for specific, similar search queries", e.g., "Having multiple domain names or pages targeted at specific regions or cities that funnel users to one page". Scaled content abuse is "when many pages are generated for the primary purpose of manipulating search rankings", e.g., "Using generative AI tools or other similar tools to generate many pages without adding value for users". Link spam includes "Widely distributed links in the footers or templates of various sites" — [Google spam policies](https://developers.google.com/search/docs/essentials/spam-policies).
- **Site reputation abuse, Aug 2026:** from 30 Aug 2026 Google stopped enforcing manual actions for this policy in the **EEA** (European Commission mandate). Affected sections may be separated algorithmically instead — [Google Search Central blog, Aug 2026](https://developers.google.com/search/blog/2026/08/update-site-reputation-policy); [SER](https://seroundtable.com/google-site-reputation-policy-eea-41968.html).
- **AI Mode in the UK:** rolled out late July 2025 as a tab in Search and the Google app; no Labs opt-in needed — [Google UK blog](https://blog.google/around-the-globe/google-europe/united-kingdom/ai-mode-search-uk/); [Search Engine Land](https://searchengineland.com/google-releases-ai-mode-in-the-uk-459611).
- **CTR impact:** Ahrefs (GSC data, desktop, Dec 2023 vs Dec 2025) estimates that AI Overviews correlate with a **~58% lower CTR for position 1**: position-1 CTR fell from 0.073 to 0.016 on AIO keywords vs 0.076 to 0.039 without AIO; position 2 lost about half. Other studies cited there: Seer −49.4% to −65.2%, Authoritas −47.5%. This is correlational, vendor research — [Ahrefs](https://ahrefs.com/blog/ai-overviews-reduce-clicks-update/).
- **AIO prevalence on local queries:** Whitespark (Q2 2025) found AIO on 15% of local-intent queries, 92% of informational and 97% of hybrid — [Whitespark case study](https://whitespark.ca/blog/case-study-the-prevalence-of-ai-overviews-in-local-search/). WebFX found 17.7% of 237,990 US home-services queries and 12.2% on location queries — [summary](https://www.aol.com/articles/ai-overviews-home-services-237-163022392.html). Synup (2026) found 4% on "[category] near me" (desktop) vs 75% on need-specific searches — [techcompanynews summary](https://www.techcompanynews.com/when-does-google-show-ai-overviews-for-local-searches-findings-from-synups-53900-page-study/).
- **Observed in this niche (Porter, 2 Dec 2026):** an AIO (at least a placeholder) on 7/8 Polish desktop SERPs, including commercial ones ("strony internetowe uk", "tworzenie stron internetowych uk"). The London mobile SERP for "tworzenie stron internetowych" had **no AIO and a local pack first**.
- **Location/city pages:** Whitespark experts rank "Dedicated page for each service" #1 and "Geographic (city/neighbourhood) keyword relevance of content" #2 for local organic. Unique city content is rewarded, while the doorway policy targets near-duplicate city pages that funnel to one page — [Whitespark LSRF 2026](https://whitespark.ca/local-search-ranking-factors/); [Google spam policies](https://developers.google.com/search/docs/essentials/spam-policies).

### Inferences
- **Programmatic city×trade pages (e.g., 50 cities × 10 trades) are high risk** for a brand-new domain: they fit both the doorway definition and scaled content abuse. The 1 Dec plan's "only 4 cities, each with real local content" is the right scale. City pages should contain things a template cannot produce: local clients/case studies, local Polish community context, travel and meeting options, and local proof such as GBP reviews from that city. (Inference.)
- Because Google rolled out roughly three core updates a year in 2025–2026, a new site should expect volatility. Building on unique, first-hand material (own projects, own prices, own screenshots) is the defence. (Inference.)
- The site reputation abuse EEA carve-out does **not** obviously cover the UK, which is not in the EEA. The practical relevance is low anyway: it concerns hosting third-party content, not a small agency. (Inference.)
- For CTR planning, informational guides (wizytówka, ile kosztuje) will lose clicks to AIOs, so their job is AIO citation and brand exposure rather than traffic. Transactional local terms keep the local pack and clicks. (Inference.)

### Gaps
- No direct Google statement in 2025–2026 about "location pages" beyond the doorway policy was retrieved. The Google "ranking systems guide" wording on the helpful content system being folded into core was not fetched.
- The "December 2026 core update" entry needs verifying.
- No study of AIO CTR effect on **Polish-language** or UK local commercial queries was found.

---

## 5. Multilingual setup (PL + EN), domain choice

### Takeaway
Google's own docs favour a **ccTLD** as the strongest country signal and **subdirectories** as the low-maintenance way to split languages. Google detects language from visible content and ignores `lang` attributes. hreflang supports `pl-GB` style codes, but return links are required. Porter SERPs show that Polish-language pages on UK domains (.uk/.co.uk) already rank for UK Polish queries, while Poland .pl sites win generic Polish queries. One UK domain with `/` (PL) and `/en/` subfolders fits the evidence. No Google source says mixing PL and EN audiences on one domain hurts.

### Cited Findings
- **URL structure options:** a ccTLD gives "Clear geotargeting" and "Server location irrelevant" but "Can only target a single country". Subdirectories on a gTLD are easy and low-maintenance but "Separation of sites harder". URL parameters are "Not recommended". A ccTLD is "a strong signal to both users and search engines". Other signals include local addresses/phone numbers, currency, local links and **Business Profile**. "We don't use any code-level language information such as lang attributes"; "Google ignores locational meta tags" — [Google: managing multi-regional sites](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites).
- **hreflang:** the value is a language code plus an optional region ("`en-GB`: English language content, for users in the UK"); "Specifying the region alone is not valid"; "Each language version must list itself as well as all other language versions"; "If two pages don't both point to each other, the tags will be ignored"; `x-default` is the fallback; Google uses "algorithms to determine the language" — [Google: localized versions](https://developers.google.com/search/docs/specialty/international/localized-versions).
- **Evidence that Polish pages on UK domains rank for UK Polish queries (Porter SERP, 2 Dec 2026):** the "strony internetowe uk" top 10 is dispace.uk, 22studio.co.uk, worcesterwebmaker.co.uk, stronyinternetowe.uk, ukreklama.co.uk, pozycjonowaniestron.co.uk, webnim.co.uk and extraprofitmarketing.com (.com). Generic Polish queries without "uk" ("ile kosztuje strona internetowa", "wizytówka google", "strona internetowa dla firmy") are won by Poland .pl sites.
- **Competitor positioning:** stronyinternetowe.uk: "Strony zwykle po angielsku, a brief, wycena i kontakt po polsku" (websites usually in English; brief, quote and contact in Polish). dispace.uk serves "polskich firm w UK, Irlandii i całej Europie" — Porter SERP snippets.
- **Niche focus as a factor:** "Website's degree of focus on a specific niche" ranks #9 for local organic and #9 for AI search visibility in the Whitespark 2026 survey — [Whitespark LSRF 2026](https://whitespark.ca/local-search-ranking-factors/).

### Inferences
- **Recommended:** one `.co.uk` or `.uk` domain (UK ccTLD signal + GBP link). Polish at root (or `/pl/`) and English at `/en/`, with hreflang `pl-GB` ↔ `en-GB` and `x-default`. A UK phone number, £ prices and a UK business address/area on both versions. (Inference based on the Google docs above + SERP evidence.)
- Two separate brands/domains would split link equity and reviews (only one GBP is allowed per business) and double the work for a £500 budget. The topical focus is the same on both sides ("websites + local Google for small UK businesses"). Only the language differs, so a single domain should not dilute topical relevance. (Inference; no Google source either way.)
- The English side should not be a translation of the Polish side. The Polish side targets "Polish-owned business in the UK"; the English side targets trades ("website for plumbers" etc.). The page sets differ, and hreflang only applies where true equivalents exist (home, prices, contact, GBP service). (Inference.)
- `.uk` vs `.co.uk`: both are UK ccTLDs. Choose by brand availability; no ranking difference was found. (Inference; no source fetched.)

### Gaps
- No Google statement found on whether a bilingual site for two audiences weakens topical signals.
- No test data found comparing `.uk` vs `.co.uk` vs `.com` rankings for UK local services.

---

## 6. Link building for a new agency site (2026, no spam)

### Takeaway
The Polish competitors that rank today hold **141–207 referring domains**, about 75–90% dofollow, built from **client footer credits**, cheap directories and some guest posts with exact-match anchors. Google's link spam policy names widely distributed footer/template links, and Google staff have repeatedly advised nofollowing "designed by" credits. The 2026 expert survey's top AI-visibility factors are **presence on curated "best of" lists, prominence on industry domains and unstructured citations (press, blogs)**. That points to Clutch/Sortlist/DesignRush-type profiles, local press and community links over directory volume.

### Cited Findings
- **Google on credit links:** "Widely distributed links in the footers or templates of various sites" are link spam. Paid links are fine if qualified with `rel="nofollow"`/`"sponsored"` — [Google spam policies](https://developers.google.com/search/docs/essentials/spam-policies). John Mueller (2015) said he would "definitely" put a nofollow on web-design-by links — [SER 2015](https://www.seroundtable.com/google-nofollow-web-design-by-links-19943.html). In 2023 Google still recommended nofollowing footer credit links where you control them — [SER 2023](https://www.seroundtable.com/google-sitewide-credit-links-footer-links-34828.html).
- **Competitor link profiles (Porter: `seo.backlinks_backlinks`, one_per_domain, first 100 referring domains, 2 Dec 2026). The category labels are my own heuristic classification:**
  - **dispace.uk** (#1 for "strony internetowe uk"): 141 referring domains; 91/100 dofollow; ~29 look like client footer credits ("Projekt strony: DiSpace", "Copyright … DiSpace"); article links with exact-match anchors on enterprisezone.org.uk ("projektowanie stron internetowych"), keep-your-licence.co.uk ("pozycjonowanie stron UK") and beyondthefinishline.org.uk ("strony internetowe UK"); directories gettoplists.com, webhitlist.com, ranksdirectory.com, clifflisting.com ("High Quality Dofollow Backlinks"); **Polish community sites** polskieradioscotland.co.uk and polskaszkolainverness.co.uk (dofollow).
  - **22studio.co.uk** (#2): 207 referring domains; 79/100 dofollow; ~19 footer-credit-like; directories localserviceslondon.co.uk, katalog.mistrzu.com, designerlistings.org, topbilliondirectory.com (all dofollow), superbcompanies.com (nofollow).
  - **extraprofitmarketing.com**: 183 referring domains; 74/100 dofollow; **yell.com nofollow**, yellowpages.net nofollow, trustlist.uk nofollow, **polskiestrony.co.uk nofollow**, hostlist.io nofollow; findtheneedle.co.uk, edinburgh.bestlocalrated.co.uk and yellowtom.co.uk dofollow.
- **Directories that rank directly (Porter SERP):** sortlist.com is #1 for "tworzenie stron internetowych uk"; yellowpages.pl is #7 for the same; Oferteo appears in "Find results on" for "strony internetowe uk".
- **UK citation sites:** guides consistently put Yell, Thomson Local, FreeIndex, Scoot, 192.com, Yelp and Hotfrog at the top. One 2026 guide lists FreeIndex as dofollow and Thomson Local and Scoot as nofollow. Third-party DA figures conflict — [BrightLocal UK citation sites](https://www.brightlocal.com/resources/top-citation-sites/location/uk/); [whitehat-seo.co.uk](https://whitehat-seo.co.uk/blog/uk-business-directories-citation-sites); [Localise](https://localise.co.uk/what-are-the-top-uk-citations-for-local-seo/).
- **AI-visibility factors (Whitespark 2026):** #1 "Presence of business on expert curated best of and similar lists" (179); #3 "Prominence on key industry-relevant domains" (167); #4 "Quality/authority of unstructured citations" (160); #5 "Authority of third-party sites on which reviews are present" (156); #7 "Quantity of unstructured citations (newspaper articles, blog posts)" (147). Local organic: #3 "Quality/authority of inbound links to domain" (187); #5 "Quantity of inbound links … from industry-relevant domains" (175). Darren Shaw argues AI shows citations are foundational — [Whitespark LSRF 2026](https://whitespark.ca/local-search-ranking-factors/).
- **HARO alternatives:** Featured, Qwoted, Source of Sources and Help a B2B Writer are the commonly cited options; HARO itself changed after its Connectively takeover. **No source confirmed dofollow policies** — [Search Engine Land](https://searchengineland.com/guide/haro-alternatives); [BuzzStream](https://www.buzzstream.com/blog/haro-alternatives/); [Backlinko](https://backlinko.com/haro-alternatives).
- **Polish diaspora portal reach:** brand searches londynek 33,100/mo, polish express 6,600, angolia uk 2,900 (Porter). mypolska.uk has a `/firmy` business directory section (observed via direct fetch). Its outbound link attributes on individual listings could not be verified. polishexpress.co.uk homepage: 10 `rel=nofollow` occurrences (direct fetch). emito.net returned HTTP 522 and pbcc.co.uk did not respond on 2 Dec 2026 (direct fetch).

### Inferences
- **Footer credits on client sites:** use them, but as `rel="nofollow"` (or a credit on the client's "About/Credits" page linking to a **case study** URL). The traffic and brand value stay, and the link spam risk goes. Competitors' followed sitewide credits are a liability, not a model. (Inference from Google guidance.)
- **Priority order for a £500 / 3-month budget (estimate):** (1) GBP + Bing Places + Apple Business Connect (free); (2) 8–12 core UK citations with identical NAP (Yell, FreeIndex, Thomson Local, Scoot, 192.com, Yelp, Hotfrog, Cylex, Bark profile, Checkatrade not applicable to web design). Value comes from consistency and entity confirmation, not links (many are nofollow). (3) Agency marketplaces that rank or feed AI: **Sortlist** (ranks #1 on the KD-4 head term), Clutch, DesignRush, The Manifest/GoodFirms. Free profiles plus 2–3 client reviews each. (4) Polish community: sponsor or donate a site to a Polish Saturday school, parish, community radio or football club (competitors earned dofollow links this way), and list on mypolska.uk/londynek/Oferteo/yellowpages.pl. (5) 1–2 linkable assets in Polish: a UK self-employed tax calculator ("podatek dochodowy w uk kalkulator", 50/mo, KD 5), a "cennik stron w UK 2027" data post, or a GBP verification video guide. (6) Journalist-request platforms (Featured/Qwoted) for expert quotes in English small-business press. (Inference/estimate.)
- **Avoid:** guest posts on unrelated "business" sections of expired-domain sites with exact-match anchors (the dispace pattern), "high quality dofollow backlinks" directories, and link packages. These fit link spam and expired domain abuse risk profiles. (Inference.)

### Gaps
- Dofollow/nofollow status for Clutch, DesignRush, The Manifest, Sortlist, Bark, FreeIndex, Thomson Local, Scoot, mypolska.uk, londynek.net, emito.net, cooltura24 and PBCC was **not verified at source**. Only Yell (nofollow) and polskiestrony.co.uk (nofollow) are confirmed via competitor backlink data.
- No referral-traffic data was found for any directory.
- STRONY123's own backlink profile was not pulled (its domain is strony123.uk, per the Porter local pack).

---

## 7. Technical SEO for Astro/static sites (2026)

### Takeaway
A static Astro site starts with a technical advantage, especially on INP. The schema priorities have changed: **FAQ rich results ended on 7 May 2026**, and self-serving review stars on LocalBusiness/Organization are ineligible. Schema is worth doing for entity clarity (ProfessionalService/LocalBusiness, Service, Offer), not for stars. IndexNow only reaches Bing/Yandex and partners, not Google.

### Cited Findings
- **INP** replaced FID as a Core Web Vital on 12 March 2024 — [web.dev](https://web.dev/blog/inp-cwv-launch).
- **Self-serving reviews:** "If the entity that's being reviewed controls the reviews about itself," "their pages that use LocalBusiness or any other type of Organization structured data are ineligible for star review feature". LocalBusiness and Organization review snippets are only for sites that capture reviews about *other* businesses — [Google: review snippet](https://developers.google.com/search/docs/appearance/structured-data/review-snippet).
- **FAQ rich results:** limited to well-known government/health sites from Aug 2023; Google's FAQ documentation now states "As of May 7, 2026, FAQ rich results are no longer appearing in Google Search". The FAQPage markup stays valid and harmless; Search Console FAQ reporting was removed June–Aug 2026 — [Search Engine Land](https://searchengineland.com/google-to-no-longer-support-faq-rich-results-476957); [SER](https://www.seroundtable.com/google-drops-faq-rich-results-41298.html). In June 2025 Google also dropped support for seven other structured data features to simplify results — [Google Search Central blog, Jun 2025](https://developers.google.com/search/blog/2025/06/simplifying-search-results).
- **IndexNow:** launched by Bing and Yandex in Oct 2021; URLs are shared between participants. Google confirmed "exploring" it in 2021, but 2026 sources report it has not adopted it. Bing stopped accepting sitemap pings in favour of IndexNow — [Search Engine Land 2021](https://searchengineland.com/indexnow-now-officially-co-sharing-urls-between-microsoft-bing-and-yandex-378562); [Bing blog](https://blogs.bing.com/webmaster/august-2022/IndexNow-adoption-gains-momentum); [ctrl.blog](https://www.ctrl.blog/entry/sitemap-ping-indexnow/).
- **On-page/local organic factors (Whitespark 2026):** #1 dedicated page for each service; #2 geographic keyword relevance; #4 keywords in the GBP landing page title tag; #6 internal linking across the entire site; #8 keywords in GBP landing page headings; #10 scannable content structure (AI visibility list) — [Whitespark LSRF 2026](https://whitespark.ca/local-search-ranking-factors/).
- **Language detection:** Google ignores `lang` attributes for language detection and uses the content — [Google: multi-regional](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites); [Google: localized versions](https://developers.google.com/search/docs/specialty/international/localized-versions).

### Inferences
- **Schema set (recommended):** `ProfessionalService` (a LocalBusiness subtype) on the homepage/contact page with name, url, telephone, areaServed (SAB: no street address, or address with `addressLocality` only), sameAs (GBP, Clutch, Sortlist, LinkedIn, YouTube), priceRange, and `Service` + `Offer` (with £ price) per service page. Add `BreadcrumbList`, plus `Person` for the founder (E-E-A-T, AI visibility). Skip `AggregateRating` on own pages (ineligible). FAQPage is optional and gives no rich result. (Inference from the Google docs above.)
- **Astro specifics:** `@astrojs/sitemap` with i18n `pl-GB`/`en-GB` and hreflang in `<head>`; static HTML, no client-side hydration on content pages (INP ≈ free); images via `astro:assets` (AVIF/WebP, explicit width/height for CLS); a self-hosted font subset with `font-display: swap`; an IndexNow key file + ping on deploy (Bing/Copilot); Google via the GSC sitemap + URL Inspection for key pages. (Inference.)
- **Internal linking model:** home → service pages (strony, wizytówka Google, sklep, logo) → niche pages (budowlanka, księgowi, fryzjerzy) → city pages (4 max), with case studies cross-linked from each. The GBP website link should point to the home page or the main service page whose title holds "strony internetowe UK" (factor #4). (Inference.)

### Gaps
- No 2026 primary source was fetched on Google's sitemap `lastmod` handling or sitemap ping deprecation.
- Google's LocalBusiness structured data doc was not fetched this session, so property requirements should be checked there.

---

## 8. Realistic timelines for a new domain

### Takeaway
Ahrefs' newest data says only about 1.7% of new pages reach the top 10 within a year, and the average #1 page is 5 years old. Those figures are dominated by competitive keywords, though. This niche has KD 4 terms, SERPs without a single relevant page, and a 7-week-old YouTube video in the top 5. A focused new site can plausibly reach the top 10 for the Polish UK terms in 1–4 months. GBP pack visibility depends mainly on verification, the 10–20 review thresholds and proximity.

### Cited Findings
- **Ahrefs (newer study):** of 1M random URLs first seen Sept 2023, **1.74%** reached the top 10 within a year (5.7% in 2017); **40.82%** of the pages that did rank got there within 1 month; **72.9%** of top-10 pages are older than 3 years (59% in 2017); the average #1 page is **5 years** old (2 years in 2017). An older Ahrefs estimate put it at 2–6 months for pages that do rank. *Older data, possibly outdated* — [Ahrefs](https://ahrefs.com/blog/how-long-does-it-take-to-rank/).
- **Niche evidence (Porter, 2 Dec 2026):** a YouTube video dated 13 Oct 2026 ranks #5 for "tworzenie stron internetowych uk"; "strony internetowe londyn/manchester" have no relevant page at all; "tworzenie stron internetowych uk" is KD 4 and current #1 pages average about 2–3 referring domains on "strona internetowa uk" (keyword_overview `avg_backlinks_info`).
- **Competitor link age:** most of dispace.uk's sampled backlinks were first seen in 2025–2026 (Porter `seo.backlinks_backlinks`), which suggests that site's link profile is young. Domain age was not checked.
- **Reviews:** Sterling Sky found a ranking boost on reaching 10 reviews (small sample) — [SER](https://www.seroundtable.com/google-local-reviews-number-34367.html). 47% of US consumers won't use a business with fewer than 20 reviews — [BrightLocal LCRS 2026](https://www.brightlocal.com/research/local-consumer-review-survey/).
- **Volatility windows:** core updates landed in Mar/May/Nov 2026 and spam updates in Mar/Jun/Aug/Sep 2026 — [Google Search Status Dashboard](https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history).

### Inferences (estimates, clearly not sourced facts)
- **Month 0–1:** site indexed, GBP verified (video). Brand + exact-match long tail ("tworzenie stron internetowych londyn", city pages) can start ranking in weeks given the empty SERPs.
- **Month 1–3:** top 10 for "tworzenie stron internetowych uk" (KD 4) is realistic with 10–20 quality referring domains + a strong dedicated page. "Strony internetowe uk" (320/mo) top 3 is harder, because dispace.uk and 22studio.co.uk hold 141–207 referring domains, and likely needs 3–6 months. Plan for the spring 2027 seasonal peak (Mar–Aug).
- **Maps pack:** for Polish terms, possible within 1–3 months after verification and about 10 reviews, given the thin candidate pool. For English "web designer [city]" terms, only near the home address. English trade-niche packs show listings with 0–3 reviews, so the review bar there is low.
- Expect ranking swings around core updates. Avoid launching big batches of pages just before or during an announced update. (Inference.)

### Gaps
- No study was found that measures time-to-rank specifically for low-KD local service terms or for non-English queries in the UK.
- Domain ages of dispace.uk, 22studio.co.uk and extraprofitmarketing.com were not checked (WHOIS not queried).
