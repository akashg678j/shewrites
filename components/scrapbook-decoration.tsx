import { Heart, Stars, Cloud, Mountain } from "lucide-react";

export function ScrapbookDecoration() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-40">
      {/* Clouds */}
      <Cloud className="absolute top-10 left-[10%] w-16 h-16 text-stone-300 animate-float" />
      <Cloud
        className="absolute top-40 right-[15%] w-24 h-24 text-stone-300 animate-float"
        style={{ animationDelay: "1s" }}
      />

      {/* Stars/Sparkles */}
      <Stars className="absolute top-[25%] left-[5%] w-6 h-6 text-accent animate-pulse" />
      <Stars
        className="absolute bottom-[20%] right-[10%] w-8 h-8 text-accent animate-pulse"
        style={{ animationDelay: "2s" }}
      />

      {/* Hearts */}
      <Heart className="absolute top-[60%] left-[8%] w-4 h-4 text-primary/40 -rotate-12" />
      <Heart className="absolute top-[15%] right-[5%] w-5 h-5 text-primary/40 rotate-12" />

      {/* Mountain Silhouettes at bottom */}
      <div className="absolute bottom-0 left-0 right-0 flex justify-center items-end gap-0 opacity-10">
        <Mountain className="w-[400px] h-[300px] -mb-10 text-stone-900" />
        <Mountain className="w-[600px] h-[450px] -mb-20 -mx-32 text-stone-900" />
        <Mountain className="w-[400px] h-[350px] -mb-10 text-stone-900" />
      </div>

      {/* Hanging Lights string (top) */}
      <div className="absolute top-0 left-0 right-0 h-4 border-b-2 border-dashed border-stone-300/50 flex justify-around px-20">
        {[...Array(10)].map((_, i) => (
          <div
            key={i}
            className="w-2 h-4 bg-accent/40 rounded-full blur-[1px] animate-pulse"
            style={{ animationDelay: `${i * 0.5}s` }}
          />
        ))}
      </div>
    </div>
  );
}
