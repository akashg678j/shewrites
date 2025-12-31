import FloatingElements from "@/components/FloatingElement";
import HeroSection from "@/components/HeroSection";
import BlogsSection from "@/components/BlogSection";
import Footer from "@/components/footer";

const Index = () => {
  return (
    <div className="bg-gradient-dreamy relative overflow-x-hidden">
      {/* Floating decorative elements */}
      <FloatingElements />
      
      {/* Main content */}
      <main className="relative z-10">
        <HeroSection />
        <BlogsSection />
        <Footer />
      </main>
      
      {/* Paper texture overlay */}
      <div className="fixed inset-0 pointer-events-none paper-texture" />
    </div>
  );
};

export default Index;
