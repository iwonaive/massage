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
    <section id="about" className="py-24 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-center mb-6">
            O mnie
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-12"></div>
          
          <div className="text-center mb-16">
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-6">
              Jestem dyplomowanym fizjoterapeutą z pasją do pomagania ludziom w powrocie do 
              pełnej sprawności i zdrowia. Moje podejście do terapii opiera się na głębokiej 
              wiedzy medycznej, wieloletnim doświadczeniu oraz indywidualnym traktowaniu 
              każdego pacjenta.
            </p>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Specjalizuję się w masażu leczniczym i terapii manualnej, łącząc sprawdzone 
              techniki z nowoczesnym podejściem do rehabilitacji. Moim celem jest nie tylko 
              złagodzenie objawów, ale przede wszystkim znalezienie i leczenie przyczyny 
              dolegliwości.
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
