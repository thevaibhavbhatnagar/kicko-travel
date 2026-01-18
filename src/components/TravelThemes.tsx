import { ThemeCard } from "./ThemeCard";

import honeymoonImg from "@/assets/themes/honeymoon.jpg";
import adventureImg from "@/assets/themes/adventure.jpg";
import familyImg from "@/assets/themes/family.jpg";
import beachImg from "@/assets/themes/beach.jpg";

const themes = [
  {
    title: "Honeymoon Escapades",
    description: "Romantic getaways for newlyweds and couples",
    image: honeymoonImg,
    packages: 45,
  },
  {
    title: "Adventure Tours",
    description: "Thrilling experiences for the bold explorers",
    image: adventureImg,
    packages: 38,
  },
  {
    title: "Family Vacations",
    description: "Fun-filled trips for the whole family",
    image: familyImg,
    packages: 52,
  },
  {
    title: "Beach & Island Retreats",
    description: "Relax and unwind at stunning beaches",
    image: beachImg,
    packages: 67,
  },
];

export const TravelThemes = () => {
  return (
    <section id="packages" className="py-16 md:py-24">
      <div className="section-container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
            Travel by Theme
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Find your perfect trip based on your travel style and preferences
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {themes.map((theme, index) => (
            <div
              key={theme.title}
              className="animate-fade-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <ThemeCard {...theme} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
