import { Check } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const pricingOptions = [
  {
    name: "Masaże terapeutyczne",
    price: "180-290",
    description: "Masaż leczniczy, klasyczny, mięśniowo-powięziowy",
    features: [
      "45 minut - 180 zł",
      "60 minut - 230 zł",
      "90 minut - 290 zł",
      "Indywidualne podejście",
    ],
    popular: true,
  },
  {
    name: "Masaż pleców",
    price: "160-180",
    description: "Terapia obszaru pleców i karku",
    features: [
      "30 minut - 160 zł",
      "45 minut - 180 zł",
      "Ukierunkowana praca z napięciami",
      "Techniki relaksacyjne",
    ],
  },
  {
    name: "Masaże specjalistyczne",
    price: "200-290",
    description: "Drenaż limfatyczny, antycellulitowy, prenatalny",
    features: [
      "45 minut - 200 zł",
      "60 minut - 230 zł",
      "90 minut - 290 zł",
      "Techniki dedykowane",
    ],
  },
  {
    name: "Masaże twarzy",
    price: "230-270",
    description: "Kobido i japoński masaż twarzy",
    features: [
      "Japoński masaż - 230 zł",
      "Kobido - 270 zł",
      "60 minut relaksu",
      "Poprawa kondycji skóry",
    ],
  },
];

const Pricing = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();
  const { ref: gridRef, isVisible: gridVisible } = useScrollAnimation(0.05);

  return (
    <section id="pricing" className="pt-[61px] pb-[76px] md:py-24 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div
          ref={headerRef}
          className={`text-center mb-16 transition-all duration-700 ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Cennik
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Transparentny cennik bez ukrytych kosztów
          </p>
        </div>

        <div ref={gridRef} className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {pricingOptions.map((option, index) => (
            <Card
              key={index}
              className={`relative border-border hover:shadow-hover transition-all duration-700 hover:-translate-y-1 bg-gradient-card ${
                option.popular ? 'border-primary border-2' : ''
              } ${
                gridVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 120}ms` }}
            >
              {option.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold">
                    Najpopularniejsze
                  </span>
                </div>
              )}
              <CardHeader className="text-center pb-4">
                <CardTitle className="text-xl mb-2">{option.name}</CardTitle>
                <div className="mb-2">
                  <span className="text-4xl font-bold text-primary">{option.price}</span>
                  <span className="text-muted-foreground ml-2">PLN</span>
                </div>
                <CardDescription>{option.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {option.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground">
            * Ceny mogą się różnić w zależności od indywidualnych potrzeb pacjenta
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            Pakiety zabiegów dostępne - zapytaj o szczegóły
          </p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
