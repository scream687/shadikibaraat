# shadikibaraat.com: SEO implementation plan

Last updated: 29 Nov 2026. Sources: Google Search Console (last 90 days, 141 queries), a crawl of the built `dist/`, live HTTP checks, Lighthouse (mobile), and live search results.
The keyword list comes from the site's own Search Console queries. The real-estate keywords in the brief don't apply to this site and are not used.

Priority: **P0** critical · **P1** high impact · **P2** medium · **P3** nice to have.

---

## A. Website SEO audit

| Area | Finding | Status |
|---|---|---|
| Indexable pages | 7 pages, all in the sitemap, all with a self-referencing canonical | OK |
| http / www / `.html` / no trailing slash | 301 (http, www, `.html`) and 307 (missing slash) to the canonical URL | OK. The missing-slash redirect is a 307, set by Cloudflare assets, which is harmless. P3: make it a 301 |
| 404 | Returns a real 404 | OK |
| Broken internal links | None | OK |
| Orphan pages | None. Every page gets 6 internal links in, from the nav and footer | OK, but they are all nav links (no contextual links), see M |
| Duplicate titles / H1s | None. Exactly 1 H1 per page | OK |
| Thin pages | The 3 articles are about 760–810 words each | **P1** |
| Title length | 62–76 characters, so most get cut off in results | P2 |
| Meta description | `/baraat-meaning/` is 204 characters, which is too long | **P0** (fixed in this pass) |
| Open Graph | Present on every page | OK |
| Twitter/X card tags | Missing on every page | P2 (fixed in this pass) |
| SSL | Valid, expires 14 Jan 2027 (Cloudflare renews it automatically) | OK |
| Security headers | No HSTS, nosniff, Referrer-Policy or X-Frame-Options | **P1** (fixed in this pass, in `worker.js`) |
| robots.txt | Lets everyone in, including OAI-SearchBot; blocks GPTBot (OpenAI's training crawler) | OK, looks deliberate |
| llms.txt | Was missing | Added in this pass |
| Lighthouse (mobile, home) | SEO 100, Accessibility 99, Best practices 96 | OK |
| Accessibility | Headings skip a level (the footer uses an H3); 9 buttons have a screen-reader label that doesn't match their visible text (the timeline stops and footer pills) | P3 |
| Images | 7 desktop scenes of about 500 KB each (WebP), only the first loads eagerly; mobile scenes total 1.25 MB | P2: try AVIF or a 1600px width |
| Structured data | Organization, WebSite, CollectionPage, Article, FAQPage, BreadcrumbList; all parse as valid JSON | OK |
| **Phase vocabulary** | **The same 7 phases have two different sets of names.** The home page and `/baraat-meaning/` use *Baraat Nikli, DJ Ka Pralay, Dulhe Ki Entry, Bas Ek Gaana Aur*. `/playlists/` and `songs.json` use *Swagat & Dhol Ki Thaap, DJ Ka Panga, Ladkewale vs Ladkiwale, Bas Ek Peg* | **P0: you need to decide which set is canonical** (see Phase 21) |

## B. Keyword clusters

Of the 141 queries, 136 fall into 7 clusters. The other 5 are noise ("hindi", "more", "english name").

| # | Cluster | Representative queries | Intent | Current page |
|---|---|---|---|---|
| 1 | Baraat definition | barat, baraat, barat meaning, what is barat, baraath means, बारात | Informational | /baraat-meaning/ |
| 2 | Baraat in English / translation | barat in english, shadi ki barat in english, wedding barat meaning in english, barat ko english mein kya kahate hain | Informational | /baraat-meaning/ |
| 3 | Spelling | baraat or barat, is it barat or baraat, spelling of barat, baarat spelling | Informational | /baraat-meaning/ |
| 4 | Ritual vocabulary | barati in english, barat swagat in english, reception of barat meaning (in hindi), arrival of barat meaning in hindi, barat aagman, departure of barat meaning, बारात प्रस्थान in english, barat ghar, barat jana | Informational | /baraat-meaning/ |
| 5 | Baraat songs list | baraat songs list, barat song list, indian baraat songs list, baraat songs | Commercial / utility | /playlists/ (also /songs/, which competes for the same queries) |
| 6 | Song sub-intents | baraat songs list hindi old (90s), baraat entry songs for groom, baraat songs for wedding video, **sehra bandi songs list** | Commercial / utility | the matching article; **no page exists for sehra bandi** |
| 7 | Brand | shaadi ki baraat, shadi songs list | Navigational | / and /songs/ |

Clusters 1–4 share one set of search results: dictionaries plus Wikipedia. They should **stay on one page**. Splitting them would create 4 thin pages competing with each other. Cluster 4 can split out only if a clear separate intent shows up (see F).

## C. Topical map

```
BARAAT (the entity: the groom's wedding procession)
├── MEANING & LANGUAGE ........ /baraat-meaning/  (pillar)
│     definition · English/Hindi/Punjabi · spelling · glossary
│     (barati, swagat, aagman, prasthan, milni, janwasa, baraat ghar)
│     └── [later] /baraat-swagat/ (welcome rituals, milni, swagat songs)
├── MUSIC ..................... /playlists/  (pillar: songs in procession order)
│     ├── by phase:  /sehra-bandi-songs/ (NEW) · /baraat-entry-songs-for-groom/
│     │              · [later] /baraat-dance-songs/
│     ├── by era:    /old-hindi-baraat-songs/
│     ├── by use:    /baraat-songs-for-wedding-video/
│     └── catalogue: /songs/  (shadi songs, every wedding moment)
└── PLAYER (the product) ...... /  (home: the ad-free 7-phase player)
```

## D. Search intent map

| Intent | Pages | What the user needs | CTA |
|---|---|---|---|
| Informational | /baraat-meaning/ | A one-line answer, then the vocabulary | "Hear the 7 phases" → /playlists/ |
| Commercial / utility | /playlists/, the song articles | A ready-to-use list, in procession order, playable | Play the phase / open the player |
| Navigational | / | The player | Start the baraat |

## E. Existing page → topic ownership

| URL | Owns (primary) | Secondary topics | Must NOT target |
|---|---|---|---|
| / | Shadi Ki Baraat, the ad-free baraat player | the 7 phases | song lists (they belong to /playlists/) |
| /playlists/ | **baraat songs list (hindi)** | indian baraat songs, procession order, how many songs | shadi songs |
| /songs/ | **shadi songs list hindi** | wedding songs by moment, search | "baraat songs list" (fixed in this pass) |
| /baraat-entry-songs-for-groom/ | groom entry songs | ghodi, royal / swag entry | sehra bandi (gets its own page) |
| /old-hindi-baraat-songs/ | old / 90s baraat songs | 70s and 80s classics, songs for the elders | — |
| /baraat-songs-for-wedding-video/ | wedding video songs | reels, teasers, copyright | — |
| /baraat-meaning/ | **barat meaning / baraat in English** | spelling, glossary, arrival / reception / departure | song lists |

## F. New pages

| URL | Why | Priority |
|---|---|---|
| /sehra-bandi-songs/ | Already has impressions and 1 click. The search results are weak: Shazam single-song pages, no proper list. The Phase 1 data already exists | **P1** |
| /baraat-dance-songs/ | WeddingWire has a page for this; it's distinct from the full list. Needs the phase 5 and 6 data | P2, only after P1 has shipped |
| /baraat-swagat/ | Only if `/baraat-meaning/` stalls on the swagat and reception queries for 8+ weeks | P3, conditional |

## G. Merge · H. Improve · I. Remove / redirect

- **Merge:** none. There are 7 pages with distinct owners.
- **Improve:**
  - /baraat-meaning/: glossary, spelling section, FAQ (done).
  - /playlists/: direct-answer opening (done).
  - The 3 thin articles, expanded to about 1,500 words (P1).
  - Make the home page H1 visible, or add a visible intro (P2; it's a design decision).
- **Remove / redirect:** none needed. The `.html` redirects already exist in `public/_redirects`.

## J. Competitor analysis

| Topic | WeddingWire.in | Wikipedia | Rekhta / dictionaries | TheKnot / WedMeGood | Our opportunity |
|---|---|---|---|---|---|
| Baraat definition | brief | strong | strong, but no context | brief | Definition plus ritual context in one place |
| Glossary (swagat, aagman, prasthan, janwasa) | ✗ | partial | one word per page | ✗ | **Nobody gathers these in one place.** The glossary table is the gap |
| Spelling baraat vs barat | ✗ | ✗ | ✗ | ✗ | **Uncontested.** Ranking 6–10 already |
| Song lists | several lists, not in order | a historic list | ✗ | listicles | **The only list in procession order, and playable** |
| Sehra bandi songs | ✗ | ✗ | ✗ | ✗ | **No proper list ranks at all** |
| How many songs for a baraat | ✗ | ✗ | ✗ | ✗ | Simple arithmetic based on song length |
| Ad-free playback | ✗ (ads) | ✗ | ✗ | ✗ (ads) | This is the product |

Weaknesses in the competition: listicles with no order, ads everywhere, no Hindi glossary, and no songs on the meaning pages.

## K. Content outlines (pages still to build or expand)

**/sehra-bandi-songs/**
- H1: *Sehra Bandi Songs: Hindi Songs for Tying the Groom's Sehra*
1. What sehra bandi is: 40–60 words, direct answer. Who ties the sehra (sisters, bhabhis), and when (before the ghodi).
2. The songs, from `songs.json` phase 1. Each with title, film, artist, length and a play button.
3. Emotional vs festive picks: how the mood changes from the sehra to the ghodi.
4. Order and timing: how long sehra bandi lasts (state it as a typical range, not a fact), and how many songs that means.
5. FAQ: what song is played at sehra bandi; sehra bandi vs ghodi chadhi; the Punjabi sehra tradition.
- Links up to /playlists/ ("full baraat playlist"), across to /baraat-entry-songs-for-groom/, and to /baraat-meaning/ for the glossary.

**Expanding /baraat-entry-songs-for-groom/, /old-hindi-baraat-songs/ and /baraat-songs-for-wedding-video/**
- Add a direct answer at the top.
- Add a "how to choose" section (entry style, venue, length of the walk).
- Add an FAQ built from Search Console queries.
- Add a "next phase" link.
- Old Hindi: group songs by decade, but **only once the `year` field exists in the data** (see Phase 21).
- Wedding video: copyright guidance must cite YouTube's and IPRS's own pages. No guesswork about the law.

## L. Page metadata

| URL | Title | Meta (≤155 characters) |
|---|---|---|
| /baraat-meaning/ | Barat Meaning in English: Baraat, Barati & Swagat \| Shadi Ki Baraat | Barat (बारात) is the groom's wedding procession. What barati, swagat, aagman and prasthan mean in English and Hindi, plus the right spelling. |
| /playlists/ | Baraat Songs List Hindi: 7 Playlists for the Procession \| Shadi Ki Baraat | (unchanged) |
| /songs/ | Shadi Songs List Hindi: 140 Wedding Songs for Every Ritual \| Shadi Ki Baraat | (updated in this pass) |
| /sehra-bandi-songs/ | Sehra Bandi Songs List: Hindi Songs for the Groom's Sehra | Hindi songs for sehra bandi, in order, from the emotional sehra tying to the ghodi. Play them ad-free in one tap. |

## M. Internal linking

- **Hub → spoke:** /playlists/ links to every song article, using a different descriptive anchor in each phase card (not one repeated phrase).
- **Spoke → hub:** every song article links back to /playlists/ in its first paragraph.
- **Meaning ↔ music:** each phase on /baraat-meaning/ links to the matching music page (Sehra Bandi → /sehra-bandi-songs/, Uncle Era → /old-hindi-baraat-songs/, and so on).
- **Next-phase chain:** each phase page ends with "Next: [phase name] songs".
- **Home:** each phase panel gets a text link to its article. Right now the home page links to content only through the nav.
- Never use a site-wide block of exact-match anchor links.

## N. Technical fixes

| Fix | Priority | Status |
|---|---|---|
| Deploy the pending changes | P0 | needs your approval |
| Shorten the `/baraat-meaning/` meta description | P0 | done in this pass |
| Security headers (HSTS, nosniff, Referrer-Policy, X-Frame-Options, Permissions-Policy) in `worker.js` | P1 | done in this pass |
| Twitter card tags | P2 | done in this pass |
| Missing-slash redirect is a 307 (should be 301) | P3 | leave it; Google treats it fine |
| Accessibility label mismatch on the timeline buttons | P3 | open |
| AVIF or smaller scene images | P2 | open |
| CSP header | P3 | skipped: the YouTube embeds and inline scripts would need careful testing |

## O. Schema

- **Keep:** Organization, WebSite, CollectionPage, Article, FAQPage, BreadcrumbList. The FAQ markup matches what's visible on the page.
- **Add:** an `ItemList` of `MusicRecording` (name, byArtist, duration, `url` pointing to the YouTube video) on /playlists/ and the phase pages, generated from `songs.json`. P2.
- **Don't add:** Product, Offer, Review or Event. None of them is true for this site.

## P. Local SEO

This isn't a local business, so there's no Google Business Profile or NAP to manage. The geographic signal is cultural (North India: Punjabi and Hindi weddings). Cover it in the content: Punjabi spellings (ਬਰਾਤ), the regional terms janwasa and milni. Don't create city pages ("baraat songs Delhi", "baraat songs Lucknow"); they would be doorway pages.

## Q. Image SEO

The painted scenes have `alt=""`. That's correct, because they're decorative and the text carries the meaning. YouTube thumbnails in the lists should get `alt="[song] from [film]"`. Filenames are already descriptive (`phase-uncle.webp`). Image sitemap: not worth doing.

## R. Backlinks and digital PR

- Keep using the existing kit (`~/Downloads/shadikibaraat-backlinks-kit.md`).
- Quora answers to the spelling and meaning questions should link to /baraat-meaning/.
- Linkable assets:
  1. **The baraat glossary** (the table on /baraat-meaning/), pitched to wedding planners and the "what to expect at an Indian wedding" articles written for non-Indian guests.
  2. **"How long is a baraat / how many songs" calculator**, once real timing data exists.
  3. A printable **baraat song order PDF** for DJs and dhol bands.
- Targets: wedding planner blogs, NRI wedding guides, DJ and band directories that link out.
- No PBNs, no paid links, no comment spam.

## S. Roadmap

| Week | Work |
|---|---|
| 1 | Deploy this pass. Decide the phase names. Request indexing in Search Console |
| 2 | /sehra-bandi-songs/, plus phase-to-article links from the home page and /baraat-meaning/ |
| 3–4 | Expand the 3 articles. Add `year` to `songs.json` (checked against reliable sources). Add ItemList schema |
| 6 | Search Console review: CTR on /baraat-meaning/; does "baraat songs list" now go to one page? |
| 8+ | Decide on /baraat-dance-songs/ and /baraat-swagat/ based on the data |

## T. Priority matrix

| P0 | P1 | P2 | P3 |
|---|---|---|---|
| Deploy · phase-name decision · meaning meta length | Sehra bandi page · expand the 3 articles · security headers · contextual internal links | ItemList schema · Twitter cards · scene images · visible home H1 · dance songs page | 307 → 301 · accessibility labels · CSP · /baraat-swagat/ |

---

## Phase 21: Taxonomy and programmatic pages

**Data:** `src/data/songs.json` has 140 songs. Fields: phase, titleEn/Hi, artist, film, duration, youtubeId. **There is no `year` field.**

### Controlled taxonomy

| Taxonomy | Values | Source of truth |
|---|---|---|
| **Phase** (primary) | 7 phases, with one canonical name each (decision needed) | `songs.json → phases` |
| **Use** | entry, wedding-video, dance, sehra | the article pages |
| **Era** | 70s, 80s, 90s, 2000s, 2010s, 2020s | derive from `year`, once it exists |
| Attributes (not tags) | artist, film, duration | fields on each song |

One concept, one tag. "Baraat songs", "barat songs" and "baraat song list" are one concept: phase=all, owned by /playlists/. Never add a tag just because a new query shows up in Search Console.

### Indexability gate (applied to this data)

| Page family | Items per page | Unique editorial content possible? | Search demand seen? | Decision |
|---|---|---|---|---|
| /songs/[song] (140 pages) | 1 | No. It would be a YouTube embed and a title, duplicating YouTube | No | **Do not build** |
| /artist/[name] | at most 3 songs | No | No | **Do not build.** Show the artist as text |
| /film/[name] | at most 3 songs | No | No | **Do not build** |
| /era/[decade] | unknown (no `year` yet) | Yes | "old 90s baraat songs" | **Not yet.** Add `year` first, then do one section per decade on /old-hindi-baraat-songs/, not separate URLs |
| Phase pages | 20 each | Yes | sehra bandi: yes; others: weak | **Index only where there's demand.** Build /sehra-bandi-songs/ now; the other phases stay as sections on /playlists/ |
| Filtered views on /songs/ (search, phase filter) | — | — | — | Client-side only, no URL parameters. Keep it that way. If filter URLs are ever added, canonical them to /songs/ |

### Governance

- Edit phases only in `songs.json → phases` (id, canonical name, Hindi name, slug, description, indexable flag).
- Pages read phase names from the data and never hard-code them. That is how the current two-name inconsistency happened.
- Automatic related links come from phase relationships only (previous and next phase, plus that phase's article), at most 3 per page.

### Validation after every content release

`npm run build`, then the crawl script (titles, H1 count, description length, broken links, inbound links per page), then JSON-LD parsing, then a Lighthouse mobile run on the changed URLs, then a 375px screenshot, then deploy, then curl the live pages.
