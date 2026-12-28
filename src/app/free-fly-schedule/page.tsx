import type { Metadata } from 'next';
import Link from 'next/link';
import { EventStatusBanner } from '@/components/EventStatusBanner';
import { NavBar } from '@/components/NavBar';
import { Footer } from '@/components/Footer';
import { PageSources } from '@/components/PageSources';
import { CTAButton } from '@/components/CTAButton';
import { LightboxImage } from '@/components/LightboxImage';
import { PageBackdrop } from '@/components/PageBackdrop';
import { FREE_FLY_HISTORY, eventDatesLabel, getEventStatus, getIae2956, HUB_URL } from '@/data/events';
import { formatRangeUTC } from '@/lib/format';

// Re-render hourly so "Live now" / "Ended" states flip without a redeploy.
export const revalidate = 3600;

export const metadata: Metadata = {
  // Yearless title/H1 so the page carries into 2027; the 2026 table stays
  // labeled as 2026 below.
  title: 'Star Citizen Free Fly Schedule & Dates',
  description:
    'The Star Citizen Free Fly schedule: every confirmed 2026 window with dates, whether one is live right now, and how CIG announces the next one.',
  alternates: { canonical: '/free-fly-schedule' },
  keywords: [
    'star citizen free fly schedule',
    'star citizen free fly schedule 2026',
    'star citizen free fly calendar',
    'star citizen free to play dates',
    'star citizen event schedule 2026',
  ],
  openGraph: {
    type: 'website',
    siteName: 'freeflyevent.com',
    images: ['/images/og-image.png'],
    title: 'Star Citizen Free Fly Schedule & Dates',
    description:
      'Every confirmed Star Citizen Free Fly window, kept current from official RSI Comm-Links.',
  },
};

// FAQ 1 is built from the event calendar so it picks up IAE 2956 (and any
// other 2026 event) the moment it is added to FREE_FLY_HISTORY.
function scheduleAnswer(now: Date = new Date()): string {
  const confirmed = FREE_FLY_HISTORY
    .filter((ev) => new Date(ev.start).getUTCFullYear() === 2026)
    .sort((a, b) => new Date(a.start).getTime() - new Date(b.start).getTime());
  const count = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six'][confirmed.length] ?? String(confirmed.length);
  const lines = confirmed.map((ev) => {
    const range = eventDatesLabel(ev);
    if (ev.datesUnpublished) return `${ev.name} ran in ${range}`;
    if (now > new Date(ev.end)) return `${ev.name} ran ${range}`;
    if (now >= new Date(ev.start)) return `${ev.name} is live now (${range})`;
    return `${ev.name} is scheduled for ${range}`;
  });
  const list =
    lines.length > 2
      ? `${lines.slice(0, -1).join(', ')}, and ${lines[lines.length - 1]}`
      : lines.join(' and ');
  const tail = getIae2956()
    ? ''
    : ' Based on the yearly pattern, the next expected window is the Intergalactic Aerospace Expo (IAE) in late November — CIG has not announced IAE 2956 dates yet.';
  return `${count} ${confirmed.length === 1 ? 'window is' : 'windows are'} confirmed so far: ${list}.${tail}`;
}

const staticFaqs = [
  {
    q: 'Is there a fixed Free Fly schedule?',
    a: 'No. Cloud Imperium Games does not publish an annual calendar. Each Free Fly is announced through an official Comm-Link, usually one to two weeks before the event starts. Free Fly is event-based, not always on: CIG runs scheduled windows several times a year. In 2026 there were five, from Coramor in February to IAE in November.',
  },
  {
    q: 'How often does Star Citizen have Free Fly events?',
    a: 'Several times a year. In 2026 CIG ran five windows: Coramor in February, Captains of Industry in April, DefenseCon in May, Foundation Festival from late July and the Intergalactic Aerospace Expo (IAE) in November. IAE has included a Free Fly every November since at least 2951 (2021).',
  },
  {
    q: 'How long does each Free Fly last?',
    a: 'Usually one to two weeks. Recent examples: Foundation Festival 2026 ran 13 days (July 29 – August 10), DefenseCon 2956 ran 14 days, and IAE 2955 ran about two weeks including its finale days.',
  },
];

/** Expected-but-unannounced windows shown after the confirmed rows. Each
 *  row drops out automatically once its event id is in FREE_FLY_HISTORY. */
const EXPECTED = [
  {
    id: 'iae-2026',
    name: 'Intergalactic Aerospace Expo 2956',
    window: 'Late November 2026 (expected)',
    note: 'Not announced. IAE has run a November Free Fly every year since at least 2951 (2021).',
    href: '/iae-2956',
  },
];

export default function FreeFlySchedulePage() {
  const status = getEventStatus();
  const now = new Date();
  const faqs = [
    { q: 'What is the Star Citizen Free Fly schedule for 2026?', a: scheduleAnswer(now) },
    ...staticFaqs,
  ];
  const expected = EXPECTED.filter((row) => !FREE_FLY_HISTORY.some((ev) => ev.id === row.id));

  // Confirmed 2026 windows, oldest first for calendar reading order.
  const confirmed2026 = FREE_FLY_HISTORY
    .filter((ev) => new Date(ev.start).getUTCFullYear() === 2026)
    .sort((a, b) => new Date(a.start).getTime() - new Date(b.start).getTime());

  const rowStatus = (start: string, end: string) => {
    if (now >= new Date(start) && now <= new Date(end)) return 'LIVE NOW';
    if (now > new Date(end)) return 'Ended';
    return 'Upcoming';
  };

  return (
    <>
      <EventStatusBanner variant="bar" />
      <NavBar />
      <PageBackdrop seed={11} />

      <main className="container-narrow py-16 sm:py-24">
        <div className="mx-auto max-w-3xl">

          <span className="eyebrow">Free Fly schedule</span>
          <h1 className="heading-display mt-4 text-[clamp(2rem,5vw,3.25rem)]">
            Star Citizen Free Fly Schedule
          </h1>

          {/* GEO answer — derived from the event calendar, updates via ISR */}
          <p className="mt-6 text-lg leading-relaxed text-white/85">
            {status.state === 'ACTIVE' ? (
              <>
                A Free Fly is <strong className="text-white">live right now</strong>:{' '}
                <strong className="text-white">{status.event.name}</strong> runs{' '}
                {formatRangeUTC(status.event.start, status.event.end)}.{' '}
              </>
            ) : (
              <>
                No Free Fly is live at this moment.{' '}
              </>
            )}
            CIG does not publish a fixed annual calendar — each window is announced
            by official Comm-Link, usually one to two weeks ahead. See &ldquo;
            <Link href="/next-free-fly" className="text-accent underline-offset-2 hover:underline">
              when is the next Free Fly
            </Link>
            &rdquo; for the current status. In 2026 there
            were <strong className="text-white">five windows</strong>, from{' '}
            <strong className="text-white">Coramor in February</strong> to the{' '}
            <strong className="text-white">IAE in November</strong>. Between
            windows,{' '}
            <Link href="/is-star-citizen-free" className="text-accent underline-offset-2 hover:underline">
              is Star Citizen free to play?
            </Link>{' '}
            explains what still costs money and what doesn&apos;t.
          </p>

          <LightboxImage
            src="/images/free-fly-fleet-flyby.webp"
            alt="UEE Navy capital ships seen from a fighter cockpit during an Invictus Launch Week fleet flyby"
            width={1400}
            height={586}
            priority
            containerClassName="mt-8 rounded-xl border border-white/10"
            className="h-auto w-full rounded-xl"
          />

          {/* 2026 calendar table */}
          <section className="mt-14">
            <h2 className="heading-display text-2xl sm:text-3xl">The five 2026 windows</h2>
            <div className="mt-6 overflow-hidden rounded-xl border border-white/10">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-white/10 bg-spaceBlack/60 text-xs uppercase tracking-[0.18em] text-muted">
                    <th className="px-4 py-3">Window</th>
                    <th className="px-4 py-3">Event</th>
                    <th className="px-4 py-3">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {confirmed2026.map((ev) => {
                    const s = ev.datesUnpublished ? 'Ended' : rowStatus(ev.start, ev.end);
                    return (
                      <tr key={ev.id} className="border-b border-white/5 hover:bg-accent/5">
                        <td className="px-4 py-3 text-accent">{eventDatesLabel(ev)}</td>
                        <td className="px-4 py-3 font-semibold text-white">{ev.name}</td>
                        <td className="px-4 py-3">
                          {s === 'LIVE NOW' ? (
                            <span className="rounded-full border border-accent bg-accent/20 px-3 py-1 text-xs font-bold uppercase tracking-wide text-accent">
                              Live now
                            </span>
                          ) : (
                            <span className="text-muted">{s}</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                  {expected.map((row) => (
                    <tr key={row.name} className="border-b border-white/5 hover:bg-accent/5">
                      <td className="px-4 py-3 text-muted">{row.window}</td>
                      <td className="px-4 py-3 font-semibold text-white">
                        <Link href={row.href} className="hover:text-accent">
                          {row.name} →
                        </Link>
                      </td>
                      <td className="px-4 py-3">
                        <span className="rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-muted">
                          Expected
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-xs text-muted">
              {expected.length > 0 && (
                <>&ldquo;Expected&rdquo; rows are pattern-based, not announcements. </>
              )}
              Every confirmed row is sourced from an official RSI Comm-Link — see the full{' '}
              <Link href="/event-history" className="text-accent underline-offset-2 hover:underline">
                event history
              </Link>{' '}
              for past years.
            </p>
          </section>

          {/* The yearly pattern */}
          <section className="mt-14">
            <h2 className="heading-display text-2xl sm:text-3xl">
              The pattern behind the schedule
            </h2>
            <p className="mt-4 text-muted">
              Free Fly windows ride on CIG&apos;s in-game events, and there is no
              fixed count per year. 2026 had five: Coramor in February (no exact
              dates published), Captains of Industry from April 9 to 20,
              DefenseCon in May, Foundation Festival from July 29, and the
              Intergalactic Aerospace Expo in November. IAE is the biggest:
              historically 100+ ships free to fly across rotating manufacturer
              days. If you can only make one window a year, IAE is the one to
              plan around.
            </p>
            <LightboxImage
              src="/images/free-fly-community-fleet.webp"
              alt="Players line their ships up for a community fleet photo during Invictus Launch Week 2953"
              width={1400}
              height={600}
              containerClassName="mt-6 rounded-xl border border-white/10"
              className="h-auto w-full rounded-xl"
            />
          </section>

          {/* Alerts */}
          <section className="mt-14">
            <h2 className="heading-display text-2xl sm:text-3xl">Get the next window on your calendar</h2>
            <p className="mt-4 text-muted">
              The status banner at the top of every page here flips the moment an
              event is announced. You can also subscribe to the free{' '}
              <a
                href="webcal://freeflyevent.com/free-fly.ics"
                className="text-accent underline-offset-2 hover:underline"
              >
                Free Fly calendar feed (.ics)
              </a>{' '}
              — it carries every confirmed window, adds new ones as CIG announces
              them, and works with Apple Calendar, Outlook, and Google Calendar
              (in Google, add <span className="font-mono text-white/80">https://freeflyevent.com/free-fly.ics</span>{' '}
              under <em>Other calendars → From URL</em>).
            </p>
          </section>

          {/* CTA */}
          <section className="mt-14 rounded-2xl border border-white/10 bg-blackMid/60 p-8 sm:p-10">
            <h2 className="heading-display text-2xl">Be ready before the window opens</h2>
            <p className="mt-4 text-white/80">
              Your RSI account is free and takes two minutes — and a referral code
              only works at signup. Create it now with the code, claim the 50,000
              UEC bonus, and you&apos;re set for whichever window comes next.
            </p>
            <div className="mt-6">
              <CTAButton size="lg" trackingLabel="free-fly-schedule-cta" />
            </div>
          </section>

          {/* FAQ */}
          <section className="mt-14">
            <h2 className="heading-display text-2xl sm:text-3xl">Frequently asked questions</h2>
            <div className="mt-6 space-y-4">
              {faqs.map(({ q, a }) => (
                <div key={q} className="rounded-xl border border-white/10 bg-blackMid/60 p-5">
                  <h3 className="font-semibold text-white">{q}</h3>
                  <p className="mt-2 text-sm text-muted">{a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Cross-links */}
          <section className="mt-14 text-center">
            <p className="text-muted">Related</p>
            <div className="mt-4 flex flex-wrap justify-center gap-4">
              <Link href="/free-ships-right-now" className="btn-secondary">
                What ships are free right now? →
              </Link>
              <Link href="/iae-2956" className="btn-secondary">
                IAE 2956 — what we know →
              </Link>
              <Link href="/next-free-fly" className="btn-secondary">
                When is the next Free Fly? →
              </Link>
              <Link href={HUB_URL} target="_blank" rel="noopener" className="btn-secondary">
                New player guide at dayonecitizen.com →
              </Link>
            </div>
          </section>

        </div>
      </main>

      <PageSources route="/free-fly-schedule" />
      <Footer />

      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqs.map(({ q, a }) => ({
              '@type': 'Question',
              name: q,
              acceptedAnswer: { '@type': 'Answer', text: a },
            })),
          }),
        }}
      />
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Free Fly Events', item: 'https://freeflyevent.com' },
              { '@type': 'ListItem', position: 2, name: 'Free Fly Schedule', item: 'https://freeflyevent.com/free-fly-schedule' },
            ],
          }),
        }}
      />
    </>
  );
}
