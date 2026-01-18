import { ArrowRight } from "lucide-react";

interface ThemeCardProps {
  title: string;
  description: string;
  image: string;
  packages: number;
}

export const ThemeCard = ({ title, description, image, packages }: ThemeCardProps) => {
  return (
    <a
      href={`#${title.toLowerCase().replace(/\s+/g, '-')}`}
      className="group relative overflow-hidden rounded-2xl h-72 block"
    >
      <img
        src={image}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/40 to-transparent" />
      
      <div className="absolute inset-0 p-6 flex flex-col justify-end">
        <div className="transform transition-transform duration-300 group-hover:-translate-y-2">
          <h3 className="text-2xl font-bold text-primary-foreground mb-2">{title}</h3>
          <p className="text-primary-foreground/80 text-sm mb-3">{description}</p>
          <div className="flex items-center justify-between">
            <span className="text-xs text-primary-foreground/70">{packages} Packages</span>
            <div className="flex items-center gap-1 text-primary font-medium text-sm opacity-0 group-hover:opacity-100 transition-opacity">
              Explore
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>
    </a>
  );
};
