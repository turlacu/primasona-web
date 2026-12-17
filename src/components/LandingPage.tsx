import { HeroSection } from "./HeroSection";
import { SocialProofSection } from "./SocialProofSection";
import { ProductShowcase } from "./ProductShowcase";
import { FeatureGrid } from "./FeatureGrid";
import { ContentSection } from "./ContentSection";
import { OSShowcase } from "./OSShowcase";

export function LandingPage() {
  return (
    <>
      <HeroSection />
      <ContentSection />
      <ProductShowcase />
      <OSShowcase />
      <SocialProofSection />
      <FeatureGrid />
    </>
  );
}
