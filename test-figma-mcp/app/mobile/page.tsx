import MobileNavbar from "../../components/MobileNavbar";
import MobileHero from "../../components/MobileHero";
import { MobileVoiceAISection, MobileFinesttSection, MobileRattleSection } from "../../components/MobileLayoutSections";
import MobileBlogSection from "../../components/MobileBlogSection";
import MobileFAQSection from "../../components/MobileFAQSection";
import MobileFooter from "../../components/MobileFooter";

export default function MobilePage() {
  return (
    <div className="flex flex-col items-start relative size-full">
      <MobileNavbar />
      <MobileHero />
      <MobileVoiceAISection />
      <MobileFinesttSection />
      <MobileRattleSection />
      <MobileBlogSection />
      <MobileFAQSection />
      <MobileFooter />
    </div>
  );
}

