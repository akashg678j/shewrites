import { Feather, Mountain, Heart } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative flex items-center justify-center px-6 py-20">
      <div className="max-w-3xl mx-auto text-center relative z-10">
        {/* Decorative top element */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-primary/50" />
          <Mountain className="text-mountain w-6 h-6" />
          <Heart className="text-love w-5 h-5 animate-heart" fill="currentColor" />
          <Feather className="text-primary w-6 h-6" />
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-primary/50" />
        </div>
        
        {/* Title */}
        <h1 className="font-playfair text-4xl md:text-5xl lg:text-6xl text-foreground mb-6 leading-tight">
          <span className="italic text-primary">Her Mind,</span>{" "}
          <span className="text-foreground">Archived</span>
        </h1>
        
        <p className="text-muted-foreground text-lg mb-10 font-light">
          A collection of thoughts, captured in time ✨
        </p>
        
        {/* Intro Card */}
        <div className="bg-card/80 backdrop-blur-sm rounded-2xl p-8 md:p-10 shadow-lg border border-border/50 relative tape">
          <p className="font-playfair text-2xl md:text-3xl text-primary mb-6 italic">
            "Hey, I'm Aarshi"
          </p>
          <p className="text-foreground/90 leading-relaxed text-base md:text-lg">
            A 4th year MBBS student who's figuring out the chaos of adulthood. But in that chaos and journey, 
            I often find myself learning new lessons through{" "}
            <span className="text-primary font-medium">pain</span>,{" "}
            <span className="text-accent-foreground font-medium">success</span>,{" "}
            <span className="text-love font-medium">failures</span>, and moments that I treasure the most.
          </p>
          <p className="text-foreground/90 leading-relaxed text-base md:text-lg mt-4">
            So I just write them down — and nothing could compare to the happiness of people 
            relating their life to the words I've lived in.
          </p>
          
          {/* Decorative corner hearts */}
          <Heart 
            className="absolute -top-2 -right-2 text-love/30 w-8 h-8" 
            fill="currentColor" 
          />
        </div>
        
        {/* Scroll indicator */}
        <div className="mt-12 text-muted-foreground/60 text-sm flex flex-col items-center gap-2">
          <span className="font-light italic">Explore her memories...</span>
          <div className="w-px h-8 bg-gradient-to-b from-primary/50 to-transparent" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
