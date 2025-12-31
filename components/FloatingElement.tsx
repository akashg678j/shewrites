import { Heart, Cloud, Sparkles, Mountain } from "lucide-react";

const FloatingElements = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Clouds */}
      <Cloud 
        className="absolute top-20 left-[10%] text-cloud/40 animate-cloud" 
        size={60} 
        fill="currentColor"
      />
      <Cloud 
        className="absolute top-40 right-[15%] text-cloud/30 animate-cloud" 
        size={80} 
        style={{ animationDelay: '2s' }}
        fill="currentColor"
      />
      <Cloud 
        className="absolute top-[60%] left-[5%] text-cloud/25 animate-cloud" 
        size={50} 
        style={{ animationDelay: '4s' }}
        fill="currentColor"
      />
      
      {/* Hearts */}
      <Heart 
        className="absolute top-32 right-[25%] text-love/40 animate-float" 
        size={24} 
        fill="currentColor"
      />
      <Heart 
        className="absolute top-[45%] left-[8%] text-love/30 animate-float-delayed" 
        size={18} 
        fill="currentColor"
      />
      <Heart 
        className="absolute bottom-40 right-[10%] text-love/35 animate-float" 
        size={20} 
        fill="currentColor"
        style={{ animationDelay: '3s' }}
      />
      
      {/* Sparkles */}
      <Sparkles 
        className="absolute top-[30%] right-[8%] text-sunset/50 animate-sparkle" 
        size={16} 
      />
      <Sparkles 
        className="absolute top-[70%] left-[12%] text-primary/40 animate-sparkle" 
        size={14} 
        style={{ animationDelay: '1s' }}
      />
      <Sparkles 
        className="absolute bottom-[30%] right-[20%] text-accent/50 animate-sparkle" 
        size={18} 
        style={{ animationDelay: '2s' }}
      />
      
      {/* Mountains silhouette at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-32 opacity-10">
        <svg viewBox="0 0 1440 200" className="w-full h-full" preserveAspectRatio="none">
          <path 
            fill="hsl(var(--mountain))" 
            d="M0,200 L0,120 L200,60 L350,100 L500,40 L650,90 L800,30 L950,80 L1100,20 L1250,70 L1440,50 L1440,200 Z"
          />
        </svg>
      </div>
    </div>
  );
};

export default FloatingElements;
