
import Hero from "../components/landing/Hero";
import TechMarquee from "../components/landing/TechMarquee";
import Features from "../components/landing/Features";
import HowItWorks from "../components/landing/HowItWorks";
import Domains from "../components/landing/Domains";
import FinalCTA from "../components/landing/FinalCTA";
import Footer from "../components/landing/Footer";

export default function Landing() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Hero />
      <TechMarquee />
      <Features />
      <HowItWorks />
      <Domains />
      <FinalCTA />
      <Footer />
    </main>
  );
}
