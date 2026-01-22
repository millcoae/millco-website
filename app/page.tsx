import Hero from "@/components/Hero";
import WhyMillco from "@/components/WhyMillco";
import ProductCategories from "@/components/ProductCategories";
import SubscriptionPreview from "@/components/SubscriptionPreview";
import QualityPromise from "@/components/QualityPromise";
import StoreExperience from "@/components/StoreExperience";
import CTA from "@/components/CTA";

export default function Home() {
  return (
    <main className="flex flex-col gap-24">
      <Hero />
      <WhyMillco />
      <ProductCategories />
      <SubscriptionPreview />
      <QualityPromise />
      <StoreExperience />
      <CTA />
    </main>
  );
}
