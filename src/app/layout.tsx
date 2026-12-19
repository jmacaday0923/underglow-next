import type { Metadata, Viewport } from "next";
import { Hedvig_Letters_Serif, Instrument_Sans } from "next/font/google";
import { site } from "@/content/site";
import "./globals.css";

const hedvig = Hedvig_Letters_Serif({
  variable: "--font-hedvig",
  subsets: ["latin"],
  weight: "400",
});

const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  // A fictional clinic should never turn up in a real search for one.
  robots: { index: false, follow: false },
  openGraph: {
    type: "website",
    title: site.title,
    description: site.description,
    url: "/",
  },
};

export const viewport: Viewport = {
  themeColor: "#fcf8fb",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${hedvig.variable} ${instrument.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
