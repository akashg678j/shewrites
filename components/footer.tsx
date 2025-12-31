import { Heart } from "lucide-react";

const InstagramIcon = () => (
  <svg 
    viewBox="0 0 24 24" 
    className="w-5 h-5" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const MediumIcon = () => (
  <svg 
    viewBox="0 0 24 24" 
    className="w-5 h-5" 
    fill="currentColor"
  >
    <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z"/>
  </svg>
);

const Footer = () => {
  return (
    <footer className="relative px-6 py-12 mt-8">
      <div className="max-w-4xl mx-auto text-center">
        {/* Decorative line */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="h-px w-20 bg-gradient-to-r from-transparent to-border" />
          <Heart className="w-4 h-4 text-love/50" fill="currentColor" />
          <div className="h-px w-20 bg-gradient-to-l from-transparent to-border" />
        </div>
        
        {/* Quote */}
        <p className="font-playfair text-lg md:text-xl text-muted-foreground italic mb-8">
          "Little fragments of her heart..."
        </p>
        
        {/* Social links */}
        <div className="flex items-center justify-center gap-6 mb-8">
          <a
            href="https://www.instagram.com/aarshi.mehta_?igsh=MW51M2Rubmpwdnc5Yw=="
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border/50 text-foreground/80 hover:text-primary hover:border-primary/30 transition-all hover:scale-105"
          >
            <InstagramIcon />
            <span className="text-sm">Instagram</span>
          </a>
          
          <a
            href="https://medium.com/@aarshimehtaa2244"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border/50 text-foreground/80 hover:text-primary hover:border-primary/30 transition-all hover:scale-105"
          >
            <MediumIcon />
            <span className="text-sm">Medium</span>
          </a>
        </div>
        
        {/* Made with love */}
        <p className="text-sm text-muted-foreground/60 flex items-center justify-center gap-1">
          Made with{" "}
          <Heart className="w-3 h-3 text-love animate-heart" fill="currentColor" />{" "}
          for Aarshi
        </p>
      </div>
    </footer>
  );
};

export default Footer;
