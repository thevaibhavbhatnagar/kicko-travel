import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { FeaturedDestinations } from "@/components/FeaturedDestinations";
import { TravelThemes } from "@/components/TravelThemes";
import { DestinationGuides } from "@/components/DestinationGuides";
import { InquiryForm } from "@/components/InquiryForm";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <FeaturedDestinations />
        <TravelThemes />
        <DestinationGuides />
        <InquiryForm />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
