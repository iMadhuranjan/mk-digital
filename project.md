# UttarPradeshElection.com — Project Overview

> This is a working overview, not a locked spec. Page layout, design, and
> exact formats will change during development — what's fixed here is the
> *direction*: data model, routing structure, and the voting system logic.

## What this project is

A data-heavy, SEO-focused election information site for Uttar Pradesh,
covering all 403 assembly constituencies across 16 historical elections
(1962–2022), plus a casual, shareable mock-voting feature (EVM-style) for
the upcoming election. Audience: Hindi-speaking UP voters, journalists,
researchers. Revenue: Google AdSense. Tone: authoritative like NDTV
Elections / ECI, not a startup/SaaS look.

## Stack

- **Database**: MongoDB (migrated from Supabase/Postgres — see
  `mongodb-schema.md` for full collection design and the migration
  scripts already built and run)
- **Frontend**: Next.js (for SEO — server-rendered pages, indexable URLs
  per constituency/year)
- **Backend**: API routes querying MongoDB directly (denormalized schema
  means most pages are a single `findOne()`, no joins)

## Data already migrated into MongoDB

| Collection | Source | Count | Notes |
|---|---|---|---|
| `states` | synthesized | 1 | Uttar Pradesh |
| `districts` | Supabase | 77 | |
| `constituencies` | Supabase | 849 | 403 current + historical pre-delimitation seats |
| `parties` | Supabase | 907 | |
| `elections` | Supabase | 16 | 1962–2022 |
| `partySeatCounts` | Supabase | 168 rows → grouped by year | seat tally per party per year |
| `results` | Supabase (`election_results`) | 82,864 candidate rows → grouped into 6,621 docs | one doc per (election, constituency), full candidate breakdown embedded |
| `electionWinners` | Supabase (`election_winners`) | 4,502 | precomputed winners-only, fast read for history tables |

Every document keeps a `pgId` field linking back to the original Postgres
row, for future cross-referencing.

## URL structure (SEO-first)

```
/                          → homepage: district list with seat counts
/[districtSlug]            → district page: all constituencies in it,
                              each row shows current MLA + party
/[constituencySlug]        → constituency main page: current candidates
                              + mock-vote EVM + winner-history table
/[constituencySlug]/[year] → full result detail for one specific year:
                              every candidate, votes, margin, turnout
/election/[year]           → election-year hub, browsable independently
                              (e.g. all UP 2017 results)
/articles                  → news/analysis listing (SEO content)
/articles/[slug]           → article detail
/search                    → search results
/about, /privacy, /disclaimer
```

Each `/[constituencySlug]/[year]` is its own indexable page — this is
deliberate, it's what generates long-tail search traffic ("Ayodhya
election 2022 result").

## Constituency page data-loading strategy

To avoid loading 16 years × full candidate lists on one page:

- **Always loads (lightweight)**: current election's candidates + EVM
  voting, and a compact winner-history table (year, party, winner name)
  pulled from `electionWinners` — one row per year, no full breakdown.
- **Loads on click, per year**: the full candidate-by-candidate result
  for that one year, served from the `results` collection — this is
  what powers the `/[constituencySlug]/[year]` pages.

## Mock voting system

Deliberately casual — this is a fun/shareable poll, not trying to be a
secure scientific survey. Decisions made:

- **No login, no phone/OTP authentication.** Login would kill the
  tap-and-share casualness that's the actual goal.
- **Client-side gate only**: localStorage flag per constituency
  (`voted_<slug> = <candidateId>`). If present, show results instead of
  the EVM buttons. This stops the obvious accidental double-tap, nothing
  more.
- **No IP-based blocking.** Shared WiFi/NAT means one IP can be many real
  people — IP blocking would silently block real users while doing
  nothing against anyone using a VPN. Skipped entirely.
- **Rate limiting on the vote API only** (e.g. max 1 request per IP per
  2–3 seconds) — this exists purely to stop scripted bot-flooding, not
  to limit real individual users. Someone voting from 5 different
  devices is fine and intentional — more shares, more traffic, that's
  the goal.
- **Vote write pattern**: a lightweight `votes` log doc per vote
  (`{constituencySlug, candidatePgId, votedAt}`) for records, plus an
  atomic `$inc` on a separate `voteCounts` doc (one per constituency,
  per-candidate counters) — so the live tally is always a single fast
  document read, never a full collection scan.
- **Results refresh**: simple polling (15–30s), not websockets — keeps
  hosting/deployment simple for a project this size.
- **After voting**: confirmation screen with a share button (WhatsApp/X,
  pre-filled message + link back to that constituency) — this is the
  actual growth/virality mechanism, so it needs to be prominent, not an
  afterthought.
- Site must be clearly labeled as an unofficial fun/opinion poll, not an
  official result, given it has no identity verification.

## Page list (full site, ~15 page types)

**Core data pages**: homepage, district page, constituency main page,
constituency-year detail page, candidate profile page, party profile
page, election-year hub, results-by-party page (seat tally for a year).

**Engagement**: live mock-poll leaderboard (aggregate `voteCounts`
across all 403 constituencies — "who's winning the mock vote right
now").

**Content/SEO**: articles listing, article detail, search results.

**Static**: about, privacy policy, disclaimer.

## Status / what's built so far

- [x] MongoDB schema designed (see `outpur folder`)
- [x] Supabase → MongoDB migration script built and run (all 8
      collections above are live in MongoDB)
- [x] URL structure and voting system logic decided
- [ ] Next.js page scaffolding — not started
- [ ] API routes / data-fetching layer — not started
- [ ] Visual design / layout — not started (explicitly deferred, will
      change over time)
- [ ] Vote API endpoint (rate limiting + atomic increment) — not started
- [ ] Article/CMS content — not started