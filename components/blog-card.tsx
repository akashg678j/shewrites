import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface BlogCardProps {
  title: string;
  description: string;
  date: string;
  tag: string;
  rotation: number;
  link: string;
}

export function BlogCard({
  title,
  description,
  date,
  tag,
  rotation,
  link,
}: BlogCardProps) {
  return (
    <div
      className="scrapbook-card group relative bg-white p-6 shadow-xl border border-stone-200 w-full max-w-[340px]"
      style={{ transform: `rotate(${rotation}deg)` }}
    >
      {/* Tape Effect */}
      <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-20 h-8 bg-stone-400/20 backdrop-blur-[1px] -rotate-2 z-20 pointer-events-none border-x border-stone-300/30" />

      {/* "Photo" Area */}
      <div className="aspect-[4/3] bg-stone-100 mb-6 relative overflow-hidden border-4 border-white shadow-inner">
        <img
          src={`/.jpg?height=400&width=600&query=${encodeURIComponent(
            title
          )} mountain sunset aesthetic`}
          alt={title}
          className="w-full h-full object-cover grayscale-[0.2] sepia-[0.1] group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-primary/5 mix-blend-multiply" />
      </div>

      {/* Content */}
      <div className="space-y-4">
        <div>
          <span className="text-[10px] uppercase tracking-widest text-primary font-bold">
            {tag}
          </span>
          <h2 className="font-serif text-xl md:text-2xl mt-1 leading-tight group-hover:text-primary transition-colors">
            {title}
          </h2>
          <p className="text-xs text-muted-foreground mt-1">{date}</p>
        </div>

        <p className="text-sm text-muted-foreground/80 leading-relaxed font-medium italic">
          {description}
        </p>

        <Link
          href={link}
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest bg-primary text-white px-4 py-2 mt-2 hover:bg-primary/90 transition-all"
        >
          Read More <ArrowUpRight className="w-3 h-3" />
        </Link>
      </div>

      {/* Decorative Stamp */}
      <div className="absolute -bottom-2 -right-2 w-12 h-12 rounded-full border-2 border-primary/20 flex items-center justify-center -rotate-12 pointer-events-none opacity-50">
        <span className="text-[8px] font-bold text-primary/40 text-center uppercase leading-[0.8]">
          Archived
          <br />
          2025
        </span>
      </div>
    </div>
  );
}
