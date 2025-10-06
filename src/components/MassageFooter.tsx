import { Button } from "@/components/ui/button";
import { Facebook, Instagram, Calendar } from "lucide-react";

const MassageFooter = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-muted border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-semibold mb-4">
              Massage & Therapy<br />Michał Papis
            </h3>
            <p className="text-muted-foreground mb-4">
              Profesjonalna fizjoterapia i masaż leczniczy w sercu Warszawy.
              Indywidualne podejście do każdego pacjenta.
            </p>
            <div className="flex gap-3">
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5 text-primary" />
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5 text-primary" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Szybkie linki</h4>
            <nav className="flex flex-col gap-2">
              <button 
                onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                className="text-muted-foreground hover:text-foreground transition-colors text-left"
              >
                O mnie
              </button>
              <button 
                onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                className="text-muted-foreground hover:text-foreground transition-colors text-left"
              >
                Usługi
              </button>
              <button 
                onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
                className="text-muted-foreground hover:text-foreground transition-colors text-left"
              >
                Cennik
              </button>
              <button 
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="text-muted-foreground hover:text-foreground transition-colors text-left"
              >
                Kontakt
              </button>
            </nav>
          </div>

          {/* Contact & Booking */}
          <div>
            <h4 className="font-semibold mb-4">Kontakt</h4>
            <div className="space-y-2 text-muted-foreground mb-6">
              <p>+48 123 456 789</p>
              <p>kontakt@massagepapis.pl</p>
              <p>ul. Przykładowa 123</p>
              <p>00-000 Warszawa</p>
            </div>
            <Button asChild size="sm">
              <a href="https://booksy.com/pl-pl/228800_massage-therapy-michal-papis_masaz_3_warszawa#ba_s=seo" target="_blank" rel="noopener noreferrer">
                <Calendar className="mr-2 h-4 w-4" />
                Umów wizytę w Booksy
              </a>
            </Button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © {currentYear} Massage & Therapy Michał Papis. Wszelkie prawa zastrzeżone.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Polityka prywatności
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Regulamin
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default MassageFooter;
