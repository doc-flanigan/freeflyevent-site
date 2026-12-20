import type { Metadata } from 'next';
import Link from 'next/link';
import { EventStatusBanner } from '@/components/EventStatusBanner';
import { NavBar } from '@/components/NavBar';
import { Footer } from '@/components/Footer';
import { PageSources } from '@/components/PageSources';
import { CTAButton } from '@/components/CTAButton';
import { DiscordCTA } from '@/components/DiscordCTA';
import { HelpNights } from '@/components/HelpNights';
import { LightboxImage } from '@/components/LightboxImage';
import { PageBackdrop } from '@/components/PageBackdrop';
import { PreEventStep } from '@/components/PreEventStep';
import { getEventStatus } from '@/data/events';

// Hourly ISR: the server-rendered EventStatusBanner must flip when an event
// starts or ends, not only on deploy.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Free Fly Event Guide — What to Do First',
  description:
    'Sign up, claim the 50,000 UEC referral bonus, download the launcher, and know what to do first in your Star Citizen Free Fly.',
  alternates: { canonical: '/event-guide' },
  openGraph: {
    type: 'article',
    siteName: 'freeflyevent.com',
    images: ['/images/og-image.png'],
    title: 'Star Citizen Free Fly Event Guide — What to Do First',
    description:
      'Sign up, claim 50,000 UEC, download, and what to do first during a Star Citizen Free Fly.',
  },
};

// 54 words. Shown under the intro and reused as FAQ 1 so the two never drift.
const SHORT_ANSWER =
  "To join a Star Citizen Free Fly, create a free RSI account and enter a referral code at signup for 50,000 UEC. Then install the RSI Launcher and log in while a Free Fly window is open. The event ships are free to fly, and you don't need a Game Package until the event ends.";

// Every answer restates copy that is visible on this page (short answer,
// gold pre-step box, steps 01, 02 and 07), rendered in the FAQ section below.
const FAQS = [
  { q: 'How do I join a Star Citizen Free Fly?', a: SHORT_ANSWER },
  {
    q: 'Do I need to buy Star Citizen to play during a Free Fly?',
    a: 'No. During a Free Fly window anyone with a free RSI account can play, and several ships are unlocked for everyone. If you want to keep playing after the event, pick up a Game Package before the window closes.',
  },
  {
    q: 'How big is the Star Citizen download?',
    a: "The game client is about a 100 GB download, and RSI's minimum spec asks for 150 GB free on an SSD. Start the download early and log in an hour or two before the event opens, because the launcher queues on day one.",
  },
  {
    q: 'Can I add a referral code after I sign up?',
    a: 'Only for about 24 hours after signup. Enter the code on the signup form so the 50,000 UEC lands in your account when you log in.',
  },
];

type StepImage = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

type Step = {
  num: string;
  title: string;
  body: React.ReactNode;
  tip?: React.ReactNode;
  /** Single full-width screenshot below the step text */
  image?: StepImage;
  /** Multiple sequential full-width screenshots below the step text */
  images?: StepImage[];
  /** Multi-tile image strip (e.g. the four planets) */
  gallery?: StepImage[];
};

const STEPS: Step[] = [
  {
    num: '01',
    title: 'Download the RSI Launcher',
    body: (
      <>
        From your account dashboard, download the launcher. The Star Citizen
        client is about a 100 GB download, and RSI&apos;s minimum spec asks
        for 150 GB free on an SSD. Start the download immediately —
        you&apos;ll spend the wait reading the rest of this guide.
      </>
    ),
    tip: 'Pre-launch on event day: log in once an hour or two before the event opens. Patches drop on day one and the launcher always queues.',
    image: {
      src: '/images/guides/rsi-launcher-home-launch-ready.jpg',
      alt: 'RSI Launcher home screen with Star Citizen fully downloaded and the Launch Game button ready',
      caption:
        'The RSI Launcher once the download finishes — when the button says Launch Game, you’re ready to fly.',
      width: 1051,
      height: 768,
    },
  },
  {
    num: '02',
    title: 'Pick a ship from the Free Fly roster',
    body: (
      <>
        During the event, several ships are temporarily unlocked for everyone.
        Featured ships rotate event to event — DefenseCon (formerly Invictus
        Launch Week) spotlights military ships, IAE rotates 100+ ships through
        the event. Check the homepage for the current roster.
      </>
    ),
  },
  {
    num: '03',
    title: 'Run the new-player tutorial',
    body: (
      <>
        Spawn at your starting station, follow the tutorial markers, and learn
        flight, quantum travel, and ship combat fundamentals. About 30–45
        minutes. Skip it and you&apos;ll be lost.
      </>
    ),
  },
  {
    num: '04',
    title: 'Try a delivery mission',
    body: (
      <>
        Press <strong>F1</strong> to open your mobiGlas, open the{' '}
        <strong>Contract Manager</strong> app, and accept a delivery
        contract. Pick up boxes on one moon, deliver to another. You&apos;ll
        learn quantum jumps, planetary landing, and basic UI flow — and
        you&apos;ll get paid.
      </>
    ),
    tip: (
      <>
        Finished your first delivery? That&apos;s the core loop.{' '}
        <a
          href="https://dayonecitizen.com/day-one-citizen"
          className="text-accent underline hover:text-accent-hover"
          target="_blank"
          rel="noopener"
        >
          DayOneCitizen.com
        </a>{' '}
        picks up from here and walks you through your first 30 days, step by
        step.
      </>
    ),
    images: [
      {
        src: '/images/guides/mobiglas-f1-contract-manager-app.webp',
        alt: 'mobiGlas open with the Contract Manager app highlighted',
        caption: 'Press F1 to open mobiGlas, then select the Contract Manager app.',
        width: 1920,
        height: 804,
      },
      {
        src: '/images/guides/first-days-mobiglas-mission-manager.jpg',
        alt: 'mobiGlas mission manager in Star Citizen showing available delivery contracts',
        caption:
          'The Contract Manager app in your mobiGlas (press F1) — browse contracts, accept a delivery, and the route markers do the rest.',
        width: 1200,
        height: 669,
      },
    ],
  },
  {
    num: '05',
    title: 'Visit a major planet',
    body: (
      <>
        Microtech is snow and dense forests. ArcCorp is a planet-spanning
        city. Crusader is a gas giant with floating platforms. Hurston is
        industrial. Each is enormous; pick one and quantum-jump there.
      </>
    ),
    gallery: [
      {
        src: '/images/guides/planet-microtech-new-babbage.jpg',
        alt: 'New Babbage city skyline on the snow planet microTech in Star Citizen',
        caption: 'New Babbage, microTech',
        width: 3440,
        height: 967,
      },
      {
        src: '/images/guides/planet-arccorp-plaza.jpg',
        alt: 'Area18 plaza on the city planet ArcCorp in Star Citizen',
        caption: 'Area18 Plaza, ArcCorp',
        width: 1538,
        height: 2050,
      },
      {
        src: '/images/guides/planet-crusader-orison.jpg',
        alt: 'Floating platforms of Orison above the gas giant Crusader in Star Citizen',
        caption: 'Orison, Crusader',
        width: 3360,
        height: 1440,
      },
      {
        src: '/images/guides/planet-hurston-lorville.jpg',
        alt: 'Industrial city of Lorville on the planet Hurston in Star Citizen',
        caption: 'Lorville, Hurston',
        width: 1538,
        height: 2050,
      },
    ],
  },
  {
    num: '06',
    title: 'Group up',
    body: (
      <>
        Star Citizen is at its best with friends. In game, use the chat
        window and your friends list. Outside the game, Spectrum (RSI&apos;s
        official forum and chat site, in your browser) and Star Citizen
        Discords are where people look for crews. Multi-crew ships need
        crews — that&apos;s the magic of the game.
      </>
    ),
    image: {
      src: '/images/guides/friends-list-party-invite.webp',
      alt: 'In-game friends list with party invite',
      caption: 'The in-game friends list — send a party invite to group up before you fly.',
      width: 1920,
      height: 804,
    },
  },
  {
    num: '07',
    title: 'Decide before the event ends',
    body: (
      <>
        If you&apos;re hooked, grab a Game Package while you&apos;re still
        inside the event window — your progress, hangar items, and referral
        bonus carry over to a paid account seamlessly.
      </>
    ),
  },
];

export default function EventGuidePage() {
  const status = getEventStatus();
  return (
    <>
      <EventStatusBanner variant="bar" />
      <NavBar />
      <PageBackdrop seed={2} />

      <main>
        <section className="container-narrow py-16 sm:py-24">
          <div className="mx-auto max-w-3xl">
            <span className="eyebrow">Beginner&apos;s Guide</span>
            <h1 className="heading-display mt-4 text-[clamp(2rem,5vw,3.25rem)]">
              Your First Star Citizen Free Fly
            </h1>
            <p className="mt-5 text-lg text-muted">
              A complete, no-jargon walkthrough for first-time Star Citizen
              players. Start with the gold box below, then follow the steps in
              order — each step assumes you finished the previous one.
            </p>
            {/* Quotable answer (AEO). Same text as FAQ 1 in the JSON-LD below. */}
            <div className="mt-6 rounded-xl border border-accent/30 bg-accent/5 p-5">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                Short answer
              </span>
              <p className="mt-2 text-white/90">{SHORT_ANSWER}</p>
            </div>
          </div>
        </section>

        <section className="container-narrow pb-20">
          <PreEventStep
            state={status.state}
            copyLocation="event-guide-pre-step"
            trackingLabel="event-guide-pre-step"
            headingLevel="h2"
          />
          <figure className="mb-8 max-w-xl">
            <LightboxImage
              src="/images/guides/rsi-signup-referral-code-field.jpg"
              alt="RSI account signup form with the Referral Code field highlighted and code STAR-GCQJ-N6NC entered"
              width={1200}
              height={1069}
              containerClassName="block overflow-hidden rounded-lg border border-white/10"
              className="w-full h-auto"
            />
            <figcaption className="mt-2 text-xs text-muted">
              The RSI signup form. The Referral Code field is on the form itself — paste the code here before you click Enlist.
            </figcaption>
          </figure>
          <ol className="space-y-5">
            {STEPS.map((s) => (
              <>
                <li key={s.num} className="card flex gap-5 sm:gap-7">
                  <div className="flex-shrink-0">
                    <span className="font-display text-2xl font-bold tracking-tight text-accent/70">
                      {s.num}
                    </span>
                  </div>
                  <div>
                    <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
                      {s.title}
                    </h2>
                    <div className="mt-2 text-white/85">{s.body}</div>
                    {s.tip && (
                      <div className="mt-4 rounded-md border-l-2 border-accent bg-accent/5 px-4 py-3 text-sm text-white/85">
                        <span className="mb-1 block text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                          Tip
                        </span>
                        {s.tip}
                      </div>
                    )}
                    {s.image && (
                      <figure className="mt-5 max-w-xl">
                        <LightboxImage
                          src={s.image.src}
                          alt={s.image.alt}
                          width={s.image.width}
                          height={s.image.height}
                          containerClassName="block overflow-hidden rounded-lg border border-white/10"
                          className="w-full h-auto"
                        />
                        <figcaption className="mt-2 text-xs text-muted">
                          {s.image.caption}
                        </figcaption>
                      </figure>
                    )}
                    {s.images && s.images.map((img) => (
                      <figure key={img.src} className="mt-5 max-w-xl">
                        <LightboxImage
                          src={img.src}
                          alt={img.alt}
                          width={img.width}
                          height={img.height}
                          containerClassName="block overflow-hidden rounded-lg border border-white/10"
                          className="w-full h-auto"
                        />
                        <figcaption className="mt-2 text-xs text-muted">
                          {img.caption}
                        </figcaption>
                      </figure>
                    ))}
                    {s.gallery && (
                      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                        {s.gallery.map((g) => (
                          <figure key={g.src}>
                            <LightboxImage
                              src={g.src}
                              alt={g.alt}
                              width={g.width}
                              height={g.height}
                              sizes="(min-width: 640px) 200px, 50vw"
                              containerClassName="block aspect-[4/3] w-full overflow-hidden rounded-lg border border-white/10"
                              className="h-full w-full object-cover"
                            />
                            <figcaption className="mt-1.5 text-xs text-muted">
                              {g.caption}
                            </figcaption>
                          </figure>
                        ))}
                      </div>
                    )}
                  </div>
                </li>
                {s.num === '06' && (
                  <li key="discord-cta" className="list-none">
                    <DiscordCTA />
                  </li>
                )}
              </>
            ))}
          </ol>
        </section>

        <section className="container-narrow pb-20" aria-labelledby="event-guide-faq-heading">
          <h2 id="event-guide-faq-heading" className="heading-display text-2xl sm:text-3xl">
            Free Fly questions
          </h2>
          <div className="mt-6 space-y-4">
            {FAQS.map(({ q, a }) => (
              <div key={q} className="rounded-xl border border-white/10 bg-blackMid/60 p-5">
                <h3 className="font-semibold text-white">{q}</h3>
                <p className="mt-2 text-sm text-muted">{a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="container-narrow pb-24">
          <div className="rounded-2xl border border-white/10 bg-blackMid/60 p-8 sm:p-10">
            <span className="eyebrow">Need a Glossary?</span>
            <h2 className="heading-display mt-3 text-2xl sm:text-3xl">
              Confused by terms like <em>UEC, pledge, aUEC, AC?</em>
            </h2>
            <p className="mt-3 text-muted">
              Free Fly is packed with acronyms. When you hit one you don&apos;t
              know, the plain-English glossary here has the answer.
            </p>
            <Link href="/glossary" className="btn-secondary mt-6">
              Open the Glossary →
            </Link>
          </div>
        </section>

        <HelpNights />

        <section className="container-narrow pb-24 text-center">
          <h2 className="heading-display text-3xl sm:text-4xl">
            Ready? Take 90 seconds and create your account.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted">
            Even if the event hasn&apos;t started yet — your referral bonus
            locks in the moment you sign up.
          </p>
          <div className="mt-8">
            <CTAButton
              size="lg"
              trackingLabel="event-guide-footer"
            >
              Sign Up Now — Lock In Your 50,000 UEC
            </CTAButton>
          </div>
        </section>
      </main>

      <PageSources route="/event-guide" />

      <Footer />

      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': ['Article', 'HowTo'],
            headline: 'Star Citizen Free Fly Event Guide — What to Do First',
            description:
              'Sign up, claim 50,000 UEC, download, and what to do first during a Star Citizen Free Fly.',
            author: { '@type': 'Person', name: 'Doc_Flanigan' },
            publisher: { '@type': 'Organization', name: 'freeflyevent.com', url: 'https://freeflyevent.com' },
            mainEntityOfPage: 'https://freeflyevent.com/event-guide',
          }),
        }}
      />
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: FAQS.map(({ q, a }) => ({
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
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Free Fly Events',
                item: 'https://freeflyevent.com',
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'Event Guide',
                item: 'https://freeflyevent.com/event-guide',
              },
            ],
          }),
        }}
      />
    </>
  );
}
