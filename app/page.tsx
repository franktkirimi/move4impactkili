import type { Metadata } from "next";
import HomeExperience from "./home-experience";

export const metadata: Metadata = {
  title: "Climb Kili 2028 · Climb a Mountain. Build a Home.",
};

export default function Home() {
  return (
    <>
      <link rel="preload" as="image" href="/kilimanjaro-sunrise.webp" fetchPriority="high" />
      <link rel="preload" as="fetch" href="/api/campaign" crossOrigin="anonymous" />
      <HomeExperience />
    </>
  );
}
