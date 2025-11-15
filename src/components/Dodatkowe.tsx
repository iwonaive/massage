const Dodatkowe = () => {
  const massageTypes = [
    {
      name: "Masaż klasyczny",
      description: "Tradycyjny masaż relaksacyjny całego ciała"
    },
    {
      name: "Masaż sportowy",
      description: "Wspiera regenerację po wysiłku fizycznym"
    },
    {
      name: "Masaż leczniczy",
      description: "Terapeutyczny masaż ukierunkowany na konkretne dolegliwości"
    },
    {
      name: "Masaż tkanek głębokich",
      description: "Intensywny masaż głębokich warstw mięśniowych"
    },
    {
      name: "Masaż relaksacyjny",
      description: "Łagodny masaż redukujący stres i napięcie"
    },
    {
      name: "Masaż przeciwbólowy",
      description: "Ukierunkowany na zmniejszenie bólu i dyskomfortu"
    },
    {
      name: "Masaż kręgosłupa",
      description: "Specjalistyczny masaż pleców i okolicy kręgosłupa"
    },
    {
      name: "Masaż limfatyczny",
      description: "Stymuluje układ limfatyczny i wspiera detoksykację"
    }
  ];

  return (
    <section id="dodatkowe" className="pt-[61px] pb-[76px] md:py-24 bg-secondary/15">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Masaże
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-6"></div>
        </div>
        <div className="max-w-4xl mx-auto">
          <p className="text-lg text-muted-foreground leading-relaxed mb-8 text-center">
            Oferuję szeroki wybór masaży dostosowanych do indywidualnych potrzeb każdego klienta.
          </p>
          <div className="grid gap-6 md:grid-cols-2">
            {massageTypes.map((massage, index) => (
              <div 
                key={index}
                className="bg-background/50 backdrop-blur-sm p-6 rounded-lg border border-border/50 hover:border-primary/50 transition-all hover:shadow-md"
              >
                <h3 className="text-xl font-semibold mb-2 text-foreground">
                  {massage.name}
                </h3>
                <p className="text-muted-foreground">
                  {massage.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Dodatkowe;
