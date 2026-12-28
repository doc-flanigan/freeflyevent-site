import type { Metadata } from 'next';
import Link from 'next/link';
import { EventStatusBanner } from '@/components/EventStatusBanner';
import { NavBar } from '@/components/NavBar';
import { Footer } from '@/components/Footer';
import { PageSources } from '@/components/PageSources';
import { HeroCarousel } from '@/components/HeroCarousel';
import { CTAButton, ArrowIcon } from '@/components/CTAButton';
import { FreeFlyGuide } from '@/components/FreeFlyGuide';
import { TwitchClip } from '@/components/TwitchClip';
import { getEventStatus, getActiveBonusOverride, iaeStillAheadThisYear, REFERRAL_URL, REFERRAL_CODE } from '@/data/events';
import { formatMonthDayUTC, formatRangeUTC } from '@/lib/format';
import { DiscordCTA } from '@/components/DiscordCTA';
import { IaeReadyBlock } from '@/components/IaeReadyBlock';
import { HelpNights } from '@/components/HelpNights';
import { PostFreeFlyBlock } from '@/components/PostFreeFlyBlock';

// Germany is the #2 visitor country on every network site (Vercel, Nov 2026:
// 10–16% of visitors, reading the English pages). One German line points them
// at the German referral-code page on dayonecitizen.com.
const DE_REFERRAL_URL =
  'https://dayonecitizen.com/de/referral-code?utm_source=freeflyevent&utm_medium=referral&utm_campaign=de-line';

const DEFENSECON_CLIP_ID = 'SneakyResourcefulStingrayBlargNaut-oB90qB92tLYAmJbF';

// Hourly ISR: metadata and Event JSON-LD are derived from getEventStatus(),
// so they must re-render when an event starts or ends, not only on deploy.
// (The banner re-checks client-side every minute as well.)
export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const status = getEventStatus();
  if (status.state === 'ACTIVE') {
    const bonus = getActiveBonusOverride();
    const ends = formatMonthDayUTC(status.endsAt);
    return {
      title: `Star Citizen Free Fly Active — Ends ${ends}`,
      description: bonus
        ? `${status.event.name} Free Fly runs through ${ends}. Sign up with a referral code for ${bonus.text}.`
        : `Star Citizen is free to play through ${ends} — ${status.event.name} Free Fly is live. Create a free account and claim 50,000 UEC with a referral code.`,
      keywords: [
        'Star Citizen free fly active',
        'Star Citizen free to play now',
        `${status.event.name} free fly`,
        'play Star Citizen free',
        'Star Citizen referral bonus',
        'STAR-GCQJ-N6NC',
      ],
      alternates: { canonical: '/' },
      openGraph: {
        type: 'website',
        siteName: 'freeflyevent.com',
        images: ['/images/og-image.png'],
        title: `Star Citizen Free Fly is LIVE — ${status.event.name} Through ${ends}`,
        description: `Star Citizen is free to play right now. ${status.event.name} Free Fly runs through ${ends} — create your free account and lock in 50,000 UEC before it ends.`,
      },
      twitter: {
        card: 'summary_large_image',
        title: `Star Citizen Free Fly is LIVE — ${status.event.name} (ends ${ends})`,
        description: `Play Star Citizen free right now. ${status.event.name} Free Fly runs through ${ends}. Claim 50,000 UEC with a referral code at signup.`,
      },
    };
  }
  if (status.state === 'CANCELLED_FREE_FLY') {
    return {
      title: `${status.event.name} Free Fly Cancelled — 50,000 UEC Still Active`,
      description: `CIG cancelled the ${status.event.name} Free Fly. You can still create a free RSI account and claim 50,000 UEC with a referral code.`,
      keywords: [
        'Star Citizen free fly cancelled',
        `${status.event.name} free fly cancelled`,
        'free fly cancelled server issues',
        'Star Citizen 50000 UEC no free fly',
        'Star Citizen referral bonus',
        'STAR-GCQJ-N6NC',
      ],
      alternates: { canonical: '/' },
      openGraph: {
        type: 'website',
        siteName: 'freeflyevent.com',
        images: ['/images/og-image.png'],
        title: `${status.event.name} Free Fly Cancelled — 50,000 UEC Still Available`,
        description: `CIG pulled the Free Fly for ${status.event.name}. ${status.event.cancelledNote ?? ''} Your 50,000 UEC referral bonus still works. Sign up now.`.replace(/\s+/g, ' '),
      },
      twitter: {
        card: 'summary_large_image',
        title: `Star Citizen Free Fly Cancelled (${status.event.name})`,
        description: `CIG pulled the ${status.event.name} Free Fly — but your 50,000 UEC signup bonus still works.`,
      },
    };
  }
  // UPCOMING state — event announced but not started
  if (status.state === 'UPCOMING') {
    // Put the dates in the snippet itself — "when" queries were getting
    // impressions but no clicks when the title only said "Coming Soon".
    const range = formatRangeUTC(status.event.start, status.event.end);
    return {
      title: `Next Star Citizen Free Fly — ${status.event.name}, ${range}`,
      description: status.event.freeFlyActive === false
        ? `The next Star Citizen Free Fly is ${status.event.name}. Track the countdown and lock in your 50,000 UEC referral bonus before it starts.`
        : `Star Citizen is free to play ${range} during ${status.event.name} — no purchase needed. Track the countdown and lock in 50,000 UEC before it starts.`,
      keywords: [
        'next star citizen free fly',
        'when is the next star citizen free fly',
        'star citizen free fly upcoming',
        'star citizen free fly 2026',
        'star citizen free fly dates',
        'STAR-GCQJ-N6NC',
      ],
      alternates: { canonical: '/' },
      openGraph: {
        type: 'website',
        siteName: 'freeflyevent.com',
        images: ['/images/og-image.png'],
        title: `Next Star Citizen Free Fly — ${status.event.name} Coming Soon`,
        description: `The next Star Citizen Free Fly is ${status.event.name}. Lock in your 50,000 UEC referral bonus before the event starts.`,
      },
      twitter: {
        card: 'summary_large_image' as const,
        title: `Next Star Citizen Free Fly — ${status.event.name}`,
        description: `Track the countdown for ${status.event.name} and lock in your 50,000 UEC referral bonus before it starts.`,
      },
    };
  }

  // INACTIVE / default state — between events.
  // Bing serves the homepage for "is star citizen free" and "when is the star
  // citizen free to play event" (Oct 2026 BWT pull: 0.4% and 0% CTR), so the
  // snippet answers both questions outright. The title must stay true between
  // events, so it never names a month CIG has not announced (Grok audit
  // 2026-12-01: "Next: May" was wrong — 2026 had five windows, Feb to Nov).
  const title = 'Star Citizen Free Fly: Play Free (Next: Not Announced)';
  const description =
    'Is Star Citizen free? Only during Free Fly events, a week or two each. CIG ran five in 2026, February to November. The next is not announced yet.';
  return {
    title,
    description,
    keywords: [
      'is star citizen free',
      'star citizen free fly',
      'when is the next star citizen free fly',
      'when is the star citizen free to play event',
      'star citizen free fly 2026',
      'star citizen free fly schedule',
      'star citizen free fly dates',
      'next star citizen free fly event',
      'star citizen free fly history',
      'STAR-GCQJ-N6NC',
    ],
    alternates: { canonical: '/' },
    openGraph: {
      type: 'website',
      siteName: 'freeflyevent.com',
      images: ['/images/og-image.png'],
      title,
      description,
    },
    twitter: {
      card: 'summary_large_image' as const,
      title,
      description,
    },
  };
}

export default function HomePage() {
  // Server-side initial state — used for the static SEO/schema content.
  // The banner re-derives state on the client every minute so it stays
  // accurate without a redeploy.
  const status = getEventStatus();

  return (
    <>
      {/* Banner: ABOVE the nav, full width, the most visible element on page */}
      <EventStatusBanner variant="bar" />
      <NavBar />

      <main>
        {/* HERO */}
        <section className="relative">
          <HeroCarousel>
            <div className="max-w-3xl">
              <span className="eyebrow mb-5">Star Citizen · Free Fly Tracker</span>
              <h1 className="heading-display text-[clamp(2rem,5vw,3.25rem)]">
                Star Citizen <span className="text-accent">Free Fly</span> Events
              </h1>
              <p className="mt-5 max-w-xl text-base text-white/85 sm:text-lg">
                Anyone can play Star Citizen for free during Free Fly events. Create
                your free account with our code first — the 50,000 UEC bonus can&apos;t
                be added later.
              </p>
              <p className="mt-3 text-sm text-white/60" lang="de">
                Auf Deutsch:{' '}
                <Link
                  href={DE_REFERRAL_URL}
                  hrefLang="de"
                  className="text-accent underline-offset-4 hover:underline"
                >
                  So gibst du den Code bei der Anmeldung ein →
                </Link>
              </p>
              <div className="mt-8 max-w-md">
                <Link
                  href="#current-event"
                  className="mt-5 inline-block text-sm text-white/60 hover:text-accent"
                >
                  See current event status ↓
                </Link>
              </div>
            </div>
          </HeroCarousel>
        </section>

        {/* CURRENT / UPCOMING — large status banner */}
        <section id="current-event" className="container-wide -mt-8 sm:-mt-12 relative z-10">
          <EventStatusBanner variant="hero" />
        </section>

        {/* POST-EVENT — 30 days after a Free Fly ends: "your code is locked in" */}
        <PostFreeFlyBlock placement="home" />

        {/* IAE 2956 READINESS — only while this year's IAE is still ahead */}
        {iaeStillAheadThisYear() && <IaeReadyBlock />}

        {/* DEFENSECON CANCELLATION — DefenseCon-specific story (Twitch clip,
            quotes), so only shown for that event. Any other cancelled event
            is covered by the banner's cancelledNote. */}
        {status.state === 'CANCELLED_FREE_FLY' && status.event.id === 'defensecon-2026' && (
          <section id="cancellation" className="container-narrow py-16 sm:py-20">
            <div className="rounded-2xl border border-white/10 bg-blackMid/60 p-8 sm:p-12">

              {/* Header */}
              <div className="mb-8 max-w-2xl">
                <span className="eyebrow text-muted/80">DefenseCon 2026 — What Happened</span>
                <h2 className="heading-display mt-4 text-3xl sm:text-4xl">
                  The first time in Star Citizen history a Free Fly has been cancelled.
                </h2>
                <p className="mt-5 text-white/80">
                  CIG pulled the Free Fly portion of DefenseCon 2956 mid-event due to server
                  performance issues — something that has never happened in over a decade of
                  Free Fly events. They didn&apos;t go quiet: they went live on Twitch to explain
                  it directly to the community.
                </p>
              </div>

              {/* Twitch embed */}
              <div className="mb-8">
                <div className="mb-3 flex items-center gap-2">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="text-[#9147ff]"
                    aria-hidden
                  >
                    <path d="M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714z" />
                  </svg>
                  <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#9147ff]">
                    Official statement — CIG on Twitch
                  </span>
                </div>
                <TwitchClip
                  clipId={DEFENSECON_CLIP_ID}
                  title="CIG explains the DefenseCon Free Fly cancellation"
                />
              </div>

              {/* Rolling with it */}
              <div className="grid gap-6 sm:grid-cols-3 border-t border-white/10 pt-8">
                <div>
                  <div className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-muted">
                    What CIG said
                  </div>
                  <p className="text-sm text-white/80">
                    Server load under the DefenseCon traffic made a stable Free Fly
                    experience impossible. CIG made the call to pull it rather than let
                    new players hit a broken game as their first impression.
                  </p>
                </div>
                <div>
                  <div className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-muted">
                    The community take
                  </div>
                  <p className="text-sm text-white/80">
                    Disappointing? Yes. But CIG were transparent about it in real time.
                    This is Star Citizen — the community rolls with the punches.
                    The game will get a better Free Fly window when the servers can
                    handle it.
                  </p>
                </div>
                <div>
                  <div className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-muted">
                    What you can still do
                  </div>
                  <p className="text-sm text-white/80">
                    The <strong className="text-accent">50,000 UEC referral bonus</strong> is
                    still available — create a free RSI account now and it&apos;s locked in
                    for the next Free Fly. Buying a Game Package during DefenseCon still
                    earns the <strong className="text-white">referral clothing pack</strong>.
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <CTAButton size="lg" trackingLabel="home-cancelled-event">Claim Your 50,000 UEC Bonus Anyway</CTAButton>
                <Link
                  href="/event-history"
                  className="group btn-secondary"
                >
                  See all past Free Fly events
                  <ArrowIcon />
                </Link>
              </div>
              <DiscordCTA />
            </div>
          </section>
        )}

        <HelpNights />

        {/* WHAT IS A FREE FLY */}
        <section className="container-narrow py-16 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="eyebrow">The Basics</span>
              <h2 className="heading-display mt-4 text-3xl sm:text-4xl">
                What is a Free Fly event?
              </h2>
            </div>
            <div className="space-y-4 lg:col-span-7 text-white/85">
              <p>
                Several times a year, Cloud Imperium Games — the studio behind
                Star Citizen — opens the game to everyone. For roughly 10 days,{' '}
                <strong className="text-white">no purchase is required.</strong>{' '}
                You make a free RSI account, download the launcher, and you&apos;re
                in.
              </p>
              <p>
                Free Fly is event-based, not always on. In 2026 CIG ran five
                windows: <strong className="text-accent">Coramor</strong> in
                February, <strong className="text-accent">Captains of
                Industry</strong> in April, <strong className="text-accent">DefenseCon</strong>{' '}
                in May, <strong className="text-accent">Foundation Festival</strong>{' '}
                from late July, and the <strong className="text-accent">Intergalactic
                Aerospace Expo (IAE)</strong> in November. Each one is announced
                in an official Comm-Link shortly before it starts. The{' '}
                <Link href="/free-fly-schedule" className="text-accent underline-offset-2 hover:underline">
                  Free Fly schedule
                </Link>{' '}
                lists all five. Still asking &ldquo;
                <Link href="/next-free-fly" className="text-accent underline-offset-2 hover:underline">
                  when is the next Free Fly
                </Link>
                ?&rdquo; That page tracks the answer.
              </p>
              <p>
                Free Fly is the moment to try Star Citizen. If you bounce off,
                you&apos;ve lost nothing. If you&apos;re hooked, you&apos;ll know
                it within an afternoon — and you can decide whether to grab a
                Game Package while still inside the event window. Wondering{' '}
                <Link href="/is-star-citizen-free" className="text-accent underline-offset-2 hover:underline">
                  is Star Citizen free to play?
                </Link>{' '}
                outside of Free Fly too — the honest answer is no, but here&apos;s
                the full breakdown of what each tier gets you.
              </p>
            </div>
          </div>
        </section>

        {/* WHAT CAN YOU DO — checklist */}
        <section className="relative border-y border-white/5 bg-blackMid/40">
          <div className="glow-horizon pointer-events-none absolute inset-x-0 top-0 h-32" aria-hidden />
          <div className="container-narrow py-16 sm:py-20">
            <div className="mb-10 max-w-2xl">
              <span className="eyebrow">Your First 60 Minutes</span>
              <h2 className="heading-display mt-4 text-3xl sm:text-4xl">
                What can you do during a Free Fly?
              </h2>
              <p className="mt-4 text-muted">
                Use this checklist whether the event is live now or you&apos;re
                preparing for the next one. Each step is bite-sized — get
                through them and you&apos;ll have a real sense of the game.{' '}
                The numbered steps happen once the event is live. The gold box is
                the one thing to do beforehand.
              </p>
            </div>
            <FreeFlyGuide state={status.state} />
            <DiscordCTA />

            {/* Funnel handoff: after signup, send visitors to dayonecitizen */}
            <aside className="card mt-12 border-accent/30 sm:p-8" aria-labelledby="next-step-heading">
              <span className="eyebrow">Signed up? Your next step</span>
              <h2 id="next-step-heading" className="heading-display mt-4 text-2xl sm:text-3xl">
                New to Star Citizen? Start here
              </h2>
              <p className="mt-3 max-w-2xl text-muted">
                DayOneCitizen walks you through your first 30 days in the game. It also
                helps you decide whether to buy.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                <a
                  href="https://dayonecitizen.com/day-one-citizen"
                  className="group btn-primary"
                  target="_blank"
                  rel="noopener"
                >
                  Start your first 30 days
                  <ArrowIcon />
                </a>
                <a
                  href="https://dayonecitizen.com/day-one-citizen/worth-buying"
                  className="text-sm text-accent underline underline-offset-2 hover:text-accent-hover"
                  target="_blank"
                  rel="noopener"
                >
                  Is Star Citizen worth buying?
                </a>
              </div>
            </aside>
          </div>
        </section>



      </main>

      <PageSources route="/" />

      <Footer />

      {/* JSON-LD: Event schema for the active, cancelled, or upcoming event */}
      {(status.state === 'ACTIVE' || status.state === 'CANCELLED_FREE_FLY' || status.state === 'UPCOMING') && (
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Event',
              name: status.event.name,
              startDate: status.event.start,
              endDate: status.event.end,
              eventAttendanceMode: 'https://schema.org/OnlineEventAttendanceMode',
              eventStatus:
                status.state === 'CANCELLED_FREE_FLY'
                  ? 'https://schema.org/EventMovedOnline'
                  : 'https://schema.org/EventScheduled',
              location: {
                '@type': 'VirtualLocation',
                url: REFERRAL_URL,
              },
              description: `${status.event.name} — ${
                status.state === 'CANCELLED_FREE_FLY'
                  ? 'Free Fly access was cancelled by CIG due to performance issues. New players can still sign up for a free RSI account and claim 50,000 UEC with a referral code.'
                  : `Star Citizen Free Fly event. ${status.event.notes ?? ''}`
              }`,
              organizer: {
                '@type': 'Organization',
                name: 'Cloud Imperium Games',
                url: 'https://www.robertsspaceindustries.com/',
              },
              offers: {
                '@type': 'Offer',
                price: '0',
                priceCurrency: 'USD',
                availability: 'https://schema.org/InStock',
                url: REFERRAL_URL,
                validFrom: status.event.start,
              },
            }),
          }}
        />
      )}
      {/* JSON-LD: FAQPage — surfaces FAQ accordion in Bing rich results */}
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: [
              {
                '@type': 'Question',
                name: 'What is a Star Citizen Free Fly event?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'A Star Citizen Free Fly event is a limited-time period — typically 10 days — when Cloud Imperium Games opens Star Citizen to everyone at no cost. No purchase is required: you create a free RSI account, download the launcher, and play. Free Fly is event-based, not always on: in 2026 CIG ran five windows (Coramor in February, Captains of Industry in April, DefenseCon in May, Foundation Festival from late July and IAE in November).',
                },
              },
              {
                '@type': 'Question',
                name: 'How do I get the 50,000 UEC referral bonus during Free Fly?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'During signup on robertsspaceindustries.com, paste a referral code into the Referral Code field on the account creation form. Using code STAR-GCQJ-N6NC will credit your new account with 50,000 UEC — Star Citizen\'s in-game currency — the moment you log in. The code must be entered at or within 24 hours of signup; it cannot be added later.',
                },
              },
              {
                '@type': 'Question',
                name: 'Can I still get the 50,000 UEC bonus if there is no active Free Fly event?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Yes. The 50,000 UEC referral bonus is awarded when you create a free RSI account using a referral code — regardless of whether a Free Fly event is active. Creating the account now locks in your bonus before the next Free Fly opens.',
                },
              },
              {
                '@type': 'Question',
                name: 'When is the next Star Citizen Free Fly event?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Free Fly windows are scheduled several times a year and announced in an official Comm-Link shortly before they start. In 2026 there were five: Coramor in February, Captains of Industry in April, DefenseCon in May, Foundation Festival from late July and IAE in November. Check the freeflyevent.com homepage for the current event status, countdown timer, and announced dates.',
                },
              },
              {
                '@type': 'Question',
                name: 'Do I keep progress after a Free Fly event ends?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Your RSI account and any UEC you earned persist after the Free Fly ends. In-game assets acquired with loaner ships are returned, but your account, referral bonus UEC, and any purchases made during the event remain. If you buy a Game Package during Free Fly, all progress carries over seamlessly.',
                },
              },
            ],
          }),
        }}
      />
    </>
  );
}
