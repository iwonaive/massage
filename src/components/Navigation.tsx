import { Button } from "@/components/ui/button";
import { Calendar, Menu, X } from "lucide-react";
import logo from "@/assets/logo-new.png";
import { useState, useEffect, useRef } from "react";

const Navigation = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (mobileMenuOpen && navRef.current && !navRef.current.contains(event.target as Node)) {
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handleScroll = () => {
      if (mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };

    if (mobileMenuOpen) {
      window.addEventListener('scroll', handleScroll);
    }

    return () => window.removeEventListener('scroll', handleScroll);
  }, [mobileMenuOpen]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Backdrop blur overlay for mobile menu */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-background/40 backdrop-blur-[1px] z-40 md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
      
      <nav ref={navRef} className="fixed top-0 left-0 right-0 z-50 bg-accent backdrop-blur-md border-b border-accent/80 shadow-soft">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <button onClick={scrollToTop} className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity">
            <div className="bg-accent/50 backdrop-blur-sm p-3 rounded-full shadow-md border-2 border-accent-foreground/20 flex items-center justify-center w-[122px] h-[122px]">
              <img src={logo} alt="Massage & Therapy Logo" className="h-[105px] w-[105px]" width={105} height={105} loading="eager" decoding="async" />
            </div>
            <div className="text-lg font-medium text-accent-foreground text-center">
              Massage & Therapy
              <div className="text-sm font-light text-accent-foreground/90 -mt-0.5">Michał Papis</div>
            </div>
          </button>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-[15px]">
            <button 
              onClick={() => scrollToSection('about')}
              className="text-base font-medium text-accent-foreground/90 hover:text-accent-foreground transition-all px-3 py-1.5 rounded hover:[text-shadow:_0_0_0.5px_currentColor,_0_0_0.5px_currentColor]"
            >
              O mnie
            </button>
            <button 
              onClick={() => scrollToSection('services')}
              className="text-base font-medium text-accent-foreground/90 hover:text-accent-foreground transition-all px-3 py-1.5 rounded hover:[text-shadow:_0_0_0.5px_currentColor,_0_0_0.5px_currentColor]"
            >
              Usługi
            </button>
            <button 
              onClick={() => scrollToSection('pricing')}
              className="text-base font-medium text-accent-foreground/90 hover:text-accent-foreground transition-all px-3 py-1.5 rounded hover:[text-shadow:_0_0_0.5px_currentColor,_0_0_0.5px_currentColor]"
            >
              Cennik
            </button>
            <button 
              onClick={() => scrollToSection('dodatkowe')}
              className="text-base font-medium text-accent-foreground/90 hover:text-accent-foreground transition-all px-3 py-1.5 rounded hover:[text-shadow:_0_0_0.5px_currentColor,_0_0_0.5px_currentColor]"
            >
              Masaże
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="text-base font-medium text-accent-foreground/90 hover:text-accent-foreground transition-all px-3 py-1.5 rounded hover:[text-shadow:_0_0_0.5px_currentColor,_0_0_0.5px_currentColor] mr-[10px]"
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

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-accent-foreground p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <button 
              onClick={() => scrollToSection('about')}
              className="block w-full text-center px-4 py-2 text-base font-medium text-accent-foreground/90 hover:text-accent-foreground hover:bg-accent/50 rounded transition-all hover:[text-shadow:_0_0_0.5px_currentColor,_0_0_0.5px_currentColor]"
            >
              O mnie
            </button>
            <button 
              onClick={() => scrollToSection('services')}
              className="block w-full text-center px-4 py-2 text-base font-medium text-accent-foreground/90 hover:text-accent-foreground hover:bg-accent/50 rounded transition-all hover:[text-shadow:_0_0_0.5px_currentColor,_0_0_0.5px_currentColor]"
            >
              Usługi
            </button>
            <button 
              onClick={() => scrollToSection('pricing')}
              className="block w-full text-center px-4 py-2 text-base font-medium text-accent-foreground/90 hover:text-accent-foreground hover:bg-accent/50 rounded transition-all hover:[text-shadow:_0_0_0.5px_currentColor,_0_0_0.5px_currentColor]"
            >
              Cennik
            </button>
            <button 
              onClick={() => scrollToSection('dodatkowe')}
              className="block w-full text-center px-4 py-2 text-base font-medium text-accent-foreground/90 hover:text-accent-foreground hover:bg-accent/50 rounded transition-all hover:[text-shadow:_0_0_0.5px_currentColor,_0_0_0.5px_currentColor]"
            >
              Masaże
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="block w-full text-center px-4 py-2 text-base font-medium text-accent-foreground/90 hover:text-accent-foreground hover:bg-accent/50 rounded transition-all hover:[text-shadow:_0_0_0.5px_currentColor,_0_0_0.5px_currentColor]"
            >
              Kontakt
            </button>
            <Button size="sm" variant="secondary" className="font-bold w-full" asChild>
              <a href="https://booksy.com/pl-pl/228800_massage-therapy-michal-papis_masaz_3_warszawa#ba_s=seo" target="_blank" rel="noopener noreferrer">
                <Calendar className="mr-2 h-4 w-4" />
                Zarezerwuj wizytę
              </a>
            </Button>
          </div>
        )}
      </div>
    </nav>
    </>
  );
};

export default Navigation;
