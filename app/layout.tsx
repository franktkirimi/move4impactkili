import type { Metadata } from "next";
import { headers } from "next/headers";
import Script from "next/script";
import "./globals.css";
import "./overhaul.css";
import "./expedition.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const origin = `${protocol}://${host}`;
  const description = "Join Move4Impact on Valentine’s Day, February 14, 2028, for a Kilimanjaro climb to help fund 12 family-style homes for children in Zimbabwe.";

  return {
    metadataBase: new URL(origin),
    title: {
      default: "Move4Impact · Climb Kili 2028",
      template: "%s · Move4Impact",
    },
    description,
    keywords: ["Move4Impact", "Climb Kili 2028", "Kilimanjaro", "Zimbabwe", "family-style homes", "fundraising"],
    icons: {
      icon: "/campaign-icon.png",
      shortcut: "/campaign-icon.png",
    },
    openGraph: {
      title: "Climb a Mountain. Build a Home.",
      description,
      type: "website",
      url: origin,
      images: [{ url: `${origin}/climb-kili-hero.png`, width: 1923, height: 817, alt: "Climbers approaching Kilimanjaro at sunrise" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "Climb a Mountain. Build a Home.",
      description,
      images: [`${origin}/climb-kili-hero.png`],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" as="font" type="font/woff2" href="/fonts/spacegrotesk.woff2" crossOrigin="anonymous" />
        <link rel="preload" as="font" type="font/woff2" href="/fonts/dmsans.woff2" crossOrigin="anonymous" />
      </head>
      <body>
        {children}
        <Script src="https://widgets.givebutter.com/latest.umd.cjs?acct=226906&p=other" strategy="lazyOnload" />
      </body>
    </html>
  );
}
