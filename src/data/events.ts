/**
 * Free Fly events data.
 *
 * Update this file when CIG announces a new event. The site automatically
 * derives banner state (ACTIVE / UPCOMING / INACTIVE) from `start` and `end`
 * compared to the current time.
 *
 * Dates are ISO 8601 in UTC. CIG typically runs Free Flys ~10 days.
 */

import { formatRangeSpacedUTC, formatRangeUTC } from '@/lib/format';

export type BonusOverride = {
  /** Full sentence for body copy, e.g. "50,000 UEC + a Drake Dragonfly with Coalfire paint" */
  text: string;
  /** Short badge label for compact banner strip */
  badge: string;
  /** ISO UTC — bonus reverts to standard 50k UEC after this time */
  expiresAt: string;
  /** Optional promo image shown in banner/homepage bonus panels */
  image?: { src: string; alt: string };
};

export type FreeFlyEvent = {
  id: string;
  name: string;
  start: string; // ISO UTC
  end: string; // ISO UTC
  ships: string[]; // ships unlocked during the event (empty if free fly was cancelled)
  freeFlyActive?: boolean; // false = event window exists but CIG cancelled free access
  cancelledNote?: string; // shown in banner when freeFlyActive is false
  bonusOverride?: BonusOverride; // limited-time signup bonus on top of standard 50k UEC
  notes?: string;
  source?: string; // canonical announcement URL (optional)
  /**
   * true = CIG confirmed the Free Fly but published no exact dates. `start`
   * and `end` then only place the event in its month for sorting; they are
   * never shown, counted as free days, or put in the calendar feed.
   * Render dates with `eventDatesLabel()`.
   */
  datesUnpublished?: boolean;
};

/**
 * History — keep newest first. Add new events to the top.
 * Dates from public CIG announcements / RSI Comm-Links.
 */
export const FREE_FLY_HISTORY: FreeFlyEvent[] = [
  {
    id: 'iae-2026',
    name: 'Intergalactic Aerospace Expo 2956',
    start: '2026-11-13T16:00:00Z',
    end: '2026-11-27T20:00:00Z',
    ships: [
      'RSI Aurora Mk II loaner for every account all event, plus 200+ ships and ground vehicles rentable free for 48 hours on their manufacturer day (Nov 13–22), Best in Show ships Nov 22–27, and a Finale Nov 23–27 with every IAE vehicle free',
    ],
    notes: 'Intergalactic Aerospace Expo 2956 (Nov 13 – Nov 27, 2026) at the Tobin Expo Center, New Babbage, microTech. Start and end times (16:00 UTC Nov 13 to 20:00 UTC Nov 27) come from the Add-to-calendar file on the official comm-link (21389). Official FAQ (Spectrum, pinned Nov 10, 2026): the Free Fly starts with IAE on Nov 13; every account gets an RSI Aurora Mk II from any ASOP terminal for the whole event; ships are rented free from the Traveler Rentals terminals in the main hall on each manufacturer day, each rental lasts 48 hours and each ship can be rented once; Best in Show ships (RSI Perseus, Origin M80, Drake Corsair, Drake Ironclad Assault) fly free Nov 22–27; Twitch Drops at 2/4/6 hours watched (Venture Undersuit Black/Grey, Venture Black Armor Set, MacFlex Backpack Orange); Metroloop from New Babbage Interstellar Spaceport via The Commons to the Tobin Expo Center. Referral: the FAQ repeats the standard 50,000 UEC signup bonus plus a referral point if the recruit stays — no extra referral promotion announced as of November 10, 2026.',
    source: 'https://robertsspaceindustries.com/en/comm-link/transmission/21389-Countdown-To-IAE-2956',
  },
  {
    id: 'foundation-festival-2026',
    name: 'Foundation Festival 2026',
    start: '2026-07-29T16:00:00Z',
    end: '2026-08-10T23:59:00Z',
    ships: [
      'RSI Aurora Mk II',
      'Drake Cutter',
      'Drake Golem',
      'Crusader Intrepid',
      'RSI Salvation',
    ],
    bonusOverride: {
      text: '50,000 UEC free at signup, plus a "Ready for Anything" Career Kit (RSI Venture armor set, MacFlex backpack, Pyro RYT Multi-Tool, Behring P4-AR rifle) if you go on to pledge for any starter pack or ship before August 12',
      badge: '+ "Ready for Anything" Career Kit (with pledge) — through Aug 12',
      expiresAt: '2026-08-12T20:00:00Z',
      image: {
        src: '/images/foundation-festival-2026-career-kit.webp',
        alt: 'Front and back view of a new recruit in the Ready for Anything Career Kit: Venture armor, backpack, rifle and pistol',
      },
    },
    notes: 'Foundation Festival 2026 (Jul 29 – Aug 10). Free Fly with five ships, named in the official Free Fly KB article (support article 360037529633): Aurora Mk II, Cutter, Golem, Intrepid, Salvation. No end-of-day time published — end set to 23:59 UTC Aug 10 pending an official time (comm-link 21211 says only "July 29 through August 10"). Referral promo (comm-link 21225) runs through Aug 12, 20:00 UTC: recruiter earns an Argo ATLS (LTI, non-meltable, one per player); the recruit earns the "Ready for Anything" Career Kit, granted after the promo ends and only if they pledge for a starter pack or ship. Standard 50k UEC signup bonus unaffected (no purchase). Twitch Drops run Jul 29 – Aug 12 (comm-link 21237).',
    source: 'https://robertsspaceindustries.com/en/comm-link/transmission/21211-Foundation-Festival-2026',
  },
  {
    id: 'defensecon-2026',
    name: 'DefenseCon 2956',
    start: '2026-05-14T17:00:00Z',
    end: '2026-05-27T17:00:00Z',
    ships: [
      '100+ ships via 48-hour rentals — full manufacturer lineup',
      'Drake Ironclad Assault (Flight Ready debut)',
    ],
    bonusOverride: {
      text: '50,000 UEC + a Drake Dragonfly with Coalfire paint — use a referral code at signup before May 27',
      badge: '+ Drake Dragonfly (Coalfire) — through May 27',
      expiresAt: '2026-05-28T00:00:00Z',
      image: { src: '/images/defensecon-2956.webp', alt: 'DefenseCon 2956 yellow Drake Interplanetary badge beside a new recruit in the event T-shirt and work trousers, May 14 to 27, 2026' },
    },
    notes: 'Drake-hosted DefenseCon 2956 (May 14-27). Free Fly initially cancelled ~May 14 due to server performance issues — first cancellation in SC history — then reinstated May 18 and active through May 27. Drake Ironclad Assault made its Flight Ready debut. Referral bonus: Drake Dragonfly with Coalfire paint. Schedule comm-link: 21129; farewell: 21166.',
    source: 'https://robertsspaceindustries.com/en/comm-link/transmission/21147-DefenseCon-2956-About',
  },
  {
    id: 'captains-of-industry-2026',
    name: 'Captains of Industry 2026',
    start: '2026-04-09T00:00:00Z',
    end: '2026-04-20T23:59:00Z',
    ships: [],
    notes: 'Captains of Industry 2026 (Apr 9 – 20), an industry-themed event launched alongside the MISC Hull B. Comm-link 21053: "From April 9 to 20, play Star Citizen for free". No start or end times published, so the window is set to whole UTC days. The comm-link names no Free Fly ship list.',
    source: 'https://robertsspaceindustries.com/en/comm-link/transmission/21053-Captains-Of-Industry-2026',
  },
  {
    id: 'coramor-2026',
    name: 'Coramor 2956',
    start: '2026-02-01T00:00:00Z',
    end: '2026-02-28T23:59:00Z',
    datesUnpublished: true,
    ships: [],
    notes: 'Coramor 2956 (February 2026). Comm-link 20975 ("Your February in the \'Verse") calls it "this year\'s first Free Fly event", free "for a limited time". It gives no exact Free Fly dates, so none are shown. Comm-link 21008 is the separate Coramor referral bonus (to Feb 23, 2026, 20:00 UTC) and does not mention free access.',
    source: 'https://robertsspaceindustries.com/en/comm-link/transmission/20975-Love-Luck-And-Adventure-Your-February-In-The-Verse',
  },
  {
    id: 'iae-2025',
    name: 'Intergalactic Aerospace Expo 2955',
    start: '2025-11-20T16:00:00Z',
    end: '2025-12-03T17:00:00Z',
    ships: [
      'Crusader Intrepid (event loaner)',
      'Daily manufacturer rotation — RSI Perseus debut Day 1',
      '100+ rotating ships',
    ],
    notes: 'IAE 2955 (Nov 2025). Largest ship showcase of the year. RSI Perseus made its flyable debut on Day 1.',
    source: 'https://robertsspaceindustries.com/en/comm-link/transmission/20861-Intergalactic-Aerospace-Expo-2955-Free-Fly-And-Manufacturer-Schedule',
  },
  {
    id: 'invictus-2025',
    name: 'Invictus Launch Week 2955',
    start: '2025-05-15T16:00:00Z',
    end: '2025-05-27T20:00:00Z',
    ships: ['Aegis Avenger Titan (event loaner)', '2-day manufacturer rotation'],
    bonusOverride: {
      text: '50,000 UEC + a Kruger P-52 Merlin snub fighter — use a referral code at signup during Invictus 2955',
      badge: '+ Kruger P-52 Merlin (through May 27)',
      expiresAt: '2025-05-27T20:00:00Z',
    },
    notes: 'Invictus Launch Week 2955 (May 2025). Referral bonus: Kruger P-52 Merlin. Schedule comm-link: 20542.',
    source: 'https://robertsspaceindustries.com/en/comm-link/transmission/20491-About-Invictus-Launch-Week-2955',
  },
  {
    id: 'iae-2024',
    name: 'Intergalactic Aerospace Expo 2954',
    start: '2024-11-22T16:00:00Z',
    end: '2024-12-05T17:00:00Z',
    ships: [
      '100+ rotating ships — daily 48-hour manufacturer halls',
      'Finale days (Dec 2-5): all event ships rentable at Tobin Expo Center',
    ],
    notes: 'IAE 2954 (Nov 2024). Ran Nov 22 (16:00 UTC) through Dec 5 with a 4-day all-ships finale.',
    source: 'https://robertsspaceindustries.com/en/comm-link/transmission/20281-Intergalactic-Aerospace-Expo-2954-Free-Fly',
  },
  {
    id: 'invictus-2024',
    name: 'Invictus Launch Week 2954',
    start: '2024-05-17T16:00:00Z',
    end: '2024-05-29T23:00:00Z',
    ships: ['Military ship showcase — 2-day manufacturer rotation at the Bevic Convention Center'],
    notes: 'Invictus Launch Week 2954 (May 2024). Free play May 17 (16:00 UTC) - May 29 (23:00 UTC). Schedule comm-link: 19914.',
    source: 'https://robertsspaceindustries.com/en/comm-link/transmission/19878-About-Invictus-Launch-Week-2954',
  },
  {
    id: 'iae-2023',
    name: 'Intergalactic Aerospace Expo 2953',
    start: '2023-11-17T16:00:00Z',
    end: '2023-11-30T17:00:00Z',
    ships: ['100+ rotating ships — daily 48-hour manufacturer halls'],
    notes: 'IAE 2953 (Nov 2023). Ran Nov 17 (16:00 UTC) through Nov 30.',
    source: 'https://robertsspaceindustries.com/en/comm-link/transmission/19596-Intergalactic-Aerospace-Expo-2953-Free-Fly',
  },
  {
    id: 'invictus-2023',
    name: 'Invictus Launch Week 2953',
    start: '2023-05-19T16:00:00Z',
    end: '2023-05-30T20:00:00Z',
    ships: ['Military ship showcase — 2-day manufacturer rotation at the Bevic Convention Center'],
    notes: 'Invictus Launch Week 2953 (May 2023). Free play May 19 (16:00 UTC) - May 30 (20:00 UTC). Schedule comm-link: 19294.',
    source: 'https://robertsspaceindustries.com/en/comm-link/transmission/19230-About-Invictus-Launch-Week-2953',
  },
  {
    id: 'iae-2022',
    name: 'Intergalactic Aerospace Expo 2952',
    start: '2022-11-18T16:00:00Z',
    end: '2022-11-30T17:00:00Z',
    ships: ['100+ rotating ships — daily 48-hour manufacturer halls'],
    notes: 'IAE 2952 (Nov 2022). Ran Nov 18 (16:00 UTC) through Nov 30.',
    source: 'https://robertsspaceindustries.com/en/comm-link/transmission/18975-Intergalactic-Aerospace-Expo-2952-Free-Fly',
  },
];

/**
 * ISO date someone last checked the Free Fly status against official RSI
 * Comm-Links (every 2026 row confirmed against its comm-link on this date).
 * Shown as "Status checked" on /next-free-fly and /event-history. Bump it only after a real check;
 * never set it from the render time.
 */
// 2026-12-19: all 36 RSI Comm-Links after 21389 (IAE 2956) read live
// (rendered pages, 21391–21500); none announces a new Free Fly.
export const FREE_FLY_STATUS_CHECKED = '2026-12-19';

export type EventStatus =
  | { state: 'ACTIVE'; event: FreeFlyEvent; endsAt: Date }
  | { state: 'CANCELLED_FREE_FLY'; event: FreeFlyEvent; endsAt: Date }
  | { state: 'UPCOMING'; event: FreeFlyEvent; startsAt: Date }
  | { state: 'INACTIVE'; nextLikely?: string };

/**
 * Derive current state from history + the current time.
 * - ACTIVE: now is between start and end of an event where freeFlyActive !== false
 * - CANCELLED_FREE_FLY: date-active event but CIG pulled the free fly access
 * - UPCOMING: nearest future event within 60 days
 * - INACTIVE: otherwise
 */
export function getEventStatus(now: Date = new Date()): EventStatus {
  // Active (or cancelled-free-fly)?
  for (const ev of FREE_FLY_HISTORY) {
    const start = new Date(ev.start);
    const end = new Date(ev.end);
    if (now >= start && now <= end) {
      if (ev.freeFlyActive === false) {
        return { state: 'CANCELLED_FREE_FLY', event: ev, endsAt: end };
      }
      return { state: 'ACTIVE', event: ev, endsAt: end };
    }
  }

  // Upcoming within 60 days?
  const upcoming = FREE_FLY_HISTORY
    .map((ev) => ({ ev, start: new Date(ev.start) }))
    .filter(({ start }) => start.getTime() > now.getTime())
    .sort((a, b) => a.start.getTime() - b.start.getTime());

  if (upcoming.length > 0) {
    const next = upcoming[0];
    const daysAway = (next.start.getTime() - now.getTime()) / (1000 * 60 * 60 * 24);
    if (daysAway <= 60) {
      return { state: 'UPCOMING', event: next.ev, startsAt: next.start };
    }
  }

  return {
    state: 'INACTIVE',
    nextLikely: iaeStillAheadThisYear(now)
      ? 'No Free Fly is announced yet — the next expected window is the Intergalactic Aerospace Expo (IAE) in late November, which has had a Free Fly every year since 2021.'
      : 'Next Free Fly not announced yet. CIG runs several a year — five in 2026, from February to November.',
  };
}

/** Display dates for an event: the UTC range, or the month when CIG published none. */
export function eventDatesLabel(ev: FreeFlyEvent, spaced = false): string {
  if (ev.datesUnpublished) {
    const d = new Date(ev.start);
    const month = d.toLocaleString('en-US', { month: 'long', timeZone: 'UTC' });
    return `${month} ${d.getUTCFullYear()} (exact dates not published)`;
  }
  return spaced ? formatRangeSpacedUTC(ev.start, ev.end) : formatRangeUTC(ev.start, ev.end);
}

/** Free-play days in a window, or null when CIG published no dates. */
export function eventDurationDays(ev: FreeFlyEvent): number | null {
  if (ev.datesUnpublished) return null;
  return Math.round((new Date(ev.end).getTime() - new Date(ev.start).getTime()) / (1000 * 60 * 60 * 24));
}

/** How long after a Free Fly ends the "played during the Free Fly?" block stays up. */
export const RECENTLY_ENDED_MS = 30 * 24 * 60 * 60 * 1000;

/**
 * The most recent Free Fly that ended within the last 30 days, or undefined.
 * Free Fly signups often buy after the event (or not at all), and the referral
 * link is already permanent on their account — so for a month after an event
 * the homepage and the event page tell them that, instead of only pointing at
 * the next event. Cancelled-free-fly events are skipped (nobody played).
 */
export function getRecentlyEndedEvent(now: Date = new Date()): FreeFlyEvent | undefined {
  return FREE_FLY_HISTORY
    .filter((ev) => ev.freeFlyActive !== false)
    .map((ev) => ({ ev, end: new Date(ev.end) }))
    .filter(({ end }) => end.getTime() < now.getTime() && now.getTime() - end.getTime() <= RECENTLY_ENDED_MS)
    .sort((a, b) => b.end.getTime() - a.end.getTime())[0]?.ev;
}

/** How long before a Free Fly ends the "ending soon" copy takes over. */
export const ENDING_SOON_MS = 72 * 60 * 60 * 1000;

/**
 * True in the last 72 hours of an ACTIVE Free Fly. Free Fly signups mostly buy
 * near the end of the window or not at all (26% of 2026 Free Fly signups bought
 * vs 44% outside events), so the final days switch the banner's pitch from
 * "start playing free" to "keep playing after it ends".
 */
export function isEndingSoon(status: EventStatus, now: Date = new Date()): boolean {
  return status.state === 'ACTIVE' && status.endsAt.getTime() - now.getTime() <= ENDING_SOON_MS;
}

/** dayonecitizen.com owns "should I buy"; the ending-soon link hands off there. */
export const STARTER_PACKS_URL = 'https://dayonecitizen.com/day-one-citizen/starter-package?utm_source=freeflyevent&utm_medium=referral&utm_campaign=free-fly-ending#sale';

/** ID convention for each year's IAE entry: `iae-<real-world year>`. */
export function iaeIdForYear(year: number): string {
  return `iae-${year}`;
}

/**
 * The IAE 2956 entry (`iae-2026`) once CIG announces it and it is added to
 * FREE_FLY_HISTORY. Pages that pre-announce IAE 2956 key their copy off this,
 * so adding the entry is the only edit needed when the Comm-Link lands.
 */
export function getIae2956(): FreeFlyEvent | undefined {
  return FREE_FLY_HISTORY.find((ev) => ev.id === iaeIdForYear(2026));
}

/** Official IAE 2956 FAQ — pinned Spectrum thread by CIG (Nov 10, 2026). */
export const IAE_2956_FAQ_URL =
  'https://robertsspaceindustries.com/spectrum/community/SC/forum/1/thread/iae-2956-faq-choose-your-adventure/9212241';

/**
 * IAE 2956 pledge & free rental schedule, copied from CIG's official schedule
 * graphic (comm-link 21389 / the FAQ thread). Windows are 24-hour slots that
 * start mid-day UTC, so consecutive rows share a calendar date.
 */
export const IAE_2956_SCHEDULE: { dates: string; day: string; who: string }[] = [
  { dates: 'Nov 13–14', day: 'Day 1–2', who: 'RSI' },
  { dates: 'Nov 14–15', day: 'Day 2–3', who: 'Origin Jumpworks' },
  { dates: 'Nov 15–16', day: 'Day 3–4', who: 'Anvil Aerospace' },
  { dates: 'Nov 16–17', day: 'Day 4–5', who: 'Crusader Industries, Tumbril' },
  { dates: 'Nov 17–18', day: 'Day 5–6', who: 'Drake Interplanetary' },
  { dates: 'Nov 18–19', day: 'Day 6–7', who: 'Argo Astronautics, Consolidated Outland, Greycat Industrial, Grey\'s Market' },
  { dates: 'Nov 19–20', day: 'Day 7–8', who: 'Kruger Intergalactic, Mirai, MISC' },
  { dates: 'Nov 20–21', day: 'Day 8–9', who: 'Aegis Dynamics' },
  { dates: 'Nov 21–22', day: 'Day 9–10', who: 'Aopoa, Banu, Esperia, Gatac' },
  { dates: 'Nov 22', day: 'Day 10', who: 'Best in Show — RSI Perseus, Origin M80, Drake Corsair, Drake Ironclad Assault (free to fly through Nov 27)' },
  { dates: 'Nov 23–27', day: 'Day 11–15', who: 'Finale — last chance to try every IAE vehicle for free' },
];

/**
 * True while this calendar year's IAE is announced and has not ended. A year
 * with no `iae-<year>` entry returns false: guessing "late November" from
 * January would bring the IAE 2956 block back on the homepage and contradict
 * the "Not Announced" status. IaeReadyBlock is written for IAE 2956, so update
 * it before adding the next IAE entry.
 */
export function iaeStillAheadThisYear(now: Date = new Date()): boolean {
  const iae = FREE_FLY_HISTORY.find((ev) => ev.id === iaeIdForYear(now.getUTCFullYear()));
  return !!iae && now < new Date(iae.end);
}

/**
 * Returns the active limited-time bonus override if one is live right now.
 * Returns null after the override's expiresAt — callers fall back to "50,000 UEC".
 */
export function getActiveBonusOverride(now: Date = new Date()): BonusOverride | null {
  for (const ev of FREE_FLY_HISTORY) {
    if (!ev.bonusOverride) continue;
    const start = new Date(ev.start);
    const expires = new Date(ev.bonusOverride.expiresAt);
    if (now >= start && now <= expires) return ev.bonusOverride;
  }
  return null;
}

export const REFERRAL_URL =
  'https://robertsspaceindustries.com/enlist?referral=STAR-GCQJ-N6NC';
export const REFERRAL_CODE = 'STAR-GCQJ-N6NC';
export const HUB_URL = 'https://dayonecitizen.com';
