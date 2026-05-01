import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import BenefitCards from "@/components/BenefitCards";
import MarketplaceExplanation from "@/components/MarketplaceExplanation";
import LaunchMarket from "@/components/LaunchMarket";
import WaitlistForm from "@/components/WaitlistForm";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <HowItWorks />
        <BenefitCards />
        <MarketplaceExplanation />
        <LaunchMarket />
        <WaitlistForm />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
