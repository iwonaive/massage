import { Button } from "@/components/ui/button";
import { Calendar, ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-massage.jpg";

const MassageHero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Massage therapy background with bamboo and stones" 
          className="w-full h-full object-cover brightness-110 scale-110"
          width={1920}
          height={1080}
          fetchPriority="high"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-accent/40 via-accent/50 to-accent/60" />
      </div>

      {/* Content */}
      <div className="container relative z-10 mx-auto px-4 py-32 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="mb-[14px] md:mb-6 text-[45px] md:text-7xl font-bold text-primary-foreground animate-fade-in whitespace-nowrap">
            Massage & Therapy
          </h1>
          <p className="text-3xl md:text-4xl text-primary-foreground/90 mb-4 animate-fade-in [animation-delay:200ms]">
            Michał Papis
          </p>
          <p className="mx-auto mb-12 max-w-2xl text-lg md:text-xl text-primary-foreground/85 animate-fade-in [animation-delay:400ms]">
            Profesjonalna fizjoterapia i masaż leczniczy.
            Indywidualne podejście do każdego pacjenta.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in [animation-delay:600ms]">
            <Button size="lg" className="font-bold border-accent hover:bg-accent hover:text-accent-foreground" asChild>
              <a href="https://booksy.com/pl-pl/228800_massage-therapy-michal-papis_masaz_3_warszawa#ba_s=seo" target="_blank" rel="noopener noreferrer">
                <Calendar className="mr-2 h-5 w-5" />
                Umów wizytę online
              </a>
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="font-bold text-primary-foreground border-primary-foreground/50 hover:bg-primary-foreground hover:text-accent transition-colors"
              onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Sprawdź usługi
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Gradient fade to content */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10" />
    </section>
  );
};

export default MassageHero;
