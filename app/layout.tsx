import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jeremiah Su — The Beyond Monetization Playbook",
  description:
    "A 90-day operating plan to turn Jeremiah Su's stage authority, exit credibility, and AI-native expertise into an owned $150K+ funnel.",
  openGraph: {
    title: "The Beyond Monetization Playbook",
    description:
      "Stop renting other people's stages. Build the funnel. Own the room.",
    type: "website",
  },
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%2308080a'/%3E%3Ctext x='50' y='70' font-size='70' text-anchor='middle' fill='%23ff4d0a' font-family='serif'%3EJ%3C/text%3E%3C/svg%3E",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
        />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
