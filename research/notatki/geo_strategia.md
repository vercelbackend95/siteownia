# GEO for a new UK web design and local SEO studio (PL + EN), late 2026 / 2027

Research date: 2 December 2026. Evidence labels used below:
- **[OFFICIAL]**: the platform's own documentation.
- **[SURVEY]**: consumer survey.
- **[CORRELATIONAL]**: large-sample observational study, which shows correlation and not cause.
- **[EXPERIMENT]**: controlled test.
- **[VENDOR]**: vendor research or vendor claim. The vendor has a commercial interest.
- **[PORTER-OBSERVED]**: my own live pull on 2026-12-02 through the Porter Metrics MCP (DataForSEO behind it). Each one names its action.

Anything dated before mid-2025 is flagged as **(possibly outdated)**.

Main caveat for all [PORTER-OBSERVED] answer tests: `seo.ai_optimization_llm_response` calls each vendor's **API model with web search on**. That is not the consumer app. Consumer ChatGPT, Gemini, Claude and Perplexity add location, personalisation, memory and different retrieval stacks, so treat these as indicative snapshots (n=1 per prompt and engine), not rankings.

---

## 1. Market data 2025-2026: AI assistant usage in the UK, AI for local services, AI Overviews prevalence and CTR, Polish-language availability

### Takeaway
More than half of UK adults (54%) used AI tools by late 2025, up from 31% a year earlier. In the US, AI became the third most-used source of local business recommendations in 2026 (45% of consumers). However, AI assistants recommend far fewer local businesses than the Google 3-pack, and AI Overviews cut organic CTR by roughly 35-58% where they appear. UK-specific "AI for local services" survey data does not exist in the sources I found. All local-AI behaviour data is US-based.

### Cited Findings
**UK usage (Ofcom)**
- [SURVEY] In Ofcom's Adults' Media Use and Attitudes 2026 (published 2 Apr 2026), 54% of UK adults now use AI tools such as ChatGPT, Copilot or Gemini, up from about 31% in 2025. Usage is 79% among 16-24s and 74% among 25-34s. Fieldwork ran 29 Sep to 28 Nov 2025 with n=7,533 adults aged 16+. Usage has not increased trust compared with 2023. — [Ofcom news page](https://www.ofcom.org.uk/media-use-and-attitudes/media-habits-adults/passive-social-media-use-ai-companionship-and-online-side-hustles-uk-adults-media-and-online-lives-revealed); [Ofcom Adults' Media Lives 2026 PDF](https://ofcom.org.uk/siteassets/resources/documents/research-and-data/media-literacy-research/adults/adults-media-use-and-attitudes-2026/adults-media-lives-2026-report.pdf)
- [OFFICIAL data / web panel] Ofcom Online Nation 2025 (published 10 Dec 2025) gives these traffic figures:
  - ChatGPT had 1.8bn UK visits in Jan-Aug 2025, against 368m in the same period of 2024, and 252m visits in August 2025 alone.
  - In the year to Aug 2025, UK visits grew 146% for Gemini, 138% for Claude and 100% for Perplexity. No absolute numbers are given for these.
  - Around 30% of Google searches show AI Overviews, and 53% of UK adults say they frequently see AI summaries.

  These figures come from search-result summaries of the Ofcom page and secondary coverage. I did not read the full PDF, so verify before quoting. — [Ofcom: From apps to AI search, 2025](https://www.ofcom.org.uk/media-use-and-attitudes/online-habits/from-apps-to-ai-search-how-the-uk-goes-online-in-2025); [Mobile World Live summary](https://www.mobileworldlive.com/ai-cloud/uk-users-turning-to-ai-search-with-chatgpt-dominating/)
- [SURVEY] Ofcom News Consumption 2026 (published 15 Sep 2026): 21% of UK adults used an AI app or service for news in the past month, and ChatGPT was the most used at 13%. — [Ofcom news report](https://www.ofcom.org.uk/media-use-and-attitudes/attitudes-to-news/one-in-five-brits-using-ai-to-keep-up-with-news)

**AI for finding local businesses (US data, the best available)**
- [SURVEY] BrightLocal Local Consumer Review Survey 2026 (published 11 Feb 2026; US only; n=1,002):
  - 45% of consumers used ChatGPT or other generative AI for local business recommendations, up from 6% in 2025.
  - AI is now the third most-used source of recommendations, after Facebook and Google.
  - 40% trust AI recommendations and 32% do not. 42% trust them as much as traditional reviews.
  - Use of Google for reading reviews fell to 71% (from 83%). Apple Maps rose to 27% (from 14%).
  - 82% read AI-generated review summaries.

  — [BrightLocal LCRS 2026](https://www.brightlocal.com/research/local-consumer-review-survey/)
- [SURVEY, secondary] A separate BrightLocal Consumer Search Behavior survey reportedly found that 75% of US consumers who used AI to find a local business checked Google or Maps before contacting it. I saw this only in a search summary and did not verify it. — [eMarketer](https://www.emarketer.com/content/shoppers-use-ai-find-local-businesses--then-double-check-on-google)
- [SURVEY] Yext surveyed 2,237 adults in the US, UK, France and Germany (Mar 20 to Apr 6 2025) on AI tool usage **(possibly outdated)**. It reports ChatGPT as the primary AI tool for local research in every market. — [Yext blog Oct 2025](https://www.yext.com/blog/ai-citations-86-percent-of-sources-are-brand-managed); [Yext 2026 consumer search behaviours page](https://www.yext.com/go/explore-consumer-search-behaviors-data-2026/)
- [CORRELATIONAL/VENDOR] SOCi 2026 Local Visibility Index (350,000+ locations of 2,751 multi-location brands, mostly US):
  - Share of locations recommended: ChatGPT 1.2%, Gemini 11%, Perplexity 7.4%. The same brands appeared in the Google local 3-pack 35.9% of the time.
  - Business info accuracy was about 68% on ChatGPT and Perplexity, against 100% on Gemini, which reads Google Maps.

  — [Search Engine Land](https://searchengineland.com/ai-local-visibility-report-2026-468085); [SOCi 2026 LVI PDF](https://golocal.soci.ai/rs/355-TUF-572/images/SOCi%202026%20LVI.pdf?version=0)

**AI Overviews: how often they appear, and their effect on CTR**
- [CORRELATIONAL] Ahrefs (update published Feb 2026, Dec 2025 data, 150k keywords with AIO against 150k informational keywords without):
  - When an AI Overview is present, the #1 result's CTR is about 58% lower. The spring 2025 study found 34.5%.
  - Position 2 loses about half its clicks. Position 10 loses nearly 20%.

  — [Ahrefs](https://ahrefs.com/blog/ai-overviews-reduce-clicks-update/); [Business Wire release, 18 May 2026](https://www.morningstar.com/news/business-wire/20260518322756/new-research-googles-ai-overviews-now-cost-websites-58-of-their-clicks)
- [CORRELATIONAL] Ahrefs France (Sep 2026) found a CTR decline of 23.1%. The same piece cites Seer Interactive at -49.4% to -65.2%, Authoritas at -47.5% and Kevin Indig at more than -50%. I did not read Seer's primary report. — [Ahrefs France](https://ahrefs.com/blog/ai-overviews-france-impact/)
- [VENDOR, secondary] BrightEdge reports AIO on about 48% of tracked queries in Feb 2026, up from about 31% a year earlier. This comes from a search summary and I did not verify it on BrightEdge's own page. — [SEJ coverage](https://www.searchenginejournal.com/google-ai-overviews-surges-across-9-industries/)
- [VENDOR] Whitespark found AIO on about 15% of simple local-intent queries (e.g. "tacos san francisco"), against 92% of informational-intent queries. Other summaries quote 68% for "local searches" with different definitions, so the local numbers conflict. — [Whitespark case study](https://whitespark.ca/blog/case-study-the-prevalence-of-ai-overviews-in-local-search/)
- [OFFICIAL] Google says AI Overviews "appear only when Google judges them to add value beyond classic results", so they often don't trigger. — [Google Search Central: AI features and your website](https://developers.google.com/search/docs/appearance/ai-features)

**AI Mode, AI Overviews and the Polish language**
- [OFFICIAL] On 7 Oct 2025 Google launched AI Mode in "more than 35 new languages" and 40+ new countries, bringing it to "over 200 countries and territories". The blog post does not list the languages. — [Google blog](https://blog.google/products/search/ai-mode-expands-languages-locations/)
- [Secondary] Coverage says Polish was in the Oct 2025 batch, Poland was among the rollout countries, and a Feb 2026 batch of 53 more languages also lists Polish. Google Poland has a launch post titled "Wprowadzamy Tryb AI w Polsce". — [SE Roundtable Oct 2025](https://www.seroundtable.com/google-ai-mode-expands-40232.html); [SE Roundtable 53 languages](https://seroundtable.com/google-expands-ai-mode-to-53-new-languages-40958.html); [Google PL blog](https://blog.google/intl/pl-pl/nowosci-produktowe/wyszukiwarka-google-wprowadzamy-tryb-ai-w-polsce/)
- [PORTER-OBSERVED] DataForSEO's LLM-mentions dataset rejected `language_code: "pl"` with `location: United Kingdom` (error "Invalid Field: 'language_code'"). Polish-language AI Overview answers for UK users are therefore not tracked in that dataset. This is a data-coverage limit, not proof that Polish AIO doesn't exist in the UK. — Porter action `seo.ai_optimization_llm_mentions_top_mentioned_domains`, 2026-12-02

**AI search volume for core keywords**

[PORTER-OBSERVED] `seo.ai_optimization_keyword_data_search_volume`, United Kingdom, en, latest month Nov 2026. This is DataForSEO's modelled AI search volume, not platform-reported data.

| Keyword | AI search volume, Nov 2026 | Trend |
|---|---|---|
| website for plumbers | 90 | 2-15/mo in Dec 2025-Aug 2026, then 82 in Sep and Oct 2026 |
| best web designer uk | 82 | 38 (Aug) → 98 → 110 → 82 |
| tradesman website | 20 | peak 88 in May 2026 |
| website for electricians | 15 | |
| web designer for small business | 6 | 25-29/mo in Dec 2025-Feb 2026 |
| website for builders | 2,234 | likely conflated with "website builders", so treat as unreliable |
| web design for tradesmen | no data | |
| web design for plumbers | no data | |
| affordable web design uk | no data | |
| polish web designer london | no data | |
| strony internetowe uk | no data | |
| strony internetowe londyn | no data | |

[PORTER-OBSERVED] In the UK Google AIO dataset (`seo.ai_optimization_llm_mentions_search_mentions`), AIO answers to these head questions carry these AI search volumes: "web designer" 6,600, "web designers near me" 5,400, "freelance web designer" 880, "e-commerce web designer(s)" 720-880.

### Inferences
- AI demand for the exact niche prompts is tiny in absolute numbers: tens of prompts per month in the UK for trades-website queries, and no measurable Polish-query volume. The value of GEO is high intent per prompt, not volume. It is also a hedge for a channel that BrightLocal and SOCi show growing very fast.
- AI Overviews are less likely to fire on simple local-intent queries than on informational ones (Whitespark). Commercial "best X for Y" and "how much does a website cost" queries are where an informational AIO and AI Mode answer is likely. Classic local pack and GBP still dominate "near me" queries.
- Because consumers cross-check AI recommendations on Google and Maps, AI visibility without a strong GBP and reviews will probably convert poorly. This is supported by the 75% figure, which is only secondary-sourced.

### Gaps
- No UK-specific survey found on the share of people using AI to find local tradespeople or suppliers. BrightLocal, SOCi and the 2026 Yext figures are US or multi-country.
- I did not retrieve Similarweb or Semrush UK traffic-share data for ChatGPT, Gemini, Copilot and Perplexity, or the full Ofcom Online Nation 2025 PDF.
- I could not confirm whether a UK-located user with Google set to Polish gets AI Mode or AIO answers in Polish. The Google blog doesn't list languages per country. Check the Google support page for AI Mode availability.
- No Pew-style UK survey on AI Mode usage specifically.

---

## 2. Sources: which index or backend each assistant uses, and which sources they cite for local recommendations

### Takeaway
Each engine pulls from a different stack:
- **Google surfaces** (AIO, AI Mode, Gemini) use Google's index plus Business Profile and Maps.
- **ChatGPT** runs a hybrid: OpenAI's own index ("Labrador", per one vendor investigation) plus Google results obtained through scrapers, Microsoft Web IQ/Bing, and licensed Yelp/Tripadvisor local data.
- **Copilot** uses Bing and Web IQ.
- **Perplexity** uses its own crawler (PerplexityBot).
- **Claude** has used Brave Search (2025 evidence).

Across large local studies, the **business's own website** is the single biggest cited source (42-58%). Next come GBP and Google (about 28.6%) and listings or directories (Yelp, Checkatrade-type sites). For UK trades queries, Google AIO leans heavily on google.com (Maps), Facebook, Checkatrade, YouTube, Yell, Reddit and Companies House.

### Cited Findings
**Backends**
- [OFFICIAL] Google: to appear as a link in AIO or AI Mode, "a page must be indexed and eligible to be shown in Google Search with a snippet". Both features use "query fan-out", "issuing multiple related searches across subtopics and data sources". Google also tells owners to keep Business Profile and Merchant Center details current. — [Google Search Central](https://developers.google.com/search/docs/appearance/ai-features)
- [OFFICIAL] OpenAI: OAI-SearchBot "is used to surface websites in search results in ChatGPT's search features". Sites opted out "will not be shown in ChatGPT search answers", though they may still appear as navigational links. GPTBot is used for training only, and "Each setting is independent of the others". ChatGPT-User handles user-triggered fetches and "is not used to determine whether content may appear in Search". robots.txt changes take about 24h. — [OpenAI crawlers docs](https://developers.openai.com/api/docs/bots)
- [VENDOR] Peec AI (Sep 2026) reports that ChatGPT search draws on OpenAI's own index ("Labrador") plus "at least eight external providers — not from Bing alone". The providers it names:
  - Bright Data, which scrapes Google web results and Google Maps local listings.
  - Oxylabs, which scrapes Google.
  - A third SERP scraper.
  - Yelp and Tripadvisor, as licensed local data.
  - Internal pipes that route to business websites, Facebook pages and Google Maps.
  - Microsoft Web IQ, which also powers Copilot.

  A test showed a zero-traffic site getting Google Search Console impressions when ChatGPT was asked about it. Bing appears mainly in Deep Research. — [Peec research: ChatGPT search result providers](https://docs.peec.ai/research/chatgpt-search-result-providers)
- [VENDOR] Ahrefs describes ChatGPT as a likely hybrid that pulls Google SERPs, Bing SERPs, its own index and third-party APIs, then re-ranks. — [Ahrefs: Where does ChatGPT get its information](https://ahrefs.com/blog/where-does-chatgpt-get-its-information/)
- [Secondary, (possibly outdated, 2024)] At launch, ChatGPT Search was reported to be powered mainly by Bing. — [SE Roundtable](https://www.seroundtable.com/google-ads-product-campaign-view-report-38345.html)
- [Secondary] OpenAI has a Yelp licensing deal covering reviews, ratings, photos and business details. A 10-query spot check (San Francisco, 4 Aug 2026) found no visible Yelp citations, but did find Angi, Thumbtack and Tripadvisor. — [Search Engine Land](https://searchengineland.com/openai-yelp-deal-483326); [WebFX](https://www.webfx.com/blog/ai/yelp-chatgpt/)
- [OFFICIAL/secondary] On 10 Nov 2026 OpenAI launched "Businesses in ChatGPT" (beta). Businesses can claim and verify a profile (phone, email, domain TXT record, or Shopify), edit their info, and see 28-day mentions and clicks. OpenAI says claiming "carries no guarantee of better placement". Eligibility is "in markets where ChatGPT operates and OpenAI supports the required verification". Business Agents are US-only, and local stores can claim only an existing US listing. UK eligibility for local businesses is unclear. — [VentureBeat](https://venturebeat.com/technology/openai-lets-you-claim-your-business-in-chatgpt-and-set-up-a-custom-agentic-ai-customer-sales-rep)
- [Secondary, (possibly outdated, Mar 2025)] Anthropic added Brave Search to its subprocessor list (19 Mar 2025), and Claude's citations matched Brave results exactly. — [TechCrunch](https://techcrunch.com/2025/03/21/anthropic-appears-to-be-using-brave-to-power-web-searches-for-its-claude-chatbot/); [Simon Willison](https://simonwillison.net/2025/Mar/21/anthropic-used-brave)
- [OFFICIAL] Anthropic bots:
  - Claude-SearchBot indexes content to improve search results.
  - Claude-User fetches pages for user queries. Blocking it "may reduce your site's visibility for user-directed web search".
  - ClaudeBot collects training data.

  — [Claude support: robots.txt controls](https://support.claude.com/en/articles/8896518-robots-txt-controls)
- [OFFICIAL] Perplexity: PerplexityBot is "designed to surface and link websites in search results on Perplexity" and is not used for training. Perplexity-User handles user-triggered fetches and "generally ignores robots.txt rules". Cloudflare Bot Fight Mode can still challenge these bots. — [Perplexity bots docs](https://docs.perplexity.ai/guides/bots)
- [OFFICIAL] Microsoft: IndexNow keeps content fresh "across search and AI experiences". Copilot "break[s] content down… into smaller, structured pieces". — [Microsoft Advertising blog, Oct 2025](https://about.ads.microsoft.com/en/blog/post/october-2025/optimizing-your-content-for-inclusion-in-ai-search-answers); [Bing blog: sitemaps in AI search, Jul 2025](https://blogs.bing.com/webmaster/July-2025/Keeping-Content-Discoverable-with-Sitemaps-in-AI-Powered-Search)

**Which sources get cited for local recommendations**
- [CORRELATIONAL/VENDOR] BrightLocal Local AI Search study (16 Sep 2026; ChatGPT, AI Mode and AIO; about 200k local prompts, about 1.97M citations, about 1,300 locations; US examples, country not stated):
  - **Source shares:** business websites 42% of citations. 93% of the 116k unique cited domains are business sites. GBP 28.6% (cited for 94% of businesses), Yelp 9.5%, Facebook 2.2%, Tripadvisor 1.8%.
  - **How each engine behaves:** ChatGPT names about 4.1 businesses per answer, relies on Yelp and Bing more than GBP, and is the most volatile. AI Mode names about 3.5 and AIO about 2.5.
  - **Consistency:** answer sets overlap only 21-33% between repeat runs. A business that appears once reappears about 50% of the time. ChatGPT overlaps only 19-20% with the Google surfaces.
  - **Maps versus AI:** Google Maps mentioned tracked businesses in 66% of searches, against 32-38% for the AI platforms.
  - **Business type:** service-area businesses had a lower mention rate (29.4%) than storefronts (33.6%).

  — [BrightLocal local AI visibility study](https://www.brightlocal.com/research/local-ai-visibility-study/)
- [CORRELATIONAL/VENDOR] Yext (9 Oct 2025; 6.8M citations from 1.6M answers on Gemini, OpenAI and Perplexity):
  - **Source shares:** 44% websites, 42% listings, 8% reviews and social, 6% news, forums and other. Reddit and general forums are about 2%.
  - **Engine differences:** Gemini favours first-party sites, OpenAI leans on third-party listings, and Perplexity uses a mix including reviews.
  - **Location:** all models factor in user location.

  — [Yext](https://www.yext.com/blog/ai-citations-86-percent-of-sources-are-brand-managed)
- [VENDOR, (possibly outdated, data Nov 2024)] BrightLocal found 58% of ChatGPT Search local sources were business websites and 15% directories. — [BrightLocal: Uncovering ChatGPT search sources](https://www.brightlocal.com/learn/local-seo/uncovering-chatgpt-search-sources/)
- [VENDOR, unverified] Local Falcon claims Bing Places is one of the biggest sources for ChatGPT local recommendations. This is a vendor claim and I did not verify it. — [Local Falcon](https://www.localfalcon.com/blog/chatgpt-local-search-data-sources-where-does-business-info-come-from)

**UK-specific data from Porter (Google AI Overviews dataset, UK, en)**
- [PORTER-OBSERVED] `seo.ai_optimization_llm_mentions_top_mentioned_domains` for keyword "website for plumbers" (scope any, platform google, UK, en) matched 2,940 AIO mentions across 5,334 domains. Effectively this covers UK plumber-related AIO answers. Top cited domains:

  | Domain | Mentions |
  |---|---|
  | www.google.com (Maps/GBP) | 1,489 |
  | facebook.com | 731 |
  | checkatrade.com | 525 |
  | youtube.com | 503 |
  | yell.com | 400 |
  | mapquest.com | 203 |
  | reddit.com | 203 |
  | instagram.com | 187 |
  | mybuilder.com | 178 |
  | Companies House | 152 |
  | trustatrader.com | 117 |
  | uk.indeed.com | 116 |
  | watersafe.org.uk | 105 |
  | uk.trustpilot.com | 104 |
  | en.wikipedia.org | 101 |
  | uk.linkedin.com | 88 |
  | business.google.com | 65 |

- [PORTER-OBSERVED] Same action, for AIO questions containing both "web design" and "website" (small sample, 26 mentions): youtube 15, wix 8, awwwards 8, reddit 6, webflow 6, canva 5, siteinspire 4, pixelish.co.uk 4, figma 4, clutch.co 2, quora 2. These are informational and inspiration queries, so builders and galleries dominate.
- [PORTER-OBSERVED] `seo.ai_optimization_llm_mentions_search_mentions`, question contains "web designer" (UK AIO, 275 matches), shows two patterns:
  - **"web designers near me"** (AI search volume 5,400): the AIO named three local studios, OA Design Services, NorthDelta Studio and Bombshell Design. Its only citations were google.com/searchviewer links, i.e. Google Business Profiles, and `is_web_search_based: false`.
  - **"web designer"** (6,600): the AIO cited YouTube, Coursera, BrainStation, a Facebook answer page, a UK agency blog (webdesignandseocompany.co.uk), a UK cost article (duport.co.uk "Average Cost of Website Design for Small Business UK | 2026"), Reed and the directory webdesign-info.co.uk.
- [PORTER-OBSERVED] `seo.ai_optimization_llm_mentions_target_metrics` (UK AIO, en): a target of yell.com shows www.yell.com as a source in about 99,753 AIO mentions in the dataset, co-cited mainly with google.com, facebook.com, instagram.com, mapquest.com, Companies House, LinkedIn and Trustpilot.
- [PORTER-OBSERVED] The ChatGPT LLM-mentions dataset is **US-only**: location 2840. `location_name: United Kingdom` was rejected with "Invalid Field: 'location_name'". A US ChatGPT pull for "web design for tradesmen" returned only 4 irrelevant mentions (workwear and Australian agencies). — `seo.ai_optimization_llm_mentions_top_mentioned_domains`

### Inferences
- **For "near me" or local-pack-style prompts** on Google surfaces, the GBP is the citation. The Porter AIO example cited only GBP entries. A web studio with no GBP is invisible there regardless of its website.
- **For "best / affordable / which company" prompts** across ChatGPT, Claude and Perplexity, cited sources are mostly company landing pages and "best X" listicles (see Q4 tests). GBP matters less here.
- **For UK trades**, the AIO source mix shows these are the trusted entity hubs for UK local services: Checkatrade, Yell, MyBuilder, TrustATrader, Facebook, Companies House and Trustpilot. A studio can claim free profiles on Yell, Companies House (automatic if Ltd), Trustpilot, Facebook, LinkedIn and Clutch. Those profiles corroborate the entity across sources.
- **Optimising one engine doesn't cover the others.** Cross-engine overlap is low: about 19-29% in BrightLocal, and visible in my Porter tests below. Bing/Web IQ, Google and the business's own site must all be covered.

### Gaps
- No OpenAI statement on the share of ChatGPT queries served by each provider. Peec's analysis is a single vendor's.
- No primary 2026 confirmation that Claude still uses Brave. The evidence is from March 2025.
- No evidence found for Apple Business Connect being used by ChatGPT, Gemini or Perplexity. It matters for Apple Maps and Siri; BrightLocal shows Apple Maps review use at 27% in the US.
- No Whitespark AI-citation study found. No Clutch-specific AI citation share found.
- UK eligibility of "Businesses in ChatGPT" for local service businesses is unverified.

---

## 3. Porter Metrics checks: who gets mentioned and cited, competitor visibility, live answers

### Takeaway
None of the named Polish competitors (mksites.uk, stronywwwlondyn.co.uk, STRONY123) appear in Google AIO data or in any of the six live AI answers I captured. Polish-query answers are won by small studios with a dedicated page titled close to the query, "Strony internetowe dla polskich firm w UK/Londynie". English trades-query answers are won by niche trades studios with price-in-title landing pages and by self-published "best X for tradesmen 2026" listicles.

### Cited Findings
**Competitor checks**
- [PORTER-OBSERVED] `seo.ai_optimization_llm_mentions_target_metrics` (Google AIO, UK, en) returned **0 mentions** for mksites.uk and for stronywwwlondyn.co.uk. A combined target with tradesitesuk.com and yell.com also returned 0, probably because multiple targets are AND-ed.
- [Web search] I could not identify a domain for "STRONY123". The nearest match is "Strony Internetowe UK" (stronyinternetowe.uk; Clutch profile in Little Hulton/Manchester, founded 2004). — [Clutch profile](https://clutch.co/profile/strony-internetowe-uk); [Sortlist](https://www.sortlist.com/agency/strony-internetowe-uk)

**Live answer tests** (`seo.ai_optimization_llm_response`, web_search=true, 2026-12-02, n=1 each, API models)

**A. ChatGPT (gpt-5.5), EN: "best web designer for plumbers and tradesmen in the UK… affordable… recommend specific companies"**
- Recommended:
  - Plumber Web Design (£79/mo), cited via a listicle (below).
  - Show Up London (£37/mo).
  - Bluewing Digital (£50/mo + VAT).
  - STONEXA (from £295).
  - Trade Sites UK (gettradesites.co.uk, £49/mo).
  - Busywebs (£25/mo).
- Cited URLs (each with `utm_source=openai`): localadder.co.uk/blog/best-website-seo-companies-tradesmen, showuplondon.co.uk/websites-for-trades, bluewing.digital/web-design-for-tradesmen, stonexa.co.uk/websites-for-plumbers, gettradesites.co.uk/plumber-website, busywebs.co.uk/tradesmen-websites.
- The top source, localadder.co.uk, is a **vendor-written comparison**: "11 Compared on Price", dated 8 Nov 2026. The author runs Local Ladder and ranks it 7th, disclosing that openly.
- Fan-out queries: "UK plumber web design affordable websites tradesmen", "web design for tradesmen UK plumbers affordable", "plumber website design UK fixed price".
- The retrieved pool (about 36 results) also included:
  - plumberwebdesign.co.uk, pagewright.co.uk, webdesigntradesmen.co.uk, browserworkbench.co.uk, itrades.co.uk and brightray.co.uk.
  - Reddit threads from r/website_ideas, r/smallbusinessuk and r/webdesign. One is a plumber asking for UK trades web designers, where a designer pitched in the comments.
  - YouTube, PDFs and Wikipedia.

**B. Claude (claude-sonnet-5-5), EN: "Best web designer for plumbers in the UK? Recommend specific companies…"**
- Recommended: Gee Web Design (from £250), Dot It Media (£349-£499), Jamie Grand (£0 upfront + £45/mo), Plumber Web Design (£79/mo) and Indigo Ross (Suffolk/Essex).
- Sources: geewebdesign.com/plumber-website-design, dotitmedia.co.uk/web-design-for-plumbers, jamiegrand.co.uk/blog/plumber-website-design, plumberwebdesign.co.uk (homepage and blog), indigoross.co.uk, and the listicle sonickmarketing.com "10 Best UK Designs".
- Claude explicitly hedged that "most of the evidence comes from the companies' own websites". It also flagged one source's commercial interest and the 11-month-old pricing on another.
- Fan-out: "best web design for plumbers UK", "affordable plumber website design UK 2026".

**C. Perplexity (sonar-pro), EN: "Affordable website for tradesmen UK — which web design companies…for a small builder or electrician?"**
- Recommended: Wright Designs Studio (£350), Trades Website Design (£399), Gee Web Design (£495-£600), Plexaweb (£300+), ITrades (£999) and Web Design Tradesmen (£99/mo).
- Sources included the listicle seoengico.com "Best Web Design Agencies for Tradesmen in 2026" (dated 2026-11-30). In it the vendor ranks its own agency #1 and says so.
- Its 10 search results were mostly dated within the previous 3 weeks (15-30 Nov 2026).

**D. Perplexity (sonar-pro), PL: "Kto robi strony internetowe dla polskich firm w Londynie? Polec konkretne firmy."**
- Recommended: Extra Profit Marketing, RobieStrony (robiestrony.co.uk/regions/south-east/londyn, dated 2026-11-30), MAC LEE DESIGNS UK and Worcester Webmaker.
- Also cited English London listicles: Clutch London rankings, pixelbricksdesign.co.uk, wearetenet.com, expertsure.com and webdesignreviews.co.uk.

**E. ChatGPT (gpt-5.5), PL, same Polish prompt**
- Recommended:
  - Doman Web Design Studio (maciejdoman.co.uk; "from £499"; GBP optimisation from £99).
  - Dispace (dispace.uk/strony-internetowe-londyn).
  - WOH Group (woh.group/strony-internetowe-dla-polskich-firm-w-uk).
  - Stronik (stronik.pl/uk).
  - Alicja Kozłowska (alicjakozlowska.com/pl/oferta).
  - StronyInternetowe.uk.
  - SmartStrona (smartstrona.com/strony-internetowe-dla-polskich-firm-w-uk).
  - 22SEO / 22 Studio (22seo.co.uk).
  - A londynek.net classified ad ("od £299").
- Fan-out: "strony internetowe dla polskich firm Londyn agencja", "**Polish web design agency London** strony internetowe" (mixed English and Polish), "projektowanie stron internetowych Londyn polska firma".
- The pool also contained the polskiestrony.co.uk directory (category "Marketing i reklama"), tomaszstudio.co.uk, proadax.pl and a Reddit user profile of WorcesterWebMaker.

**F. Gemini (gemini-3.1-pro-preview), PL, same prompt**
- Recommended: Extra Profit Marketing, Alfamedio LTD (alfamedio.co.uk/tworzenie-stron-internetowych-uk, from £799), Webnim, SLT Media and 22 Studio (22studio.co.uk/strony-internetowe-londyn-projektowanie-stron). It also cited maciejdoman.co.uk.
- Fan-out: "polska agencja interaktywna w Londynie", "\"strony internetowe\" \"Londyn\" polska firma", "tworzenie stron www dla polskich firm w Londynie".

**Cost of these Porter calls (observed)**

| Call | Cost |
|---|---|
| ChatGPT gpt-5.5 answer | about $0.094-0.107 |
| Gemini 3.1 pro answer | about $0.056 |
| Claude sonnet-5-5 answer | about $0.051 |
| Perplexity sonar-pro answer | about $0.014-0.015 |
| LLM-mentions aggregate query | about $0.10-0.125 |

### Inferences
- **Polish-side winners share one pattern.** Each has a dedicated URL whose title and H1 mirror the query: "Strony internetowe dla polskich firm w UK", "Strony internetowe Londyn — web design dla polskich firm", "Tworzenie stron internetowych dla polskich firm w Londynie". Most also have an entity-style "who we are, where, since when, for whom, price from" paragraph. The established Polish competitors named in the brief are absent in all engines. The Polish AI niche is therefore **not locked** by them, and a new site can realistically enter within weeks if crawled and indexed (anecdotal, n=3 engines).
- **Engines barely agree.** Only Extra Profit Marketing (Perplexity + Gemini), 22 Studio/22SEO (ChatGPT + Gemini) and Doman (ChatGPT + Gemini) appear in more than one of the three Polish answers. That mirrors BrightLocal's 19-33% overlap figures, so each engine needs separate tracking.
- **English trades answers lean on prices and lists.** Every recommended company exposes a **price in the title or H1** ("From £295", "£49/m", "£350 all in"). At least two answers were seeded by **vendor-authored, disclosed "best X 2026" comparison listicles**. Publishing an honest, dated comparison of UK trades web-design options, with the studio included and disclosed, is an observed path to citation.
- **ChatGPT can surface a dedicated Polish page from English searches.** It fans out Polish queries into partly English searches ("Polish web design agency London"). A bilingual or English landing page that states "Polish web design agency London" is therefore also retrievable for Polish prompts.

### Gaps
- n=1 run per engine and prompt. BrightLocal shows only 20-33% run-to-run overlap, so repeat each prompt 3-5 times before drawing conclusions.
- No ChatGPT LLM-mentions data for the UK (dataset is US-only). No Polish-language AIO data for the UK.
- I did not run Microsoft Copilot (no Porter action for it), Google AI Mode (DataForSEO AIO data covers AI Overviews; AI Mode not tested) or the consumer apps.
- I did not run `search.perplexity_research` / `perplexity_search` separately. The Perplexity answers above come via DataForSEO's Perplexity sonar-pro endpoint.

---

## 4. What measurably raises the probability of being cited by AI

### Takeaway
- **Controlled evidence.** The only controlled evidence is the Princeton/KDD 2024 GEO paper: adding quotations, statistics and cited sources raised visibility by about 30-40%, mostly for lower-ranked pages, while keyword stuffing hurt.
- **Correlational evidence.** Large-sample studies show off-site **brand mentions** (web and YouTube) correlate far more with AI visibility than backlinks do.
- **Official guidance.** Google says no special markup, files or schema are needed.
- **llms.txt.** It is essentially unused by AI search crawlers.
- **robots.txt.** The search bots (Googlebot, Bingbot, OAI-SearchBot, PerplexityBot, Claude-SearchBot and Claude-User) must be allowed. Training bots can be blocked without affecting search citations, though Google-Extended also affects grounding in "some of Google's other systems".

### Cited Findings
**Content-level evidence (experimental)**
- [EXPERIMENT] Aggarwal et al., "GEO: Generative Engine Optimization" (arXiv 2311.09735; v3 28 Jun 2024; accepted to KDD 2024) **(possibly outdated: GPT-3.5 engine and 2024 Perplexity)**. Results on GEO-bench, change in position-adjusted word count:

  | Method | Change |
  |---|---|
  | Quotation Addition | about +41% (paper's figure) |
  | Statistics Addition | about +33% |
  | Fluency | about +29% |
  | Cite Sources | about +28% |
  | Keyword Stuffing | about -9% |

  - **Lower-ranked sources gain most.** For rank-5 sources: Cite Sources +115.1%, Quotation +99.7%, Statistics +97.9%. Rank-1 sources lost 20-30%.
  - **Perplexity.ai test** (200 samples): Quotation about +21-22% (word count), Statistics +37% (subjective impression).
  - **Limitations:** two engines only, GPT-3.5 judge, noisy labels.

  — [arXiv abstract](https://arxiv.org/abs/2311.09735); [arXiv HTML full text](https://arxiv.org/html/2311.09735v3)

**Brand signals (correlational)**
- [CORRELATIONAL] Ahrefs, 75k brands (26 May 2025) **(possibly outdated)**. Spearman correlation with AI Overview brand visibility:

  | Factor | Correlation |
  |---|---|
  | Branded web mentions | 0.664 |
  | Brand anchors | 0.527 |
  | Branded search volume | 0.392 |
  | Domain Rating | 0.326 |
  | Referring domains | 0.295 |
  | Backlinks | 0.218 |

  Top-quartile brands by mentions averaged 169 AIO mentions, against 14 for the next quartile and 0-3 for the bottom half. 26% of brands had zero AIO mentions. — [Ahrefs](https://ahrefs.com/blog/ai-overview-brand-correlation/)
- [CORRELATIONAL] The Ahrefs follow-up (12 Dec 2025) covered ChatGPT, AI Mode and AIO. YouTube mentions had the strongest correlation (about 0.737), web mentions mattered across all platforms, and link metrics were very weak. — [Ahrefs (DE version)](https://ahrefs.com/de/blog/ai-brand-visibility-correlations/)
- [VENDOR] Yext: 86% of citations come from brand-managed or influenceable sources (websites, listings, reviews). — [Yext](https://www.yext.com/blog/ai-citations-86-percent-of-sources-are-brand-managed)

**Official guidance on structure and markup**
- [OFFICIAL] Google says:
  - "There are no additional requirements to appear in AI Overviews or AI Mode, nor other special optimizations necessary."
  - "You don't need to create new machine readable files, AI text files, or markup."
  - "There's also no special schema.org structured data that you need to add."

  The basics it recommends: allow crawling (including at the CDN), use internal links, provide textual content, keep structured data consistent with visible text, and keep Business Profile current. — [Google Search Central](https://developers.google.com/search/docs/appearance/ai-features)
- [OFFICIAL] Microsoft recommends clear H1-H3 headings matching specific questions, schema markup and IndexNow for freshness. — [Microsoft Advertising blog, Oct 2025](https://about.ads.microsoft.com/en/blog/post/october-2025/optimizing-your-content-for-inclusion-in-ai-search-answers)

**llms.txt**
- [CORRELATIONAL] Ahrefs log analysis of 137,210 domains (May 2026 data): 97% of llms.txt files got zero requests. 77% of bots fetching llms.txt aren't AI tools at all, and the top AI fetchers were Claude-Code and GPTBot, i.e. coding and training bots rather than AI search. — [Ahrefs llms.txt study](https://ahrefs.com/blog/llmstxt-study/); [SEJ coverage](https://www.searchenginejournal.com/97-of-llms-txt-files-got-no-requests-ahrefs-data-shows/)
- [Secondary] An Optimizely roundup of studies found 84 llms.txt requests in more than 62,100 AI-bot visits, and 408 in more than 500M AI-bot visits over 90 days. — [Optimizely](https://www.optimizely.com/field-notes/articles/does-llms-txt-work/)

**robots.txt: what to allow**
- [OFFICIAL] Each bot's role:

  | Bot | Role | Must allow to be cited? |
  |---|---|---|
  | Googlebot | Indexing for Google Search, AIO and AI Mode | Yes |
  | Google-Extended | AI training and grounding in "some of Google's other systems" | Only if Gemini-app visibility matters |
  | OAI-SearchBot | ChatGPT search results | Yes |
  | GPTBot | OpenAI training only | No |
  | ChatGPT-User | User-initiated fetches | Not used for search inclusion |
  | PerplexityBot | Perplexity search results | Yes, also whitelist its IP ranges in any WAF |
  | Perplexity-User | User-initiated fetches; ignores robots.txt | n/a |
  | Claude-SearchBot | Indexing for Claude search | Yes |
  | Claude-User | Fetches for user queries | Yes |
  | ClaudeBot | Anthropic training only | No |

  — [Google](https://developers.google.com/search/docs/appearance/ai-features); [OpenAI](https://developers.openai.com/api/docs/bots); [Perplexity](https://docs.perplexity.ai/guides/bots); [Anthropic](https://support.claude.com/en/articles/8896518-robots-txt-controls)
- [OFFICIAL, secondary] Bing's rewritten Webmaster Guidelines say NOARCHIVE prevents content from being used in Copilot answers and grounding. — [SEJ: Bing adds GEO to guidelines](https://www.searchenginejournal.com/bing-adds-geo-to-official-guidelines-expands-ai-abuse-definitions/)

**Other factors seen in this session**
- [PORTER-OBSERVED] Freshness and dates: almost all pages cited in the six live tests were recently updated or crawled. Bluewing showed "Last updated 19 November 2026". The localadder listicle was dated 8 Nov 2026. Perplexity's result pool was dated mostly 15-30 Nov 2026. RobieStrony's Polish page was dated 2026-11-30. This is anecdotal, not a controlled study.
- [PORTER-OBSERVED] Reddit and listicles: ChatGPT's pool for the trades query included 6+ Reddit threads. Google AIO cited Reddit 203 times in the UK plumber dataset and ranked it #1 source for "freelance web designer". Vendor "best of 2026" listicles were cited by ChatGPT and Perplexity.
- [CORRELATIONAL] Reviews and NAP: BrightLocal and Yext show GBP and listings at about 28-42% of local citations. SOCi shows Gemini's 100% data accuracy comes from Google Maps, while ChatGPT and Perplexity were about 68% accurate. That makes consistent NAP across Yelp, Yell and others plausibly relevant for those two engines. — [SOCi via SEL](https://searchengineland.com/ai-local-visibility-report-2026-468085)

### Inferences
- **Content.** Answer-first service pages that contain concrete numbers (prices from £X, delivery in N days, number of sites built, a review count) plus short attributable quotes (client testimonials with name, trade and town) are the closest thing to evidence-based on-page GEO: Princeton's stats, quotes and citations. A new, low-ranked domain is exactly the case where the paper saw the largest gains.
- **Off-site brand mentions beat link building**, per Ahrefs' correlations. Cheap, attainable mentions include:
  - Clutch, Yell, Trustpilot and Companies House profiles.
  - Polish diaspora directories such as polskiestrony.co.uk and a londynek.net business listing. Both appeared in ChatGPT's Polish retrieval pool.
  - Reddit answers in r/smallbusinessuk, r/webdesign and trade subreddits, given as genuine help and not spam.
  - YouTube videos, e.g. "what a plumber website should include", which matches the YouTube 0.737 correlation and YouTube's #4 rank in UK plumber AIO.
  - A disclosed comparison listicle on the studio's own blog.
- **Don't spend time on llms.txt.** Spend it on making sure Cloudflare or other WAF bot protection isn't blocking OAI-SearchBot, PerplexityBot or Claude-SearchBot.
- **Schema is optional for Google** but cheap: LocalBusiness/ProfessionalService, Offer with price, FAQPage, Review. Microsoft explicitly recommends it. Keep it consistent with visible text, as Google requires.

### Gaps
- No controlled 2025-2026 study isolating the effect of FAQ blocks, comparison pages, Wikidata entries or schema on AI citation. Wikipedia is not realistic for a new micro-studio, and I found no evidence on Wikidata for small businesses.
- No primary Seer Interactive brand-mention study retrieved.
- Mueller's llms.txt quotes are second-hand (via an Optimizely write-up). Google's official doc line ("no machine readable files, AI text files") is the primary evidence.
- Cloudflare's default AI-crawler blocking for new domains (reportedly since mid-2025) was not verified in this session. Check the dashboard setting directly.

---

## 5. Official guidance: Google, Bing/Copilot, OpenAI, Bing Places and Apple Business Connect

### Takeaway
- **Google:** standard SEO fundamentals plus an indexable, snippet-eligible page. Nothing AI-specific is required.
- **Microsoft:** structure content into question-matching headings, use schema, submit via IndexNow plus sitemaps, and monitor in Bing Webmaster Tools' AI Performance report.
- **OpenAI:** allow OAI-SearchBot. In Nov 2026 it also launched "Businesses in ChatGPT" claimable profiles (beta; UK local eligibility unclear; no ranking boost promised).
- **Bing Places and Apple Business Connect:** I found no official statement linking either to AI assistant citations. Only vendor claims exist for Bing Places.

### Cited Findings
- [OFFICIAL] Google Search Central "AI features and your website" (no last-updated date shown on the fetched content):
  - Eligibility requires "indexed and eligible to be shown in Google Search with a snippet".
  - Controls are nosnippet, data-nosnippet, max-snippet and noindex.
  - AIO and AI Mode traffic is counted in Search Console Performance under "Web".
  - Google says AIO clicks "tend to be higher quality".

  — [Google](https://developers.google.com/search/docs/appearance/ai-features)
- [OFFICIAL] Microsoft (Oct 2025): Copilot parses pages into smaller structured pieces. It recommends headings matched to questions and schema markup. — [Microsoft Advertising](https://about.ads.microsoft.com/en/blog/post/october-2025/optimizing-your-content-for-inclusion-in-ai-search-answers)
- [OFFICIAL] Bing (Jul 2025): IndexNow keeps information fresh "across search and AI experiences", combined with sitemaps. — [Bing Webmaster blog](https://blogs.bing.com/webmaster/July-2025/Keeping-Content-Discoverable-with-Sitemaps-in-AI-Powered-Search)
- [Secondary] Bing's Fabrice Canel: optimise for AI search by following SEO guidelines. — [SE Roundtable](https://www.seroundtable.com/bing-ai-search-seo-guidelines-39866.html)
- [OFFICIAL] OpenAI crawler docs: blocking OAI-SearchBot removes a site from ChatGPT search answers, and changes take about 24h. — [OpenAI](https://developers.openai.com/api/docs/bots)
- [OFFICIAL/secondary] OpenAI "Businesses in ChatGPT" beta (10 Nov 2026):
  - Free at launch.
  - Verification by business phone, email, domain or Shopify, plus a Persona identity check.
  - Shows 28-day mentions, clicks and topics.
  - "No guarantee of better placement".
  - Local stores can claim only existing US listings.

  — [VentureBeat](https://venturebeat.com/technology/openai-lets-you-claim-your-business-in-chatgpt-and-set-up-a-custom-agentic-ai-customer-sales-rep)
- [VENDOR] Peec reports that ChatGPT routes some results through Microsoft Web IQ, which also powers Copilot. Bing and Web IQ visibility therefore plausibly feed both Copilot and part of ChatGPT. — [Peec](https://docs.peec.ai/research/chatgpt-search-result-providers)
- [VENDOR, unverified] Local Falcon says Bing Places is a major ChatGPT local data source and that there is no direct GBP integration. — [Local Falcon](https://www.localfalcon.com/blog/chatgpt-local-search-data-sources-where-does-business-info-come-from)
- [SURVEY] Apple Maps' use for reading reviews rose to 27% in the US (2026). This is indirect relevance for Apple Business Connect. — [BrightLocal LCRS 2026](https://www.brightlocal.com/research/local-consumer-review-survey/)

### Inferences
- **Free setup steps that cover every official channel:**
  1. Google Search Console plus GBP, with service-area business settings and the right categories.
  2. Bing Webmaster Tools, with IndexNow on and the GSC import.
  3. A Bing Places listing, which is free and quick to import from GBP. This is low cost even though the evidence is only vendor-level.
  4. Apple Business Connect, free; its benefit for AI is unproven.
  5. Check eligibility for Businesses in ChatGPT.

### Gaps
- OpenAI has no "publisher/merchant guidance" for local service businesses beyond the crawler docs and Businesses in ChatGPT. Merchant guidance concerns product feeds and doesn't apply to a services studio.
- No official Microsoft statement that Bing Places data feeds Copilot answers, although it is plausible.

---

## 6. Measuring GEO cheaply

### Takeaway
A small studio can measure GEO for under about £20/month:
- Google Search Console's generative-AI impressions report (since May 2026; impressions only).
- Bing Webmaster Tools' AI Performance report (citations in Copilot and Bing, no clicks).
- GA4 referral segments for chatgpt.com, perplexity.ai, gemini.google.com, copilot.microsoft.com and claude.ai.
- A fixed prompt set re-run weekly across engines, either manually or via Porter/DataForSEO API calls at about $0.01-0.11 per answer.

Paid trackers start at about $29/month (Otterly Lite). Peec starts at about €89-95/month, and Profound is mostly sales-led.

### Cited Findings
- [OFFICIAL] Google Search Console "Search Generative AI performance reports" (announced Jun 2026):
  - Shows impressions within AI Overviews, AI Mode and Discover generative features.
  - Data from 18 May 2026, with no backfill.
  - Broken down by pages, countries, devices and dates.

  — [Google Search Central blog](https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports)
- [Secondary] The GSC generative-AI report has no query data (SE Roundtable, Aug 2026). The data is not in the Search Analytics API or the BigQuery export (re-verified by SEJ, Aug 2026). AI Mode clicks and impressions are included in the main Web totals and cannot be filtered out. — [SE Roundtable](https://seroundtable.com/google-search-console-ai-mode-queries-41821.html); [Search Engine Land](https://searchengineland.com/google-search-console-to-show-ai-mode-performance-but-you-wont-be-able-to-break-it-out-455992); [SEJ](https://www.searchenginejournal.com/how-to-track-google-ai-mode-traffic-in-search-console/586194/)
- [OFFICIAL] Bing Webmaster Tools AI Performance:
  - Public preview launched 10 Feb 2026.
  - Shows citations in Microsoft Copilot, Bing AI summaries and "select partner integrations": total citations, cited pages and grounding queries.
  - The June 2026 update added intents, topics, citation share and compare.
  - No click data.

  — [Bing blog Feb 2026](https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview); [Bing blog Jun 2026](https://blogs.bing.com/search/June-2026/New-AI-Visibility-Insights-in-Bing-Webmaster-Tools-Intents-Topics-Citation-Share-Compare); [Search Engine Land](https://searchengineland.com/bing-webmaster-tools-ai-performance-report-468751)
- [OFFICIAL/secondary] Businesses in ChatGPT Business Hub shows 28-day mentions, website clicks and recurring topics for claimed profiles. — [VentureBeat](https://venturebeat.com/technology/openai-lets-you-claim-your-business-in-chatgpt-and-set-up-a-custom-agentic-ai-customer-sales-rep)
- [PORTER-OBSERVED] ChatGPT API answers append `?utm_source=openai` to cited links, as seen in all citations in tests A and E. GA4 can capture this as a source.
- [Secondary, prices to verify on vendor pages]:

  | Tool | Price |
  |---|---|
  | Otterly.ai | $29/mo for 15 prompts (about $25/mo annual); Standard $189, Premium $489 |
  | Peec AI | about $95/mo Starter (50 prompts), $245 Pro, $495 Advanced; moved to EUR geo-priced annual plans on 14 Aug 2026, about €89/mo entry |
  | Profound | mostly "contact us"; third-party guides cite $99/mo ChatGPT-only and $499/mo enterprise |

  — [G2 Otterly pricing](https://www.g2.com/products/otterlyai/pricing); [Rework: Otterly alternatives](https://resources.rework.com/tools/aeo-ai-visibility/best-otterly-alternatives); [Rework: Profound vs Peec](https://resources.rework.com/tools/aeo-ai-visibility/profound-vs-peec-ai)
- [VENDOR/CORRELATIONAL] Volatility makes single checks unreliable: answer-set overlap between repeat runs is 21-33% (BrightLocal). — [BrightLocal](https://www.brightlocal.com/research/local-ai-visibility-study/)

### Inferences
**Cheapest viable measurement stack for a £500 / 3-month budget**
1. GSC Performance, including the gen-AI impressions report.
2. Bing Webmaster Tools AI Performance.
3. GA4, with a custom channel group "AI assistants". Regex on session source: `chatgpt\.com|openai|perplexity|gemini\.google|copilot\.microsoft|claude\.ai`.
4. A spreadsheet of 15-20 fixed prompts: about 8 PL and 8 EN, including the six used here. Re-run weekly:
   - Free and manual, in logged-out or incognito consumer apps.
   - Or via Porter `seo.ai_optimization_llm_response` across 4 engines. That costs about 20 × ($0.10 + $0.056 + $0.051 + $0.015), about $4.4 per weekly run, so about $19 per month.
   - Record mention yes/no, position and cited URL. Run each prompt 3 times to handle volatility.
5. Ask every inbound lead "how did you find us?" with an "AI assistant (ChatGPT etc.)" option. GA4 under-counts AI because many users copy names rather than click.

**Paid tools.** Otterly at $29 is the only one that fits the budget. It probably adds little over the Porter script for 15-20 prompts.

### Gaps
- I did not verify the consumer ChatGPT app's UTM parameter (reportedly `utm_source=chatgpt.com`). Only the API's `utm_source=openai` was observed.
- I did not check Semrush AI Toolkit or Ahrefs Brand Radar pricing in this session.
- No evidence on how Copilot, Gemini-app or Claude referrals appear in GA4 (some may be stripped or arrive as "direct").

---

## 7. Polish-language specifics: do LLMs answer Polish queries about UK businesses from Polish sources?

### Takeaway
Yes, in this session's tests. For a Polish query about London web design, ChatGPT, Gemini and Perplexity answered in Polish and cited **Polish-language pages on UK-facing domains** (.co.uk, .uk, .com, plus stronik.pl/uk). They also cited Polish diaspora sources: a londynek.net classified ad and the polskiestrony.co.uk directory (the latter in the retrieval pool). The incumbent competitors named in the brief were not cited by any engine. Facebook groups never appeared, consistent with them being uncrawlable (inference). Tracking data for Polish AI queries in the UK is missing from DataForSEO's datasets.

### Cited Findings
- [PORTER-OBSERVED] Polish prompt "Kto robi strony internetowe dla polskich firm w Londynie? Polec konkretne firmy." (2026-12-02, `seo.ai_optimization_llm_response`):
  - **Perplexity sonar-pro** cited 4 Polish-language UK studio pages (extraprofitmarketing.com, robiestrony.co.uk, macleedesigns.co.uk, worcesterwebmaker.co.uk) plus 5 English London listicles and directories (Clutch, Pixelbricks, Tenet, ExpertSure, WebDesignReviews).
  - **ChatGPT gpt-5.5** cited 8 Polish-language studio pages plus londynek.net. Its retrieval pool also held polskiestrony.co.uk and a Reddit profile.
  - **Gemini 3.1 pro** cited 5-6 Polish-language studio pages (extraprofitmarketing.com, alfamedio.co.uk, webnim.co.uk, sltmedia.com/pl, 22studio.co.uk, maciejdoman.co.uk).
- [PORTER-OBSERVED] **Query language.** ChatGPT's fan-out for the Polish prompt included a mixed English query ("Polish web design agency London strony internetowe"). Gemini's fan-out stayed fully Polish.
- [PORTER-OBSERVED] **No visibility for the named competitors.** mksites.uk and stronywwwlondyn.co.uk have 0 Google AIO mentions in DataForSEO's UK/en dataset, and appeared in none of the three Polish answers. — `seo.ai_optimization_llm_mentions_target_metrics`, `seo.ai_optimization_llm_response`
- [PORTER-OBSERVED] **No Polish tracking data.** There is no AI search volume for "strony internetowe uk", "strony internetowe londyn" or "polish web designer london" (`seo.ai_optimization_keyword_data_search_volume`, UK/en). Polish (pl) is not an accepted language for UK in the LLM-mentions dataset.
- [Secondary] Google AI Mode added Polish in the Oct 2025 expansion (and a Feb 2026 batch). Whether it serves Polish answers to UK-located users is unconfirmed. — [SE Roundtable](https://www.seroundtable.com/google-ai-mode-expands-40232.html); [Google PL blog](https://blog.google/intl/pl-pl/nowosci-produktowe/wyszukiwarka-google-wprowadzamy-tryb-ai-w-polsce/)

### Inferences
- The Polish niche in AI answers is currently made up of small studios with one well-titled Polish landing page. Competition is shallow and engine agreement is low, which makes it a fast-win segment. The supporting evidence:
  - A page titled close to "Strony internetowe dla polskich firm w Londynie / UK" (plus city and district variants such as Ealing or Croydon, as Dispace and 22SEO use).
  - A third-party diaspora footprint: londynek.net business listing, polskiestrony.co.uk, Polish-language Google reviews.
  - An English twin page ("Polish web designer London").
- **Use diaspora sources AI can read.** Facebook groups, where much Polish-diaspora recommendation happens, are not crawlable. Indexable surfaces such as londynek.net, polskiestrony.co.uk, Polish-language GBP reviews and public posts are the bridge AI can see. This is inference and was not directly tested.
- Because the studio is new and ranks low, GEO-style content (prices, stats, client quotes, dated updates) is likely to help more than for incumbents, per Princeton's rank-5 result. This is extrapolated from 2024 experimental evidence.

### Gaps
- No published study of how LLMs source Polish-language queries about UK businesses. The evidence here is my own n=1-per-engine tests.
- No data on Polish AI query volume in the UK, or on how many UK Poles run AI queries in Polish versus English.
- I did not test Copilot, Claude or AI Mode with the Polish prompt, or whether Polish GBP reviews influence Gemini/AIO answers.
