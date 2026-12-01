import { VERIFIED_DISPLAY, VERIFIED_ON } from "@/data/verification";

export type ReferralVerified = { iso: string; display: string };

// Network-wide "Code last verified" date. The single source is
// dayonecitizen.com/api/referral-verified (src/data/verification.ts in the
// dayonecitizen repo, bumped by `npm run verify-referral -- --attest` after
// Doc's daily check). Read server-side and revalidated hourly; the local
// src/data/verification.ts is only a fallback if that fetch fails.
const SOURCE = "https://dayonecitizen.com/api/referral-verified";

export async function getReferralVerified(): Promise<ReferralVerified> {
  try {
    const res = await fetch(SOURCE, { next: { revalidate: 3600 } });
    if (res.ok) {
      const j = (await res.json()) as { verifiedOn?: string; display?: string };
      if (j.verifiedOn && /^\d{4}-\d{2}-\d{2}$/.test(j.verifiedOn) && j.display) {
        return { iso: j.verifiedOn, display: j.display };
      }
    }
  } catch {
    // fall through to the bundled date
  }
  return { iso: VERIFIED_ON, display: VERIFIED_DISPLAY };
}
