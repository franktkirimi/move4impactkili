"use client";

import { ReactNode, useState } from "react";
import { DonationDrawer, Footer, SiteHeader } from "./site-ui";

export default function RouteShell({ children, climber }: { children: ReactNode; climber?: string }) {
  const [donationOpen, setDonationOpen] = useState(false);
  return (
    <main className="expedition route-site">
      <div className="exp-hero"><SiteHeader onSupport={() => setDonationOpen(true)} /></div>
      {children}
      <Footer />
      <DonationDrawer open={donationOpen} onClose={() => setDonationOpen(false)} climber={climber} />
    </main>
  );
}
