'use client';

import { useVerifiedDisplay } from './VerifiedDateProvider';

const LOG_URL =
  'https://dayonecitizen.com/referral-code?utm_source=freeflyevent&utm_medium=section&utm_campaign=verified-log';

/** Quiet trust line shown under the referral code + Copy chip. Date comes from the network source (dayonecitizen.com). */
export function VerifiedCodeLine({ className = '' }: { className?: string }) {
  const display = useVerifiedDisplay();
  return (
    <p className={`text-xs leading-relaxed text-white/60 ${className}`}>
      Code last verified: {display} on the RSI signup page. Checked daily; log on{' '}
      <a href={LOG_URL} target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-white/80">
        dayonecitizen.com/referral-code
      </a>
      .
    </p>
  );
}
