import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Waves, Zap, Activity, Heart, HandMetal, Sparkles } from "lucide-react";

const services = [
  {
    icon: Waves,
    title: "Masaż klasyczny",
    description: "Masaż relaksacyjny całego ciała, który łagodzi napięcie mięśniowe, poprawia krążenie i wspomaga regenerację organizmu.",
  },
  {
    icon: Zap,
    title: "Masaż leczniczy",
    description: "Terapia ukierunkowana na konkretne dolegliwości - bóle kręgosłupa, kontraktury mięśni, urazy sportowe.",
  },
  {
    icon: Activity,
    title: "Terapia manualna",
    description: "Precyzyjne techniki pracy z układem mięśniowo-szkieletowym, mobilizacja stawów, techniki fascjalne.",
  },
  {
    icon: Heart,
    title: "Masaż sportowy",
    description: "Dedykowany sportowcom - przygotowanie do wysiłku, regeneracja po treningu, profilaktyka kontuzji.",
  },
  {
    icon: HandMetal,
    title: "Masaż głęboki tkanek",
    description: "Intensywna praca z głębokimi warstwami mięśni, skuteczny przy przewlekłych napięciach i bólach.",
  },
  {
    icon: Sparkles,
    title: "Kinesiotaping",
    description: "Aplikacja specjalistycznych plastrów wspierających leczenie, łagodzących ból i poprawiających funkcjonowanie mięśni.",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
            Oferta usług
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Profesjonalne zabiegi dostosowane do Twoich indywidualnych potrzeb
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className="border-border hover:border-primary/50 hover:shadow-hover transition-all duration-300 hover:-translate-y-1 bg-gradient-card"
            >
              <CardHeader>
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <service.icon className="h-7 w-7 text-primary" />
                </div>
                <CardTitle className="text-xl font-serif">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
