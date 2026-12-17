"use client";

import Image from "next/image";
import { useState } from "react";
import { climbers, givingUrl } from "./campaign-data";
import { CAMPAIGN_GOAL, formatUsd } from "./campaign-math";
import { useCampaignStats, type CampaignStats, type LiveMember } from "./campaign-stats";
import ChallengeBuilder from "./challenge-builder";
import GiftCalculator from "./gift-calculator";
import KiliRoute from "./kili-route";
import { DonationDrawer, Footer, MobileGiveBar, PartnerForm, partnerTiers, SiteHeader } from "./site-ui";
import TeamRoster, { initials } from "./team-roster";

// The campaign API orders members by funds raised, then donor count.
function topFundraisers(stats: CampaignStats | null) {
  return stats?.members.filter((member) => member.raised > 0).slice(0, 3) ?? [];
}

function FundraiserPortrait({ member }: { member: LiveMember }) {
  const photo = member.picture || climbers.find((climber) => climber.givebutterId === member.id)?.image;
  if (!photo) return <span className="exp-initials" aria-hidden="true">{initials(member.name)}</span>;
  // Givebutter hosts member photos on external domains.
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={photo} alt="" loading="lazy" />;
}

const profile = "M20 275L76 266L115 234L144 240L188 197L220 210L260 180L291 191L348 133L375 152L416 112L432 120L487 45L530 94L596 124";

function ElevationPreview() {
  return (
    <svg className="exp-profile" viewBox="0 0 630 340" fill="none" role="img" aria-label="Illustrated ascent through forest and alpine desert to the 5,895 metre summit">
      <defs>
        <linearGradient id="sunrise-line">
          <stop stopColor="#a1f4ff" />
          <stop offset=".55" stopColor="#ffdcac" />
          <stop offset="1" stopColor="#ff853e" />
        </linearGradient>
        <linearGradient id="sky" x2="0" y2="1">
          <stop stopColor="#ff914a" stopOpacity=".4" />
          <stop offset="1" stopColor="#92e8fa" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M20 279 H605 M20 210 H605 M20 140 H605 M20 70 H605" stroke="white" opacity=".27" strokeDasharray="3 6" />
      <path d={profile + "V310H20Z"} fill="url(#sky)" />
      <path d={profile} stroke="url(#sunrise-line)" strokeWidth="3" />
      {[[20, 275], [188, 197], [348, 133], [487, 45]].map(([x, y]) => (
        <g key={x}>
          <circle cx={x} cy={y} r="12" fill="#ffae603d" />
          <circle cx={x} cy={y} r="5" fill="#ffe6bf" />
        </g>
      ))}
      <g fill="white" fontSize="22" fontWeight="600" textAnchor="middle">
        <text x="20" y="316" textAnchor="start">Base</text>
        <text x="487" y="20">5,895 m</text>
        <text x="348" y="105">Alpine desert</text>
        <text x="188" y="164">Forest</text>
      </g>
    </svg>
  );
}

function FundraisingProgress({ stats }: { stats: CampaignStats | null }) {
  const goal = stats && stats.goal > 0 ? stats.goal : CAMPAIGN_GOAL;
  return (
    <aside id="ascent" className="exp-facts" aria-label="Campaign progress">
      {stats ? (
        <a className="exp-progress" href="#gift">
          <div className="exp-row">
            <span><strong>{formatUsd(stats.raised)}</strong> raised</span>
            <span>of {formatUsd(goal)}</span>
          </div>
          <progress value={stats.raised} max={goal} aria-label="Amount raised in US dollars" />
        </a>
      ) : (
        <a className="exp-progress" href={givingUrl} target="_blank" rel="noopener noreferrer">
          <div className="exp-row">
            <span><strong>US$1 million</strong> goal</span>
            <span>View progress on Givebutter ↗</span>
          </div>
        </a>
      )}
      <a className="exp-faces" href="#team">
        {topFundraisers(stats).map((member) => <FundraiserPortrait key={member.id} member={member} />)}
        <span>Meet the team ↗</span>
      </a>
    </aside>
  );
}

export default function HomeExperience() {
  const [donationOpen, setDonationOpen] = useState(false);
  const [partnerTier, setPartnerTier] = useState("ASCENT");
  const stats = useCampaignStats();
  const featured = topFundraisers(stats);
  const donate = () => setDonationOpen(true);

  return (
    <main className="expedition" id="top">
      <div className="exp-hero">
        <SiteHeader onSupport={donate} />
        <div className="exp-intro">
          <p className="exp-label">Valentine’s Day summit · <time dateTime="2028-02-14">14 Feb 2028</time></p>
          <h1>Kilimanjaro<br />2028</h1>
          <p className="exp-description">Follow the ascent and help fund 12 family-style homes for children in Zimbabwe.</p>
          <div className="exp-actions">
            <button className="exp-button" onClick={donate}>Donate <span aria-hidden="true">↗</span></button>
            <a className="exp-link" href="#route">Explore the route</a>
          </div>
          <span className="exp-location">Uhuru Peak / Tanzania</span>
          <ElevationPreview />
        </div>
      </div>
      <FundraisingProgress stats={stats} />

      <section className="exp-story" id="why">
        <Image src="/images/eden-homes-aerial.webp" alt="Eden campus in Zimbabwe" width={640} height={436} sizes="(max-width: 760px) 100vw, 48vw" />
        <div>
          <p className="exp-label">Eden Ministries · Zimbabwe</p>
          <h2>Where the climb leads.</h2>
          <p>At Eden in Zimbabwe, children grow up together in family-style homes. Our team is raising funds to help build 12 more, with space for everyday life, schoolwork and play.</p>
          <a href="/impact" className="exp-link">Explore the plans →</a>
        </div>
      </section>

      <section className="exp-team" id="team">
        <div className="exp-row">
          <h2>The expedition team</h2>
          <a href="#climbers" className="exp-link">View all climbers →</a>
        </div>
        {featured.length > 0 && (
          <div className="exp-people">
            {featured.map((member) => (
              <a key={member.id} href={member.url} className="exp-person">
                <FundraiserPortrait member={member} />
                <div>
                  <h3>{member.name} <span aria-hidden="true">↗</span></h3>
                  <p>{formatUsd(member.raised)} raised</p>
                </div>
              </a>
            ))}
          </div>
        )}
      </section>

      <section className="exp-closing" id="involved">
        <h2>Start your own challenge</h2>
        <p>Walk, run, cycle or climb where you live. Choose a distance and invite friends to support the homes in Zimbabwe.</p>
        <a href="#community" className="exp-button">Create a challenge ↗</a>
      </section>

      <div className="exp-tools">
        <KiliRoute raised={stats?.raised} />
        <GiftCalculator stats={stats} />
        <TeamRoster stats={stats} />
        <ChallengeBuilder />
        <section className="partners section-glacier" id="partners">
          <div className="section-index">06 / PARTNERS</div>
          <div className="partners__intro" data-reveal><div><p className="eyebrow">BUILD WITH US</p><h2>The mountain takes a team.</h2></div><p>Corporate sponsors, churches, schools, fitness communities, brands and builders can each move a different part of the campaign forward.</p></div>
          <div className="partner-tiers">
            {partnerTiers.map(([title, label, copy], index) => (
              <button type="button" className={partnerTier === title ? "partner-tier active" : "partner-tier"} aria-pressed={partnerTier === title} key={title} onClick={() => setPartnerTier(title)}>
                <span>0{index + 1}</span><h3>{title}</h3><b>{label}</b><p>{copy}</p><small>{partnerTier === title ? "Selected ✓" : "Select this level"}</small>
              </button>
            ))}
          </div>
          <div className="partner-enquiry" data-reveal>
            <div><span>PARTNERSHIP ENQUIRY</span><h3>Let’s build<br />something lasting.</h3><p>Tell us who you are and the level you’re considering. Details for each level are shared directly by the campaign team.</p></div>
            <PartnerForm tier={partnerTier} onTierChange={setPartnerTier} />
          </div>
        </section>
      </div>
      <Footer />
      <DonationDrawer open={donationOpen} onClose={() => setDonationOpen(false)} />
      <MobileGiveBar onSupport={donate} hidden={donationOpen} />
    </main>
  );
}
