import { Check } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const pricingOptions = [
  {
    name: "Masaż klasyczny 60 min",
    price: "180",
    description: "Relaksacyjny masaż całego ciała",
    features: [
      "Czas trwania: 60 minut",
      "Masaż całego ciała",
      "Techniki relaksacyjne",
      "Aromaterapia",
    ],
  },
  {
    name: "Masaż leczniczy 60 min",
    price: "200",
    description: "Terapia ukierunkowana na konkretne dolegliwości",
    features: [
      "Czas trwania: 60 minut",
      "Konsultacja fizjoterapeutyczna",
      "Techniki terapeutyczne",
      "Zalecenia do samodzielnej pracy",
    ],
    popular: true,
  },
  {
    name: "Terapia manualna 45 min",
    price: "160",
    description: "Precyzyjna praca z układem ruchu",
    features: [
      "Czas trwania: 45 minut",
      "Mobilizacja stawów",
      "Techniki fascjalne",
      "Kinesiotaping (opcjonalnie)",
    ],
  },
  {
    name: "Masaż sportowy 90 min",
    price: "250",
    description: "Kompleksowa terapia dla sportowców",
    features: [
      "Czas trwania: 90 minut",
      "Ocena funkcjonalna",
      "Techniki regeneracyjne",
      "Plan treningowy",
    ],
  },
];

const Pricing = () => {
  return (
    <section id="pricing" className="py-24 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
            Cennik
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Transparentny cennik bez ukrytych kosztów
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {pricingOptions.map((option, index) => (
            <Card 
              key={index}
              className={`relative border-border hover:shadow-hover transition-all duration-300 hover:-translate-y-1 bg-gradient-card ${
                option.popular ? 'border-primary border-2' : ''
              }`}
            >
              {option.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold">
                    Najpopularniejsze
                  </span>
                </div>
              )}
              <CardHeader className="text-center pb-4">
                <CardTitle className="text-xl font-serif mb-2">{option.name}</CardTitle>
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
            Pakiety zabiegów i karty MultiSport dostępne - zapytaj o szczegóły
          </p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
