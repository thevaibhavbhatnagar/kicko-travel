import { ArrowRight } from "lucide-react";
import { DestinationCard } from "./DestinationCard";
import { Button } from "@/components/ui/button";

import thailandImg from "@/assets/destinations/thailand.jpg";
import baliImg from "@/assets/destinations/bali.jpg";
import dubaiImg from "@/assets/destinations/dubai.jpg";
import maldivesImg from "@/assets/destinations/maldives.jpg";
import switzerlandImg from "@/assets/destinations/switzerland.jpg";
import vietnamImg from "@/assets/destinations/vietnam.jpg";

const destinations = [
  {
    name: "Thailand",
    image: thailandImg,
    price: "₹18,319",
    rating: 5,
    reviews: 92,
    badge: "recommended" as const,
  },
  {
    name: "Bali",
    image: baliImg,
    price: "₹24,999",
    rating: 5,
    reviews: 128,
    badge: "trending" as const,
  },
  {
    name: "Dubai",
    image: dubaiImg,
    price: "₹35,000",
    rating: 5,
    reviews: 156,
    badge: "trending" as const,
  },
  {
    name: "Maldives",
    image: maldivesImg,
    price: "₹45,000",
    rating: 5,
    reviews: 89,
    badge: "recommended" as const,
  },
  {
    name: "Switzerland",
    image: switzerlandImg,
    price: "₹85,000",
    rating: 5,
    reviews: 64,
    badge: "trending" as const,
  },
  {
    name: "Vietnam",
    image: vietnamImg,
    price: "₹26,000",
    rating: 5,
    reviews: 112,
    badge: "trending" as const,
  },
];

export const FeaturedDestinations = () => {
  return (
    <section id="destinations" className="py-16 md:py-24 bg-secondary/50">
      <div className="section-container">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
              Featured Destinations
            </h2>
            <p className="text-muted-foreground">
              Explore the hottest trending destinations worldwide
            </p>
          </div>
          <Button variant="ghost" className="text-primary hover:text-primary gap-2 self-start sm:self-auto">
            Explore All
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations.map((destination, index) => (
            <div
              key={destination.name}
              className="animate-fade-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <DestinationCard {...destination} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
