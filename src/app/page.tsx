import { HeroBanner } from "@/components/home/HeroBanner";
import { FeaturedCollections } from "@/components/home/FeaturedCollections";
import { ProductGrid } from "@/components/home/ProductGrid";
import { ProductSpotlight } from "@/components/home/ProductSpotlight";
import { AwardsSection } from "@/components/home/AwardsSection";
import { StatsSection } from "@/components/home/StatsSection";
import { NatureScienceSection } from "@/components/home/NatureScienceSection";
import { NewsSection } from "@/components/home/NewsSection";

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <FeaturedCollections />
      <ProductGrid />
      <ProductSpotlight />
      <AwardsSection />
      <StatsSection />
      <NatureScienceSection />
      <NewsSection />
    </>
  );
}
