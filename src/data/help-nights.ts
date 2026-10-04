export type HelpNight = {
  title: string;
  /** ISO 8601 with offset, e.g. "2026-11-21T19:00:00-06:00" */
  startsAt: string;
  durationMinutes: number;
  /** https://discord.com/events/<guildId>/<eventId> */
  discordEventUrl?: string;
  note?: string;
};

/**
 * New Player Help Nights, listed on the homepage and /event-guide.
 *
 * Doc adds an entry here AFTER creating the matching Discord Scheduled Event
 * (event URL format: https://discord.com/events/<guildId>/<eventId>).
 * The site never calls the Discord API; this file is the only source.
 * Past entries are filtered out automatically, so they can stay or be removed.
 */
export const HELP_NIGHTS: HelpNight[] = [];

export function upcomingHelpNights(now: Date = new Date()): HelpNight[] {
  return HELP_NIGHTS.filter((n) => new Date(n.startsAt).getTime() > now.getTime()).sort(
    (a, b) => new Date(a.startsAt).getTime() - new Date(b.startsAt).getTime(),
  );
}
