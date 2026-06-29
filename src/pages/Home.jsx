import SeoHead from "../components/SeoHead";
import HeroSlider from "../components/HeroSlider";
import LuxuryMarquee from "../components/LuxuryMarquee";
import HeroSection from "../components/HeroSection";
import ProjectTabs from "../components/ProjectTabs";
import WhyChooseUs from "../components/WhyChooseUs";
import LuxuryCTA from "../components/LuxuryCTA";

export default function Home() {
  return (
    <>
      <SeoHead
        title="Home"
        description="Namma Bengaluru Estates - Premium gated community plots, luxury apartments and farmland in Bengaluru. BMRDA approved projects."
        keywords="plots Bengaluru, gated community, apartments, farmland, BMRDA approved"
      />
      <HeroSlider />
      <LuxuryMarquee />
      <HeroSection />
      <ProjectTabs />
      <WhyChooseUs />
      <LuxuryCTA />
    </>
  );
}
