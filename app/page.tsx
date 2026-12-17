import type { Metadata } from "next";
import HomeExperience from "./home-experience";

export const metadata: Metadata = {
  title: "Climb Kili 2028 · Climb a Mountain. Build a Home.",
};

export default function Home() {
  return <HomeExperience />;
}
