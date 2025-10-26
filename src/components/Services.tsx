import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Waves, Zap, Activity, Heart, HandMetal, Sparkles } from "lucide-react";

const services = [
  {
    icon: Zap,
    title: "Masaż leczniczy",
    description: "Terapia ukierunkowana na konkretne dolegliwości - bóle kręgosłupa, kontraktury mięśni, urazy sportowe. Sesje 45min, 60min lub 90min.",
  },
  {
    icon: Waves,
    title: "Masaż klasyczny i relaksacyjny",
    description: "Profesjonalny masaż całego ciała, który łagodzi napięcie mięśniowe, poprawia krążenie i wspomaga regenerację organizmu.",
  },
  {
    icon: Activity,
    title: "Masaż mięśniowo-powięziowy",
    description: "Praca z głębokimi warstwami mięśni i powięzi, skuteczna przy przewlekłych napięciach i bólach.",
  },
  {
    icon: Heart,
    title: "Masaż sportowy",
    description: "Dedykowany sportowcom - przygotowanie do wysiłku, regeneracja po treningu, profilaktyka kontuzji. Profesjonalny masaż wraz z bańkami.",
  },
  {
    icon: HandMetal,
    title: "Drenaż limfatyczny",
    description: "Delikatna technika wspierająca naturalny system limfatyczny, redukująca obrzęki i wspierająca detoksykację organizmu.",
  },
  {
    icon: Sparkles,
    title: "Kobido i masaż twarzy",
    description: "Japoński masaż twarzy Kobido oraz klasyczny masaż twarzy - odprężenie, poprawa kondycji skóry i naturalny lifting.",
  },
];

const Services = () => {
  return (
    <section id="services" className="pt-[71px] pb-[86px] md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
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
                <CardTitle className="text-xl">{service.title}</CardTitle>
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
