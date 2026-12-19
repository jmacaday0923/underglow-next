import { Booking } from "@/components/Booking";
import { Finder } from "@/components/Finder";
import { FirstVisit } from "@/components/FirstVisit";
import { Footer } from "@/components/Footer";
import { DemoBanner, Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Honesty } from "@/components/Honesty";
import { Prices } from "@/components/Prices";
import { getTreatments } from "@/lib/treatments";

export default async function Home() {
  const treatments = await getTreatments();

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-10 focus:rounded-control focus:bg-white focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <DemoBanner />
      <div id="top">
        <Header />
        <main id="main">
          <Hero />
          <Finder treatments={treatments} />
          <Prices treatments={treatments} />
          <FirstVisit />
          <Honesty />
          <Booking />
        </main>
      </div>
      <Footer />
    </>
  );
}
