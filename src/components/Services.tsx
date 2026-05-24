import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Stethoscope, Feather, Layers, Dumbbell, Droplets, Sparkles } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const services = [
  {
    icon: Stethoscope,
    title: "Masaż leczniczy",
    description: "Terapia ukierunkowana na konkretne dolegliwości - bóle kręgosłupa, kontraktury mięśni, urazy sportowe. Sesje 45min, 60min lub 90min.",
  },
  {
    icon: Feather,
    title: "Masaż klasyczny i relaksacyjny",
    description: "Profesjonalny masaż całego ciała, który łagodzi napięcie mięśniowe, poprawia krążenie i wspomaga regenerację organizmu.",
  },
  {
    icon: Layers,
    title: "Masaż mięśniowo-powięziowy",
    description: "Praca z głębokimi warstwami mięśni i powięzi, skuteczna przy przewlekłych napięciach i bólach.",
  },
  {
    icon: Dumbbell,
    title: "Masaż sportowy",
    description: "Dedykowany sportowcom - przygotowanie do wysiłku, regeneracja po treningu, profilaktyka kontuzji. Profesjonalny masaż wraz z bańkami.",
  },
  {
    icon: Droplets,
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
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();
  const { ref: gridRef, isVisible: gridVisible } = useScrollAnimation(0.05);

  return (
    <section id="services" className="pt-[61px] pb-[76px] md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div
          ref={headerRef}
          className={`text-center mb-16 transition-all duration-700 ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Oferta usług
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Profesjonalne zabiegi dostosowane do Twoich indywidualnych potrzeb
          </p>
        </div>

        <div ref={gridRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <Card
              key={index}
              className={`border-border hover:border-primary/50 hover:shadow-hover transition-all duration-700 hover:-translate-y-1 bg-gradient-card ${
                gridVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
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
