# SEO desk

Shared to-do for this repo. Scott's SEO desk writes and updates it after each review. Claude Code reads it before changing content, copy, metadata, schema, or SEO, follows the Rules below, and does the Open items. When an Open item is finished, move that item to Done with the date and the PR or commit. Never delete an item the SEO desk wrote — move it, do not erase it.

This file is notes only. It does not change the site by itself.

**Last updated:** 2026-12-01

## Rules

From the SEO desk, 2026-12-01. These apply to every Star Citizen site, including this one.

- Referral code STAR-GCQJ-N6NC; new accounts get 50,000 UEC at signup. Never change the code.
- Scott checks the code daily. All copy, meta, schema, and ads must say "checked daily" / "verified daily", never "monthly". Show a visible "last verified" date driven from one source.
- Live Google Ads copy (keep site wording consistent): headline "Verified Daily", callout "Code Checked Daily", callouts "50,000 UEC Signup Bonus", "Free Starter Guides", "Unofficial Fan Guide", "Plain-English Steps"; ad says "No Purchase Needed" — pages must plainly say a free account gets the bonus and playing needs a game package.
- https://dayonecitizen.com/referral-code is the one canonical referral page. No other page or site should target "star citizen referral code"; link to it instead.
- Hub = https://dayonecitizen.com. Keep: starcitizenhelp.com, freeflyevent.com, iheldtheline.com, bestspacesim.com. Redirect after Jan 1 2027: highestfundedgame, o7meaning, o7citizen, pledgemeaning, 42ndsquadron, verifytheverse, screferralreward, screferralbonus (targets in the desk's phase-out sheet). freeflyevent.com stays.
- Expired events: Free Fly ended Nov 27, 2026. Remove dated "upcoming" claims that have passed.
- Unofficial fan site. Do not add claims that are not already true.
- Fact-checked claims still go through the portfolio claims ledger (`../docs/claims/`). `src/data/page-sources.generated.json` is generated — do not hand-edit it. Change the ledger, then regenerate.

## Open

Priority is top to bottom. Check the live render (IAE 2956 ended 2026-11-27 20:00 UTC; today for this review is 2026-12-01) before editing a string that is already behind a date gate.

### 1. Expired Free Fly / IAE wording still on the site

The calendar entry is correct: `src/data/events.ts` `iae-2026` runs `2026-11-13T16:00:00Z`–`2026-11-27T20:00:00Z`. Homepage inactive copy already says the next window is May (`src/app/page.tsx` around lines 129–133), and `src/app/llms.txt/route.ts` `iaeLine()` already says the Free Fly ended. Do not revive the pre-announcement "expected late November 2026" branches. Fix the strings that still read as current or upcoming.

- [ ] **`/iae-2956` JSON-LD still says the event is scheduled.** `src/app/iae-2956/page.tsx` around lines 689–721 emits `eventStatus: https://schema.org/EventScheduled` even when `phase === 'ended'`. Offers are already omitted after the end (around line 710). Mark the ended event as past. Do not leave it looking upcoming in schema.
- [ ] **`/iae-2956` FAQ stays in the future after the event.** `buildFaqs` in `src/app/iae-2956/page.tsx` only past-tenses "When is IAE 2956?" (around lines 118–122). These answers still render as if the expo is ahead or live:
  - "Will IAE 2956 have a Free Fly?" — "is free for anyone…" (around lines 129–132)
  - "What ships will be free during IAE 2956?" (around lines 135–137)
  - "Do I need to buy a ship to join IAE 2956?" (around lines 141–142)
  - "How long does IAE usually last?" — "IAE 2956 runs {range}" (around line 146)
  - "Are there Twitch Drops during IAE 2956?" — "Yes. Watch…" (around lines 157–158)
- [ ] **Ended-phase CTA still says the Free Fly has not started.** Same file, around lines 620–623: when `phase` is `ended`, the body is still "Make your free account before the Free Fly starts."
- [ ] **Rental schedule and Twitch copy stay present tense after the end.** Same file, around lines 435–482. The section renders for every phase except `cancelled`, including `ended` ("are free to rent", "Twitch Drops run alongside"). Recap it, or show it as the record of what ran Nov 13–27.
- [ ] **Sources blocks still say IAE 2956 "runs" and "is free to play for the whole event."** Claim `event-iae-2956` in `src/data/page-sources.generated.json` (do not hand-edit; ledger, then regenerate), rendered on:
  - `/free-fly-schedule` (around line 198)
  - `/iae-2956` (around line 274)
  - `/is-star-citizen-free` (around line 302)
  - Same page, claim `iae-venue-history` (around line 290): "returns to New Babbage … for IAE 2956" — that return already happened.
- [ ] **Foundation Festival bonus still "runs until August 12".** Claim `event-foundation-festival-2026` in the same generated file. The Free Fly sentence is past tense; the bonus and Twitch sentences are not ("runs until August 12, 2026", "Twitch Drops run July 29 – August 12"). Shown on `/foundation-festival-2026` (around line 174), `/free-fly-schedule` (around line 187), `/free-ships-right-now` (around line 208), and `/next-free-fly` (around line 409). The on-page FAQ in `src/app/foundation-festival-2026/page.tsx` already says the promotion "ran until August 12" (around line 74). Make the source claim match.
- [ ] **`/next-free-fly` still badges IAE 2956 as current.** `src/app/next-free-fly/page.tsx` around lines 289–301: the chip says "Confirmed" and the paragraph is "CIG confirmed the IAE 2956 Free Fly for {dates}", while the intro above (around line 274) already says it has ended. Say it ended. The cross-link "IAE 2956 — what we know →" (around lines 481–482, and the same label in `src/app/free-fly-schedule/page.tsx` around lines 293–294) is pre-announcement wording.
- [ ] **`/next-free-fly` calls DefenseCon the most recent Free Fly.** Same file, around lines 372–380: "The most recent free-to-play event was DefenseCon 2956 (May 14–27, 2026)." IAE 2956 is more recent. Keep the May section as May history; do not call it the latest event.
- [ ] **`/is-star-citizen-free` still says "upcoming" windows.** `src/app/is-star-citizen-free/page.tsx` around line 253: "Recent and upcoming Free Fly windows." The table is `tableWindows()` (around lines 67–70), newest first, and the newest row is the ended IAE. Drop "upcoming" unless a row is actually in the future.
- [ ] **Sitewide keywords still chase the May cancellation.** `src/app/layout.tsx` default `keywords` around lines 48–51: "DefenseCon 2026 free fly", "DefenseCon free fly back on", "Star Citizen DefenseCon 2956", "Star Citizen free fly reinstated". Those are leftover from a Free Fly that ended in May. Remove them from the default keyword list.

Already gated — do not "fix" these by deleting the date logic, and do not let them render again:

- `src/data/events.ts` around lines 210–214: "next expected window is … IAE in late November" only while `iaeStillAheadThisYear()` is true. It is false now.
- `src/app/page.tsx` around lines 221–222: `IaeReadyBlock` only while IAE is still ahead. `src/components/IaeReadyBlock.tsx` around lines 42–47 ("Official 2026 dates not announced yet") is the no-entry branch.
- `src/app/free-fly-schedule/page.tsx` `EXPECTED` around lines 78–86 ("Late November 2026 (expected)", "Not announced") is filtered out once `iae-2026` is in `FREE_FLY_HISTORY` (around line 95).
- `src/app/iae-2956/page.tsx` around lines 65–78 and 163–182: "Expected November 2026" / "not announced" only when the entry is missing.
- `src/app/next-free-fly/page.tsx` "late November" branches (around lines 51–54, 127, 195, 231–238, 287) are behind `iae2956Ended()`.
- `src/app/sitemap.ts` around lines 42–43 and 62–63 are comments ("more details coming soon", "expected ~November 2026"), not page copy.

### 2. `/is-star-citizen-free` is the Google Ads sitelink "Is It Really Free?"

The live ad says "No Purchase Needed". This page has to say both facts in plain language, up front, not only in a later list: a free account gets the 50,000 UEC bonus, and playing needs a game package (a Free Fly is the exception, and that window is over until the next one).

- [ ] **Lead answer does not state the bonus.** `src/app/is-star-citizen-free/page.tsx` title around line 34 ("Is Star Citizen Free? Yes, During Free Fly"), the TL;DR around lines 138–155, and the FAQ "Is Star Citizen free?" around lines 87–88 say it is a paid game and name the Game Package. They do not say a free account gets 50,000 UEC.
- [ ] **The both-facts sentence is buried.** The three-tier bullet "Free RSI account" around line 227 does say the account can claim 50,000 UEC and cannot launch without a Game Package or an active Free Fly. Pull that plain statement into the TL;DR and the first FAQ answer so the sitelink lands on it.
- [ ] **The referral block can be read as "play with no purchase".** Around lines 332–345: "Whether you're joining for a Free Fly or buying in" plus "It works on free accounts too." Keep the bonus. Say that playing outside a Free Fly needs a game package. Link the code explanation to https://dayonecitizen.com/referral-code instead of making this URL the referral-code page (see item 4).
- [ ] **Review line is from before IAE.** Around lines 174–176: "Page reviewed October 2, 2026". Update it when the copy is fixed, against the official sources already on the page.

### 3. Say the referral code is checked daily, from one date

Scott checks STAR-GCQJ-N6NC daily. Visible copy in `src/components/VerifiedCodeLine.tsx` around line 13 already says "Checked daily" and links the log to https://dayonecitizen.com/referral-code. Comments in `src/data/verification.ts` (around lines 1–5) and `src/lib/referral-verified.ts` (around lines 5–9) already say the date comes from `https://dayonecitizen.com/api/referral-verified` after that daily check. No sentence in this repo says "checked monthly" or "re-checked monthly". Do not hunt for that phrase, and do not change sitemap `changeFrequency: 'monthly'` (`src/app/sitemap.ts`) — that is a crawl hint, not the code check. `src/data/referral-bonus.ts` around lines 5–6 ("every weekly digest") is the promo watcher, not the code check.

- [ ] **Month stamp is still in the data file.** `src/data/verification.ts` around line 9: `VERIFIED_MONTH = 'November 2026'`. Nothing imports it. Remove the month-only stamp so copy, meta, and schema cannot say the code was verified for a month.
- [ ] **Bundled fallback date is not a daily stamp.** Same file, around lines 7–8: `VERIFIED_ON = '2026-11-17'`, `VERIFIED_DISPLAY = 'November 17, 2026'`. The only log row (around lines 19–22) is October 28, 2026. `getReferralVerified()` uses this pair when the hub fetch fails, and `VerifiedCodeLine` prints it next to "Checked daily". Do not invent a new verified date in this repo. See Waiting on Scott.

### 4. Do not target "star citizen referral code" on this site

https://dayonecitizen.com/referral-code is the one page for that query. This site keeps the code on CTAs (never change STAR-GCQJ-N6NC) and links to that URL. No title, H1, meta keyword, or `llms.txt` answer on freeflyevent.com should be written to rank for "star citizen referral code".

No title or `keywords` array here contains that exact phrase. These are the places that still answer the query on this domain:

- [ ] **`llms.txt` states the code and does not send the query to the hub.** `src/app/llms.txt/route.ts` around lines 58–59: the code, the 24-hour rule, and the RSI enlist link, with no link to https://dayonecitizen.com/referral-code. Point "what is the referral code?" at the hub page. Keep a short Free Fly mention of the 50,000 UEC bonus.
- [ ] **Default and homepage keywords bid on the bonus plus the code.** `src/app/layout.tsx` around lines 45–46 (`Star Citizen referral bonus`, `STAR-GCQJ-N6NC`) is the sitewide default. `src/app/page.tsx` repeats both in the active and cancelled keyword lists (around lines 41–47 and 68–74). The homepage FAQ schema around lines 483–494 spells the code and the signup steps. Drop the query-shaped keywords. The FAQ can say "use a referral code" and link to the hub page.
- [ ] **`/is-star-citizen-free` and `/event-guide` teach the code on-page.** `src/app/is-star-citizen-free/page.tsx` around lines 332–371 (code, screenshot, "Referral Code field", no hub link). `src/app/event-guide/page.tsx` around lines 243–258 is the same screenshot. `PreEventStep` (`src/components/PreEventStep.tsx` around lines 43–47) already shows the code and `VerifiedCodeLine`, which links to the hub. Keep that. Do not add a second how-to that competes with the canonical page.

Already correct — leave these links in place:

- `src/components/EventStatusBanner.tsx` around lines 243–250 (`https://dayonecitizen.com/referral-code`, anchor "our referral code page").
- `src/components/VerifiedCodeLine.tsx` around lines 5–16.
- `src/app/page.tsx` around lines 21–22, the German line to `https://dayonecitizen.com/de/referral-code`.
- `CLAUDE.md` primary keywords do not include "star citizen referral code". Do not add it.

### 5. Ideas board — freeflyevent.com only

IDEA-002 is the only row whose `target_site` is freeflyevent.com (desk review 2026-12-01, GSC 2026-09-01 to 2026-11-30). Other ideas name this site in passing and are owned by another domain; do not build them here.

- [ ] **IDEA-002 (priority 2).** Push the homepage, `/is-star-citizen-free`, and `/next-free-fly` up from the bottom of page 1 for "star citizen free fly" and the 2026 / schedule variants. Evidence from that review:
  - "star citizen free fly": 99 clicks / 6,212 impressions / 1.59% CTR / avg position 7.70
  - "star citizen free fly 2026": 19 clicks / 1,572 impressions / position 7.68
  - "free fly star citizen": 24 clicks / 1,102 impressions / position 7.37
  - Homepage: 298 clicks / 22,309 impressions / position 7.39
  - `/is-star-citizen-free`: 1 click / 1,521 impressions / position 8.68
  - `/next-free-fly`: 2 clicks / 1,719 impressions / position 8.86
  - `/free-fly-schedule`: 26 clicks / 2,258 impressions / position 9.66

  Do this after items 1–4 so titles and snippets are not still describing a Free Fly that ended Nov 27. Tighten titles and descriptions on `/`, `/is-star-citizen-free`, and `/next-free-fly` for those queries. Do not add a new URL that also targets "star citizen referral code" or "is star citizen free".

## Waiting on Scott

- The live "last verified" date. `src/lib/referral-verified.ts` reads `https://dayonecitizen.com/api/referral-verified`. The Nov 17, 2026 fallback in `src/data/verification.ts` is only for a failed fetch. Claude Code must not type in a new verified date. Scott's daily check is what moves that date.
- Google Ads after the sitelink page is fixed. The live ad says "No Purchase Needed", headline "Verified Daily", callout "Code Checked Daily". Claude Code edits this repo's page so a free account gets 50,000 UEC and playing needs a game package. Scott confirms the ad still matches. Do not change the ad account from this repo.
- IDEA-012 on the ideas board targets dayonecitizen.com, not this site. It says free-to-play intent should point at freeflyevent.com and that `/is-star-citizen-free` already covers "is it free". No new hub URL for that. Scott owns the hub page. This repo only keeps `/is-star-citizen-free` accurate (items 1, 2, and 4).
- Domain redirects after Jan 1 2027 (highestfundedgame, o7meaning, o7citizen, pledgemeaning, 42ndsquadron, verifytheverse, screferralreward, screferralbonus) are other sites. freeflyevent.com stays. Nothing to redirect in this repo.

## Done

Nothing yet. Finished Open items move here. Keep the original wording, and add the date plus the PR or commit. Do not delete items the SEO desk wrote.
