import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { ServicesSection } from "./components/ServicesSection";
import { HowItWorksSection } from "./components/HowItWorksSection";
import { IndustriesSection } from "./components/IndustriesSection";
import { GlobalNetworkSection } from "./components/GlobalNetworkSection";
import { WhyChooseSection } from "./components/WhyChooseSection";
import { MissionVisionSection } from "./components/MissionVisionSection";
import { TestimonialsSection } from "./components/TestimonialsSection";
import { CTASection } from "./components/CTASection";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <HowItWorksSection />
        <IndustriesSection />
        <GlobalNetworkSection />
        <WhyChooseSection />
        <MissionVisionSection />
        <TestimonialsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}