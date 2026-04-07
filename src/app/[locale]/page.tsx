import HeroSection from "@/components/HeroSection";
import WhyYoumiSection from "@/components/WhyYoumiSection";
import HighlightsSection from "@/components/HighlightsSection";
import AppFeaturesSection from "@/components/AppFeaturesSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import CtaSection from "@/components/CtaSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <WhyYoumiSection />
      <HighlightsSection />
      <AppFeaturesSection />
      <TestimonialsSection />
      <CtaSection />
      <Footer />
    </main>
  );
}
