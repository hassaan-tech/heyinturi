import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import VideoSection from "@/components/sections/VideoSection";
import ProblemsSection from "@/components/sections/ProblemsSection";
import SolutionSection from "@/components/sections/SolutionSection";
import ARTryOnSection from "@/components/sections/ARTryOnSection";
import AnalyticsSection from "@/components/sections/AnalyticsSection";
import PictureWordsSection from "@/components/sections/PictureWordsSection";
import PricingSection from "@/components/sections/PricingSection";
import FinalCTASection from "@/components/sections/FinalCTASection";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <VideoSection />
        <ProblemsSection />
        <SolutionSection />
        <ARTryOnSection />
        <AnalyticsSection />
        <PictureWordsSection />
        <PricingSection />
        <FinalCTASection />
      </main>
      <Footer />
    </>
  );
}
