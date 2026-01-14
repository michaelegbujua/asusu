import Navbar from "@/components/landing/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import LanguageSelector from "@/components/landing/LanguageSelector";
import FeaturesSection from "@/components/landing/FeaturesSection";
import LessonPreview from "@/components/landing/LessonPreview";
import GamificationPreview from "@/components/landing/GamificationPreview";
import CultureHubPreview from "@/components/landing/CultureHubPreview";
import TestimonialsSection from "@/components/landing/TestimonialsSection";
import CTASection from "@/components/landing/CTASection";
import Footer from "@/components/landing/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroSection />
        <LanguageSelector />
        <FeaturesSection />
        <LessonPreview />
        <GamificationPreview />
        <CultureHubPreview />
        <TestimonialsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
