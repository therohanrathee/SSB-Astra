import Navbar from "@/components/Navbar";
import SSBHero from "@/components/SSBHero";
import SSBProcessJourney from "@/components/SSBProcessJourney";
import SSBPlatformFeatures from "@/components/SSBPlatformFeatures";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col bg-[var(--canvas-bg)] text-[var(--fg-primary)]">
      <Navbar />
      <SSBHero />
      <SSBProcessJourney />
      <SSBPlatformFeatures />
      <FAQ />
      <Footer />
    </main>
  );
}
