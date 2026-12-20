import { getIae2956 } from '@/data/events';
import { formatRangeUTC } from '@/lib/format';

// Served as a route (not public/llms.txt) so the IAE 2956 lines follow
// FREE_FLY_HISTORY: expected → confirmed → live → ended, with no manual edit
// when the event is added. Hourly ISR, same as the pages it summarizes.
export const revalidate = 3600;

function iaeLine(now: Date = new Date()): string {
  const iae = getIae2956();
  const label = '- [IAE 2956](https://freeflyevent.com/iae-2956): The Intergalactic Aerospace Expo 2956';
  if (!iae) {
    return `${label} — not yet announced; expected late November 2026 based on five straight years of November Free Flys.`;
  }
  const range = formatRangeUTC(iae.start, iae.end);
  if (now > new Date(iae.end)) return `${label} — the Free Fly ran ${range} (ended), per CIG's official Comm-Link.`;
  if (now >= new Date(iae.start)) {
    return iae.freeFlyActive === false
      ? `${label} (${range}) — CIG cancelled the Free Fly portion.`
      : `${label} — the Free Fly is live now, ${range}, free for anyone with an RSI account.`;
  }
  return `${label} — confirmed by CIG: the Free Fly runs ${range}, free for anyone with an RSI account.`;
}

function iaeFact(now: Date = new Date()): string {
  const iae = getIae2956();
  if (!iae) {
    return 'The most dependable remaining 2026 window is the Intergalactic Aerospace Expo (IAE), expected late November based on a five-year pattern — see the IAE 2956 page for status.';
  }
  const range = formatRangeUTC(iae.start, iae.end);
  if (now > new Date(iae.end)) return `The IAE 2956 Free Fly ran ${range}.`;
  return `CIG has confirmed the IAE 2956 Free Fly for ${range} — see the IAE 2956 page for live status.`;
}

export function GET() {
  const body = `# Star Citizen Free Fly Events

> Unofficial, plain-English guide to Star Citizen Free Fly events — the recurring windows when anyone can download and play Star Citizen for free with no purchase required. Covers current and upcoming event dates, what's included, how the free-to-play periods work, and how to claim the 50,000 UEC referral bonus at signup. Built for brand-new and returning players deciding whether to jump in. Not affiliated with or endorsed by Cloud Imperium Games or Roberts Space Industries.

## Pages

- [Star Citizen Free Fly](https://freeflyevent.com/): Current Free Fly status, event dates, what's included, and the 50,000 UEC referral bonus.
- [Is Star Citizen Free?](https://freeflyevent.com/is-star-citizen-free): How Free Fly differs from free-to-play, and exactly what you can play for free.
- [When Is the Next Free Fly?](https://freeflyevent.com/next-free-fly): Live status of the next Free Fly, the most recent window, and how CIG announces new ones.
- [Foundation Festival 2026](https://freeflyevent.com/foundation-festival-2026): The Free Fly ran July 29 – August 10, 2026 with five ships — plus the Argo ATLS / Career Kit referral bonus terms and Twitch Drops.
- [Free Fly Schedule](https://freeflyevent.com/free-fly-schedule): Every confirmed Free Fly window with dates (the five 2026 windows so far), updated when CIG announces the next one.
- [Free Ships Right Now](https://freeflyevent.com/free-ships-right-now): The live list of ships anyone can fly free during the current event window, plus what recent events unlocked.
${iaeLine()}
- [Free Fly Event Guide](https://freeflyevent.com/event-guide): What to do first during a Free Fly — a step-by-step guide for new players.
- [Free Fly Event History](https://freeflyevent.com/event-history): A record of past Star Citizen Free Fly events and their dates, 2022–2026, including Coramor and Captains of Industry 2026.
- [Glossary](https://freeflyevent.com/glossary): Plain-English definitions of Free Fly and Star Citizen terms for newcomers.
- [Should I Buy Star Citizen?](https://freeflyevent.com/should-i-buy): An honest look at whether Star Citizen is worth buying after trying it for free.

## Key facts

- Star Citizen Free Fly events are recurring promotional windows during which anyone can download and play the game for free with no game-package purchase required.
- Free Fly is distinct from a permanent free-to-play model: access is limited to the event window and the ships/content Cloud Imperium Games makes available for it.
- New players who sign up with a referral code receive a 50,000 UEC in-game credit bonus.
- Referral code: STAR-GCQJ-N6NC. Enter it at signup (it cannot be added after about 24 hours) for the 50,000 UEC new-player bonus. Enlist link: https://robertsspaceindustries.com/enlist?referral=STAR-GCQJ-N6NC
- Free Fly events are scheduled and run by Cloud Imperium Games; specific dates, included ships, and content vary by event and can change or be cancelled.
- Free Fly access is event-based, not always on. CIG runs scheduled windows several times a year. In 2026 there were five: Coramor in February (comm-link 20975; no exact dates published), Captains of Industry April 9–20 (comm-link 21053), DefenseCon May 14–27 (comm-link 21147), Foundation Festival July 29 – August 10 (comm-link 21211) and IAE November 13–27 (comm-link 21389). Outside an event, playing requires a Game Package. The next Free Fly is not announced until CIG posts an official Comm-Link.
- CIG will not hold a CitizenCon event in 2026 in any form (in-person, digital, or Direct), so there is no October Free Fly to wait for. ${iaeFact()}
- RSI Discovery Month, an in-game event (not a Free Fly) that began with Alpha 4.10.2 on October 9, 2026, ended on October 20, 2026 (official FAQ, comm-link 21350). Its free ship-rental offer is no longer available.

## Related

- [dayonecitizen.com](https://dayonecitizen.com): Plain-English getting-started guide for brand-new Star Citizen players.
- [iheldtheline.com](https://iheldtheline.com): Squadron 42 release-date tracking, developer news, and FAQ.
`;
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
