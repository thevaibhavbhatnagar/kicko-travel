import { ArrowUpRight } from "lucide-react";

import thailandImg from "@/assets/destinations/thailand.jpg";
import baliImg from "@/assets/destinations/bali.jpg";
import dubaiImg from "@/assets/destinations/dubai.jpg";
import maldivesImg from "@/assets/destinations/maldives.jpg";
import switzerlandImg from "@/assets/destinations/switzerland.jpg";
import vietnamImg from "@/assets/destinations/vietnam.jpg";

const guides = [
  { name: "Thailand", image: thailandImg },
  { name: "Bali", image: baliImg },
  { name: "Dubai", image: dubaiImg },
  { name: "Maldives", image: maldivesImg },
  { name: "Switzerland", image: switzerlandImg },
  { name: "Vietnam", image: vietnamImg },
];

export const DestinationGuides = () => {
  return (
    <section className="py-16 md:py-24 bg-secondary/30">
      <div className="section-container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
            Discover Your Next Adventure
          </h2>
          <p className="text-muted-foreground">
            Destination guides to help you plan the perfect trip
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {guides.map((guide, index) => (
            <a
              key={guide.name}
              href={`#guide-${guide.name.toLowerCase()}`}
              className="group relative aspect-[3/4] overflow-hidden rounded-xl animate-fade-up"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <img
                src={guide.image}
                alt={`Visit ${guide.name}`}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 to-transparent" />
              
              <div className="absolute inset-0 p-4 flex flex-col justify-between">
                <span className="self-start px-2 py-1 text-xs font-medium bg-primary-foreground/20 backdrop-blur-sm rounded text-primary-foreground">
                  Travel Guide
                </span>
                
                <div>
                  <p className="text-xs text-primary-foreground/70 mb-1">A visit to</p>
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-primary-foreground">{guide.name}</h3>
                    <ArrowUpRight className="w-4 h-4 text-primary-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
