const Dodatkowe = () => {
  const massageTypes = [
    {
      name: "Masaż klasyczny",
      description: "Masaż klasyczny, znany również jako masaż szwedzki, to jedna z najpopularniejszych technik masażu na świecie. Charakteryzuje się zastosowaniem pięciu podstawowych ruchów: głaskanie, ugniatanie, rozcieranie, wibracje i oklepywanie. Technika ta działa na powierzchniowe i głębsze warstwy mięśni, poprawiając krążenie krwi i limfy. Masaż klasyczny skutecznie redukuje napięcie mięśniowe i stres, jednocześnie wywołując uczucie głębokiego relaksu. Jest idealny dla osób poszukujących zarówno terapii, jak i regeneracji. Regularne sesje poprawiają elastyczność tkanek i ogólny stan zdrowia organizmu."
    },
    {
      name: "Masaż sportowy",
      description: "Masaż sportowy to specjalistyczna technika zaprojektowana dla sportowców i osób aktywnych fizycznie. Koncentruje się na przygotowaniu mięśni do wysiłku oraz wspomaganiu regeneracji po treningu. Technika ta pomaga zapobiegać kontuzjom poprzez poprawę elastyczności tkanek i zwiększenie zakresu ruchów. Masaż sportowy skutecznie redukuje napięcie mięśniowe i kwasicę mleczanową powstającą podczas intensywnego wysiłku. Wspomaga szybsze powracanie do pełnej sprawności po kontuzjach. Jest stosowany zarówno przed zawodami, jak i w fazie regeneracyjnej."
    },
    {
      name: "Masaż leczniczy",
      description: "Masaż leczniczy to forma terapii manualnej ukierunkowana na konkretne dolegliwości zdrowotne. Jest dostosowywany indywidualnie do potrzeb pacjenta i wymaga dokładnego poznania historii medycznej. Technika ta skutecznie łagodzi przewlekły ból, wspiera rehabilitację po urazach i operacjach. Masaż leczniczy poprawia ruchomość stawów i redukuje napięcie w przeciążonych grupach mięśniowych. Często stanowi uzupełnienie konwencjonalnego leczenia medycznego i fizjoterapii. Regularne sesje mogą znacząco poprawić jakość życia osób z przewlekłymi schorzeniami."
    },
    {
      name: "Masaż tkanek głębokich",
      description: "Masaż tkanek głębokich to intensywna technika terapeutyczna sięgająca do najgłębszych warstw mięśni i powięzi. Wykorzystuje silny nacisk i powolne ruchy, aby rozluźnić chroniczne napięcia i przykurcze. Jest szczególnie skuteczny w leczeniu przewlekłych bólów pleców, szyi i barków. Technika ta rozbija blizny i zrosty tkankowe, poprawiając elastyczność i zakres ruchów. Masaż może być intensywny, ale przynosi długotrwałą ulgę w uporczywych dolegliwościach. Jest zalecany dla osób z głęboko zakorzenionym napięciem mięśniowym i problemami posturalnymi."
    },
    {
      name: "Masaż relaksacyjny",
      description: "Masaż relaksacyjny to łagodna technika skupiająca się na redukcji stresu i wywołaniu głębokiego odprężenia. Wykorzystuje delikatne, płynne ruchy, które uspokajają system nerwowy i obniżają poziom kortyzolu. Technika ta poprawia jakość snu, zmniejsza lęk i wspiera ogólne samopoczucie psychiczne. Masaż relaksacyjny stymuluje produkcję endorfin - naturalnych hormonów szczęścia. Jest idealny dla osób żyjących w ciągłym napięciu i poszukujących chwili wytchnienia. Regularne sesje budują odporność na stres i poprawiają równowagę emocjonalną."
    },
    {
      name: "Masaż przeciwbólowy",
      description: "Masaż przeciwbólowy to ukierunkowana terapia manualna służąca redukcji ostrego i przewlekłego bólu. Łączy różne techniki dostosowane do lokalizacji i charakteru bólu, w tym punkty spustowe i rozciąganie. Skutecznie zmniejsza dolegliwości bólowe kręgosłupa, stawów i mięśni. Technika ta poprawia krążenie w bolesnych obszarach, dostarczając tlen i składniki odżywcze do tkanek. Masaż przeciwbólowy może być alternatywą lub uzupełnieniem farmakoterapii przeciwbólowej. Regularne zastosowanie pozwala na długotrwałą kontrolę bólu i poprawę funkcjonalności organizmu."
    },
    {
      name: "Masaż kręgosłupa",
      description: "Masaż kręgosłupa to specjalistyczna technika skupiająca się na odcinku szyjnym, piersiowym i lędźwiowym kręgosłupa. Koncentruje się na mięśniach przykręgosłupowych, które często są przeciążone przez długie siedzenie i złą postawę. Technika ta poprawia mobilność kręgosłupa, redukuje napięcie i łagodzi bóle pleców. Masaż wspiera prawidłowe ustawienie kręgów i poprawia funkcjonowanie systemu nerwowego. Jest szczególnie zalecany dla osób pracujących przy komputerze i prowadzących siedzący tryb życia. Regularne sesje mogą zapobiegać dysfunkcjom kręgosłupa i poprawiać postawę ciała."
    },
    {
      name: "Masaż limfatyczny",
      description: "Masaż limfatyczny to delikatna technika stymulująca przepływ limfy w układzie limfatycznym organizmu. Wykorzystuje rytmiczne, łagodne ruchy, które kierują limfę w stronę węzłów chłonnych. Technika ta skutecznie redukuje obrzęki, wspiera detoksykację i wzmacnia system odpornościowy. Masaż limfatyczny poprawia wygląd skóry, redukuje cellulit i przyspiesza gojenie ran. Jest szczególnie polecany po operacjach, podczas ciąży oraz przy przewlekłych obrzękach. Regularne sesje wspierają naturalną zdolność organizmu do oczyszczania się z toksyn i płynów."
    },
    {
      name: "Masaż prenatalny",
      description: "Masaż prenatalny to specjalistyczna technika dostosowana do potrzeb kobiet w ciąży. Wykorzystuje bezpieczne pozycje i delikatne techniki, które łagodzą typowe dolegliwości ciążowe jak bóle pleców i obrzęki. Masaż prenatalny redukuje stres, poprawia krążenie i wspiera właściwą pozycję płodu. Pomaga w regulacji hormonów, poprawia jakość snu i zmniejsza lęk przed porodem. Jest bezpieczny po pierwszym trymestrze ciąży i wykonywany przez certyfikowanych terapeutów. Regularne sesje przyczyniają się do zdrowszej ciąży i lepszego samopoczucia przyszłej mamy."
    },
    {
      name: "Kobido",
      description: "Kobido to starożytna japońska technika masażu twarzy mająca ponad 500 lat tradycji. Pierwotnie zarezerwowana dla japońskiej rodziny cesarskiej, łączy ponad 47 precyzyjnych technik manipulacyjnych. Masaż Kobido stymuluje mięśnie twarzy, poprawia krążenie i aktywuje produkcję kolagenu. Technika ta działa jak naturalny lifting, redukując zmarszczki i poprawiając kontur twarzy. Jest nazywana 'naturalnym faceliftem' ze względu na natychmiastowe efekty odmładzające. Regularne sesje Kobido opóźniają procesy starzenia i przywracają skórze młodzieńczy blask."
    },
    {
      name: "Japoński masaż twarzy",
      description: "Japoński masaż twarzy to holistyczna technika łącząca elementy shiatsu i drenażu limfatycznego. Koncentruje się na stymulacji punktów akupresurowych i przepływie energii w meridianach twarzy. Technika ta skutecznie redukuje napięcie mięśni mimicznych, eliminuje obrzęki i poprawia koloryt skóry. Masaż stymuluje naturalną regenerację komórek i zwiększa elastyczność skóry. Jest szczególnie skuteczny w redukcji worków pod oczami i poprawie owalu twarzy. Regularne stosowanie zapewnia długotrwałe efekty odmładzające i relaksujące."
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
          <div className="space-y-6">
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
