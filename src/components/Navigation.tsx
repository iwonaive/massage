import { Button } from "@/components/ui/button";
import { Calendar } from "lucide-react";
import logo from "@/assets/logo-new.png";

const Navigation = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-accent backdrop-blur-md border-b border-accent/80 shadow-soft">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-3">
            <div className="bg-accent/50 backdrop-blur-sm p-3 rounded-full shadow-md border-2 border-accent-foreground/20 flex items-center justify-center w-[122px] h-[122px]">
              <img src={logo} alt="Massage & Therapy Logo" className="h-[105px] w-[105px]" />
            </div>
            <div className="text-lg font-medium text-accent-foreground text-center">
              Massage & Therapy
              <div className="text-sm font-light text-accent-foreground/90 -mt-0.5">Michał Papis</div>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <button 
              onClick={() => scrollToSection('about')}
              className="text-base font-medium text-accent-foreground/90 hover:text-accent-foreground transition-colors"
            >
              O mnie
            </button>
            <button 
              onClick={() => scrollToSection('services')}
              className="text-base font-medium text-accent-foreground/90 hover:text-accent-foreground transition-colors"
            >
              Usługi
            </button>
            <button 
              onClick={() => scrollToSection('pricing')}
              className="text-base font-medium text-accent-foreground/90 hover:text-accent-foreground transition-colors"
            >
              Cennik
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="text-base font-medium text-accent-foreground/90 hover:text-accent-foreground transition-colors"
            >
              Kontakt
            </button>
            <Button size="sm" variant="secondary" className="font-bold" asChild>
              <a href="https://booksy.com/pl-pl/228800_massage-therapy-michal-papis_masaz_3_warszawa#ba_s=seo" target="_blank" rel="noopener noreferrer">
                <Calendar className="mr-2 h-4 w-4" />
                Zarezerwuj wizytę
              </a>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
