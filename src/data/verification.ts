// Single source of truth for the /referral-code "Verified working" stamp
// and the dated verification log. Updated by scripts/verify-referral.mjs in
// the portfolio root after Doc's daily check — avoid hand-editing dates.
// FALLBACK ONLY: the root layout reads the live date from
// dayonecitizen.com/api/referral-verified (src/lib/referral-verified.ts).

export const VERIFIED_ON = '2026-11-17'
export const VERIFIED_DISPLAY = 'November 17, 2026'
export const VERIFIED_MONTH = 'November 2026'

export type VerificationEntry = {
  display: string
  text: string
  source?: { href: string; label: string }
}

export const VERIFICATION_LOG: VerificationEntry[] = [
  // __VERIFY_LOG_INSERT__ (newest first — the verify script prepends here)
  {
    display: 'October 28, 2026',
    text: 'STAR-GCQJ-N6NC entered on the live RSI enlist page. RSI accepted it and showed the code as applied. (manual check in a real browser)',
  },
]
