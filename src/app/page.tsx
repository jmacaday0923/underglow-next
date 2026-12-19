import { DemoBanner, Header } from "@/components/Header";
import { Hero } from "@/components/Hero";

export default async function Home() {
  return (
    <>
      <DemoBanner />
      <div id="top">
        <Header />
        <main>
          <Hero />
        </main>
      </div>
    </>
  );
}
