import type { Metadata } from 'next';
import Link from 'next/link';
import { EventStatusBanner } from '@/components/EventStatusBanner';
import { NavBar } from '@/components/NavBar';
import { Footer } from '@/components/Footer';
import { PageSources } from '@/components/PageSources';
import { EventHistoryTable } from '@/components/EventHistoryTable';
import { PageBackdrop } from '@/components/PageBackdrop';
import { FREE_FLY_HISTORY, FREE_FLY_STATUS_CHECKED, eventDurationDays, getEventStatus } from '@/data/events';
import { formatMonthDayUTC } from '@/lib/format';

// Hourly ISR: the server-rendered EventStatusBanner must flip when an event
// starts or ends, not only on deploy.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Every Star Citizen Free Fly, 2022–2026',
  description:
    'Every Star Citizen Free Fly, 2022–2026: Coramor, Captains of Industry, Invictus, DefenseCon, Foundation Festival and IAE, each sourced to an official RSI Comm-Link.',
  alternates: { canonical: '/event-history' },
  openGraph: {
    type: 'article',
    siteName: 'freeflyevent.com',
    images: ['/images/og-image.png'],
    title: 'Star Citizen Free Fly Event History (2022–2026)',
    description:
      'Sortable archive of every Star Citizen Free Fly event with verified dates, flyable ships, and official RSI Comm-Link sources.',
  },
};

const dateFmt = new Intl.DateTimeFormat('en-US', {
  month: 'long',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
});

export default function EventHistoryPage() {
  // Most recent completed Free Fly, derived from the verified event data at
  // render time so this answer can never go stale. Excludes windows where
  // free access was cancelled.
  const mostRecent = FREE_FLY_HISTORY
    .filter(
      (ev) =>
        ev.freeFlyActive !== false &&
        !ev.datesUnpublished &&
        new Date(ev.end).getTime() < Date.now(),
    )
    .sort((a, b) => new Date(b.end).getTime() - new Date(a.end).getTime())[0];

  const status = getEventStatus();

  // Windows with unpublished dates (Coramor 2956) add no days.
  const totalDays = FREE_FLY_HISTORY.reduce(
    (sum, ev) => sum + (eventDurationDays(ev) ?? 0),
    0,
  );

  return (
    <>
      <EventStatusBanner variant="bar" />
      <NavBar />
      <PageBackdrop seed={5} />

      <main>
        <section className="container-narrow py-16 sm:py-20">
          <div className="max-w-3xl">
            <span className="eyebrow">Archive</span>
            <h1 className="heading-display mt-4 text-[clamp(2rem,5vw,3.25rem)]">
              Free Fly Event History
            </h1>
            {/* Direct answer: keep it to 40–50 words. */}
            <p className="mt-5 text-lg text-white">
              There were five Star Citizen Free Flys in 2026: Coramor in
              February, Captains of Industry in April, DefenseCon in May,
              Foundation Festival from late July, and the Intergalactic
              Aerospace Expo (IAE) in November.
              {mostRecent && (
                <>
                  {' '}The most recent, {mostRecent.name}, ran{' '}
                  {formatMonthDayUTC(new Date(mostRecent.start))} to{' '}
                  {dateFmt.format(new Date(mostRecent.end))}.
                </>
              )}
            </p>
            <p className="mt-4 text-white/90">
              {status.state === 'INACTIVE' && 'Next Free Fly: Not Announced. '}
              See &ldquo;
              <Link href="/next-free-fly" className="text-accent underline-offset-2 hover:underline">
                when is the next Free Fly
              </Link>
              &rdquo; for the current status.
            </p>
            <p className="mt-2 text-sm text-muted">
              Status checked against official RSI Comm-Links on{' '}
              <time dateTime={FREE_FLY_STATUS_CHECKED}>
                {dateFmt.format(new Date(`${FREE_FLY_STATUS_CHECKED}T12:00:00Z`))}
              </time>
              .
            </p>
            <p className="mt-6 text-muted">
              Free Fly is event-based, not always on: CIG schedules windows
              several times a year. A typical Free Fly lasts 10&ndash;14 days, and no purchase is
              needed &mdash; you create a free account, download the game, and
              fly. Every event below is verified against the official RSI
              Comm-Link announcement linked in its row, so you can check the
              dates and ship lineups at the source. If you&apos;re planning to
              jump in, the{' '}
              <Link href="/event-guide" className="text-accent hover:text-white">
                event guide
              </Link>{' '}
              walks you through your first session step by step.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <Stat label="Events tracked" value={FREE_FLY_HISTORY.length.toString()} />
            <Stat label="Total free play days" value={`${totalDays}+`} />
            <Stat label="Windows in 2026" value="5" />
          </div>
        </section>

        <section className="container-narrow pb-16">
          <EventHistoryTable />
        </section>

        <section className="container-narrow pb-20">
          <div className="rounded-xl border border-white/10 bg-blackMid/60 p-6 sm:p-8">
            <span className="eyebrow">Stay in the loop</span>
            <h2 className="heading-display mt-3 text-2xl sm:text-3xl">
              Get notified when the next Free Fly opens.
            </h2>
            <p className="mt-3 text-muted">
              Subscribe to the free Free Fly calendar. Each window lands in
              your calendar app as soon as CIG announces it in a Comm-Link —
              confirmed dates only, never guesses. Works with Apple Calendar,
              Outlook, and Google Calendar (in Google, choose{' '}
              <em>Other calendars → From URL</em> and paste{' '}
              <code className="rounded bg-spaceBlack/60 px-1.5 py-0.5 font-mono text-xs text-accent">
                https://freeflyevent.com/free-fly.ics
              </code>
              ).
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="webcal://freeflyevent.com/free-fly.ics" className="btn-secondary">
                Subscribe to the calendar →
              </a>
              <a href="/free-fly.ics" className="btn-secondary" download>
                Download .ics
              </a>
            </div>
          </div>
        </section>
      </main>

      <PageSources route="/event-history" />

      <Footer />

      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: 'Star Citizen Free Fly Event History (2022–2026)',
            description:
              'Sortable archive of every Star Citizen Free Fly event with verified dates, flyable ships, and official RSI Comm-Link sources.',
            author: { '@type': 'Person', name: 'Doc_Flanigan' },
            publisher: { '@type': 'Organization', name: 'freeflyevent.com', url: 'https://freeflyevent.com' },
            mainEntityOfPage: 'https://freeflyevent.com/event-history',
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
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Free Fly Events',
                item: 'https://freeflyevent.com',
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'Event History',
                item: 'https://freeflyevent.com/event-history',
              },
            ],
          }),
        }}
      />
    </>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-white/10 bg-blackMid/60 p-5">
      <div className="font-display text-3xl font-bold text-accent">{value}</div>
      <div className="mt-1 text-xs uppercase tracking-[0.2em] text-muted">{label}</div>
    </div>
  );
}
