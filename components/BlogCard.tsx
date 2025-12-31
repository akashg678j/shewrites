import { ExternalLink, BookOpen } from "lucide-react";
import Image from "next/image";

interface BlogCardProps {
  title: string;
  excerpt: string;
  url: string;
  index: number;
  image?: string;
}

const BlogCard = ({ title, excerpt, url, index, image }: BlogCardProps) => {
  // Different rotation angles for each card
  const rotations = ["-rotate-1", "rotate-1", "-rotate-2", "rotate-2"];
  const delays = ["0s", "0.5s", "1s", "1.5s"];

  return (
    <div
      className={`blog-card bg-card rounded-xl p-6 shadow-md border border-border/30 relative group ${
        rotations[index % 4]
      } hover:rotate-0`}
      style={{
        animationDelay: delays[index],
        opacity: 0,
        animation: `fade-in 0.6s ease-out ${delays[index]} forwards`,
      }}
    >
      {/* Tape effect */}
      <div
        className="absolute -top-3 left-1/2 -translate-x-1/2 w-14 h-5 rounded-sm opacity-70"
        style={{
          background: `linear-gradient(90deg, hsl(var(--sunset) / 0.7), hsl(var(--sunset) / 0.5))`,
          transform: `translateX(-50%) rotate(${
            index % 2 === 0 ? "-3deg" : "3deg"
          })`,
        }}
      />

      {/* Card number */}
      <span className="absolute top-4 right-4 text-xs text-muted-foreground/50 font-light">
        #{index + 1}
      </span>

      {/* Image */}
      {image && (
        <div className="relative mb-4 overflow-hidden rounded-lg border-2 border-white shadow-inner">
          <Image
            src={`/${image}`}
            alt={title}
            width={400}
            height={128}
            className="w-full h-32 object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-primary/5 mix-blend-multiply" />
        </div>
      )}

      {/* Content */}
      <div className={image ? "" : "pt-2"}>
        <div className="flex items-start gap-2 mb-3">
          <BookOpen className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
          <h3 className="font-playfair text-lg md:text-xl text-foreground leading-snug group-hover:text-primary transition-colors">
            {title}
          </h3>
        </div>

        <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3 mb-4">
          {excerpt}
        </p>

        {/* Read more button */}
        <a href={url} target="_blank" rel="noopener noreferrer">
          <button className="inline-flex items-center gap-2 px-4 py-2 bg-foreground text-background text-sm font-medium rounded-md hover:bg-foreground/90 transition-colors">
            <span>Read More</span>
            <ExternalLink className="w-3 h-3" />
          </button>
        </a>
      </div>

      {/* Hover glow effect */}
      <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
    </div>
  );
};

export default BlogCard;
