import { Star } from "lucide-react";

interface DestinationCardProps {
  name: string;
  image: string;
  price: string;
  rating: number;
  reviews: number;
  badge?: "trending" | "recommended";
}

export const DestinationCard = ({
  name,
  image,
  price,
  rating,
  reviews,
  badge,
}: DestinationCardProps) => {
  return (
    <a
      href={`#${name.toLowerCase()}`}
      className="destination-card group block"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <img
          src={image}
          alt={name}
          className="destination-card-image"
        />
        <div className="absolute inset-0 image-overlay" />
        
        {/* Badge */}
        {badge && (
          <div className="absolute top-4 left-4">
            <span className={badge === "trending" ? "badge-trending" : "badge-recommended"}>
              {badge === "trending" ? "Trending" : "Recommended"}
            </span>
          </div>
        )}

        {/* Rating */}
        <div className="absolute top-4 right-4 flex items-center gap-1 px-2 py-1 rounded-full bg-background/90 backdrop-blur-sm">
          <Star className="w-3.5 h-3.5 fill-primary text-primary" />
          <span className="text-xs font-semibold">{rating}</span>
          <span className="text-xs text-muted-foreground">({reviews})</span>
        </div>

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <h3 className="text-xl font-bold text-primary-foreground mb-1">{name}</h3>
          <p className="text-sm text-primary-foreground/80">
            Starting from{" "}
            <span className="text-lg font-bold text-primary-foreground">{price}</span>
          </p>
        </div>
      </div>
    </a>
  );
};
