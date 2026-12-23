# Search visibility beyond metadata

Getting the right pages crawled, indexed and chosen, and keeping them there when the site changes. Google facts are from [Google Search Central](https://developers.google.com/search/docs/fundamentals/seo-starter-guide), read on 2026-12-23. Other search engines differ. The head of a page is covered in [metadata](metadata.md); rendering is in [section 6 of the skill](../SKILL.md).

Nobody can promise a ranking. Do not write such a promise, and do not report a position, volume or traffic number you did not measure.

## 1. Diagnose in order

A page must pass each step before the next one matters.

| Step | Question | Check |
| :--- | :--- | :--- |
| 1. Found | Is there a normal link or a sitemap entry? | Google reliably follows only [`<a href>` links](https://developers.google.com/search/docs/crawling-indexing/links-crawlable), not click handlers |
| 2. Crawled | May it be fetched? | `robots.txt`, status code, login wall |
| 3. Rendered | Is the main content there? | URL Inspection in Search Console, or the HTML without JavaScript |
| 4. Indexed | Is it allowed, and is it the chosen version? | `noindex`, canonical, duplicates |
| 5. Useful | Does it answer the search better than what is there? | Read it next to the current results |

Most "SEO problems" on a new site are at steps 1 to 4.

## 2. Control what is indexed

- **`robots.txt` controls crawling, not indexing.** A blocked address can still appear if others link to it ([docs](https://developers.google.com/search/docs/crawling-indexing/robots/intro)). For private content, require a login.
- **[`noindex`](https://developers.google.com/search/docs/crawling-indexing/block-indexing)** removes a page, but only if the crawler may fetch it. Never combine it with a `robots.txt` block. Check that the staging `noindex` did not reach production.
- **[Canonical](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)**: redirects and `rel="canonical"` are strong signals, a sitemap entry is a weak one. Make all of them, and the internal links, agree on one address.
- **[Sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)**: only canonical, indexable addresses, at most 50,000 URLs or 50 MB per file. Google ignores `priority` and `changefreq`, and uses `lastmod` when it is reliably accurate, so set it from real changes.
- **Filters and sorting** can create endless addresses. Decide which combinations deserve a page, and do not link to the rest as crawlable URLs.
- **Crawl budget** is a concern for very large or very fast-changing sites. Google's [guide](https://developers.google.com/search/docs/crawling-indexing/large-site-managing-crawl-budget) is aimed at about a million pages, or ten thousand that change daily.

## 3. Content people were looking for

1. Take search terms from real evidence: Search Console queries, support questions, site search. Group them by what the person wants to do, and give each intent **one** page. Two pages for one intent compete with each other.
2. Answer early, in the words the reader uses, then give detail. Google has no preferred word count and does not use the `keywords` meta tag.
3. Show [who made it, how and why](https://developers.google.com/search/docs/fundamentals/creating-helpful-content): a real author, first-hand evidence, sources, an honest date. Experience, expertise, authority and trust describe quality; they are not a single ranking factor you can switch on. Never invent an author, a review or a credential.
4. Link related pages with descriptive text. A page that nothing links to looks unimportant.
5. Improve or merge weak pages before you add more.

**Do not**: mass-produce pages without added value (by AI or by hand), show crawlers something else than people, build doorway pages, hide text, buy links, or rent out part of the site to profit from its reputation. These break the [spam policies](https://developers.google.com/search/docs/essentials/spam-policies) and can remove a site from results.

## 4. Structured data, AI answers, languages

- [Structured data](https://developers.google.com/search/docs/appearance/structured-data/sd-policies) must describe content visible on the page. It makes a page eligible for a rich result and guarantees nothing.
- **AI features in Google Search** need no special file or markup: the page has to be indexed and allowed to show a snippet. Google says it does not use [`llms.txt`](https://developers.google.com/search/docs/appearance/ai-features) for Search. Other services may.
- **[`hreflang`](https://developers.google.com/search/docs/specialty/international/localized-versions)**: every language version lists itself and all others, and the links must be mutual. Add `x-default` for everyone else. Translate properly, and do not redirect by location without offering a choice.
- **[Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals)**: LCP within 2.5 s, INP under 200 ms, CLS under 0.1, from real users. Good values do not make up for a weak answer. How to reach them: [web-performance-optimization](../../web-performance-optimization/SKILL.md).

## 5. Redesign or move without losing traffic

1. Export every address that has visits, links or impressions, and record today's figures.
2. Map each old address to its closest new one. Do not send everything to the home page.
3. Use permanent redirects in one hop, and update internal links, canonicals, `hreflang` and the sitemap to the new addresses.
4. Test the map automatically before launch: status code, target, no chains and no loops.
5. After launch, watch Search Console and server logs for 404s. Keep the redirects for [at least a year](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes), better for good.
6. Avoid changing addresses, design and content all at once: you will not know what caused a drop.

## 6. Measure and react

- Compare the same weekdays or the same season, and separate branded from other searches.
- When traffic drops, check in this order: tracking broken, technical block, manual action, seasonality, then a [core update](https://developers.google.com/search/docs/appearance/core-updates). Recovery after a core update can take months. Do not rewrite the site in the first week.
- Record each change with its date and the result you expect, in `docs/SEO.md`.

## Done when

- [ ] Important pages pass steps 1 to 4, checked on the live address
- [ ] `robots.txt`, `noindex`, canonical, sitemap and internal links do not contradict each other
- [ ] One page per intent, with a real author and sources where they matter
- [ ] Redirect map tested, if any address changed
