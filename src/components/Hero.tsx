import { Star, Clock, Shield, BadgeCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBanner from "@/assets/hero-banner.jpg";

const features = [
  { icon: Clock, text: "24*7 Support" },
  { icon: BadgeCheck, text: "100% Personalised Trips" },
  { icon: Shield, text: "Best Prices Guaranteed" },
];

export const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroBanner}
          alt="Beautiful tropical beach paradise"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/60 via-foreground/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/50 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 section-container text-center md:text-left">
        <div className="max-w-2xl animate-fade-up">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-primary-foreground leading-tight mb-6">
            Plan And Book Your{" "}
            <span className="text-primary">Next Holiday</span>
          </h1>
          
          <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 max-w-xl">
            Discover amazing destinations and create unforgettable memories with our expertly curated travel packages.
          </p>

          {/* Features */}
          <div className="flex flex-wrap justify-center md:justify-start gap-4 mb-10">
            {features.map((feature) => (
              <div
                key={feature.text}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20"
              >
                <feature.icon className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-primary-foreground">{feature.text}</span>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap justify-center md:justify-start gap-4">
            <Button size="lg" className="text-base px-8">
              Explore Packages
            </Button>
            <Button size="lg" variant="outline" className="text-base px-8 bg-primary-foreground/10 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/20">
              Plan Your Trip
            </Button>
          </div>

          {/* Social Proof */}
          <div className="mt-10 flex items-center justify-center md:justify-start gap-4">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary/60 border-2 border-primary-foreground flex items-center justify-center text-xs font-bold text-primary-foreground"
                >
                  {String.fromCharCode(64 + i)}
                </div>
              ))}
            </div>
            <div className="text-left">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-sm text-primary-foreground/80">1000+ Happy Travelers</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
