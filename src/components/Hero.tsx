import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Hero background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-accent/80 to-primary/90" />
      </div>

      {/* Content */}
      <div className="container relative z-10 mx-auto px-4 py-20 text-center">
        <h1 className="mb-6 text-5xl font-bold tracking-tight text-primary-foreground sm:text-6xl md:text-7xl animate-fade-in">
          Build Something
          <span className="block mt-2 bg-gradient-to-r from-white to-primary-foreground bg-clip-text text-transparent">
            Amazing Today
          </span>
        </h1>
        
        <p className="mx-auto mb-8 max-w-2xl text-lg text-primary-foreground/90 sm:text-xl animate-fade-in [animation-delay:200ms]">
          Transform your ideas into reality with our powerful platform. 
          Start building beautiful, modern applications in minutes.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in [animation-delay:400ms]">
          <Button variant="hero" size="lg" className="group">
            Get Started
            <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Button>
          <Button 
            variant="outline" 
            size="lg"
            className="bg-white/10 text-primary-foreground border-white/20 hover:bg-white/20 backdrop-blur-sm"
          >
            Learn More
          </Button>
        </div>
      </div>

      {/* Animated Accent */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10" />
    </section>
  );
};

export default Hero;
