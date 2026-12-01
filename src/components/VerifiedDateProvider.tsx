'use client';

import { createContext, useContext } from 'react';
import { VERIFIED_DISPLAY } from '@/data/verification';

// Carries the network-wide "Code last verified" date (fetched once in the
// root layout from dayonecitizen.com/api/referral-verified) down to client
// and server components alike, so it is server-rendered into the HTML.
const VerifiedDateContext = createContext<string>(VERIFIED_DISPLAY);

export function VerifiedDateProvider({ display, children }: { display: string; children: React.ReactNode }) {
  return <VerifiedDateContext.Provider value={display}>{children}</VerifiedDateContext.Provider>;
}

export function useVerifiedDisplay(): string {
  return useContext(VerifiedDateContext);
}
