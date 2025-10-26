import { Award, Heart, Users } from "lucide-react";

const About = () => {
  const highlights = [
    {
      icon: Award,
      title: "Wykształcenie",
      description: "Dyplomowany fizjoterapeuta z wieloletnim doświadczeniem",
    },
    {
      icon: Heart,
      title: "Empatia",
      description: "Indywidualne podejście do potrzeb każdego pacjenta",
    },
    {
      icon: Users,
      title: "Doświadczenie",
      description: "Setki zadowolonych pacjentów i pozytywnych rekomendacji",
    },
  ];

  return (
    <section id="about" className="pt-[61px] pb-[76px] md:py-24 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-6">
            O mnie
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-12"></div>
          
          <div className="text-center mb-16">
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-6">
              Absolwent Warszawskiego Uniwersytetu Medycznego. Magister Fizjoterapii z 10 letnim doświadczeniem w masażu. Doświadczenie zdobywałem pracując w przychodni na Oddziale Rehabilitacji, Day SPA oraz w Ośrodku Przygotowań Olimpijskich w Spale.
            </p>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-6">
              Wiedzę zdobytą na uczelni ciagle poszerzam uczestnicząc w kursach i szkoleniach.
            </p>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-6">
              Masaże dostosowuje do Pacjenta, a nie do nazwy masażu, co oznacza mniej więcej tyle, że często łącze techniki różnych masaży podczas jednej sesji tak aby uzyskać jak najlepszy efekt terapeutyczny.
            </p>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Jeśli jest taka potrzeba chętnie informuje o ćwiczeniach, które wykonywane systematycznie mogą podtrzymać efekty terapii lub zadziałać profilaktycznie.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {highlights.map((item, index) => (
              <div 
                key={index}
                className="text-center p-6 rounded-lg bg-card shadow-soft hover:shadow-hover transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <item.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
