import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ContextSection from "@/components/ContextSection";
import ExpertiseSection from "@/components/ExpertiseSection";
import MethodSection from "@/components/MethodSection";
import SectorsSection from "@/components/SectorsSection";
import DiffSection from "@/components/DiffSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import SpotlightCursor from "@/components/effects/SpotlightCursor";

const Index = () => {
  return (
    <div className="dark min-h-screen bg-background text-foreground antialiased">
      <SpotlightCursor />
      <Navbar />
      <HeroSection />
      <ContextSection />
      <ExpertiseSection />
      <MethodSection />
      <SectorsSection />
      <DiffSection />
      <CTASection />
      <Footer />
    </div>
  );
};

export default Index;
