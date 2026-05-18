import { Award, Heart, Users } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useCountUp } from "@/hooks/useCountUp";

const stats = [
  { value: 10, suffix: "", label: "lat doświadczenia" },
  { value: 500, suffix: "+", label: "zadowolonych pacjentów" },
  { value: 11, suffix: "", label: "rodzajów masażu" },
];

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

const StatCounter = ({
  value,
  suffix,
  label,
  isActive,
  delay,
}: {
  value: number;
  suffix: string;
  label: string;
  isActive: boolean;
  delay: number;
}) => {
  const count = useCountUp(value, 1800, isActive);
  return (
    <div
      className={`text-center px-4 py-6 transition-all duration-700 ${
        isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="text-4xl md:text-5xl font-bold text-primary mb-1">
        {count}{suffix}
      </div>
      <div className="text-sm md:text-base text-muted-foreground uppercase tracking-wide">
        {label}
      </div>
    </div>
  );
};

const About = () => {
  const { ref: statsRef, isVisible: statsVisible } = useScrollAnimation(0.3);
  const { ref: highlightsRef, isVisible: highlightsVisible } = useScrollAnimation(0.1);

  return (
    <section id="about" className="pt-[61px] pb-[76px] md:py-24 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-6">
            O mnie
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-12"></div>

          <div className="text-center mb-12">
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-6">
              Absolwent Warszawskiego Uniwersytetu Medycznego. Magister Fizjoterapii z 10 letnim doświadczeniem w masażu. Doświadczenie zdobywałem pracując w przychodni na Oddziale Rehabilitacji, Day SPA oraz w Ośrodku Przygotowań Olimpijskich w Spale.
            </p>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-6">
              Wiedzę zdobytą na uczelni ciągle poszerzam uczestnicząc w kursach i szkoleniach.
            </p>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-6">
              Masaże dostosowuję do Pacjenta, a nie do nazwy masażu, co oznacza mniej więcej tyle, że często łączę techniki różnych masaży podczas jednej sesji, aby uzyskać jak najlepszy efekt terapeutyczny.
            </p>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Jeśli jest taka potrzeba, chętnie informuję o ćwiczeniach, które wykonywane systematycznie mogą podtrzymać efekty terapii lub zadziałać profilaktycznie.
            </p>
          </div>

          {/* Animated stats */}
          <div
            ref={statsRef}
            className="grid grid-cols-3 gap-2 md:gap-6 mb-16 rounded-2xl bg-card shadow-soft"
          >
            {stats.map((stat, index) => (
              <StatCounter
                key={stat.label}
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
                isActive={statsVisible}
                delay={index * 150}
              />
            ))}
          </div>

          {/* Highlight cards */}
          <div ref={highlightsRef} className="grid md:grid-cols-3 gap-8">
            {highlights.map((item, index) => (
              <div
                key={index}
                className={`text-center p-6 rounded-lg bg-card shadow-soft hover:shadow-hover transition-all duration-700 hover:-translate-y-1 ${
                  highlightsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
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
