import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const massageTypes = [
  {
    name: "Masaż klasyczny",
    description: `Masaż klasyczny, znany również jako szwedzki, to jedna z najlepiej przebadanych technik terapeutycznych – i nie bez powodu. Regularne sesje mają udowodnione działanie obniżające ciśnienie krwi, co sprawia, że jest polecany jako naturalne uzupełnienie leczenia nadciśnienia. Masaż działa poprzez wyciszenie układu nerwowego: ciało przechodzi z trybu walki i ucieczki w tryb głębokiego odpoczynku, co odczuwalnie zmniejsza poziom stresu i lęku. Badania potwierdzają jego skuteczność w łagodzeniu objawów lękowych – nawet u osób z zdiagnozowanymi zaburzeniami lękowymi. U osób z bólami stawów masaż klasyczny regularnie stosowany zmniejsza dolegliwości i może ograniczać konieczność sięgania po leki przeciwbólowe. To technika bezpieczna, dobrze tolerowana i odpowiednia dla niemal każdego – niezależnie od wieku czy stanu zdrowia.`,
  },
  {
    name: "Masaż sportowy",
    description: `Masaż sportowy to narzędzie przede wszystkim regeneracyjne – i w tej roli sprawdza się znakomicie. Jego główna, naukowo potwierdzona korzyść to skuteczne łagodzenie bolesności mięśniowej pojawiającej się dzień lub dwa po intensywnym wysiłku, czyli popularnego zakwasu. Regularne stosowanie poprawia gibkość i zakres ruchu, co zmniejsza ryzyko kontuzji. Warto wiedzieć, że masaż sportowy nie poprawia bezpośrednio siły ani szybkości – jego rola to wspieranie regeneracji, nie zwiększanie wyników. Najlepsze efekty osiąga się, gdy sesja następuje krótko po treningu, zanim mięśnie zdążą się nadmiernie napinać. Sprawdza się zarówno u sportowców wyczynowych, jak i u osób aktywnych rekreacyjnie, które chcą szybciej wracać do formy między treningami.`,
  },
  {
    name: "Masaż leczniczy",
    description: `Masaż leczniczy jest jedną z najlepiej udokumentowanych form terapii manualnej stosowanych w fizjoterapii i rehabilitacji. Jego skuteczność w łagodzeniu przewlekłego bólu kręgosłupa jest potwierdzona wieloma badaniami – efekty utrzymują się długo po zakończeniu serii zabiegów, co odróżnia go od wielu innych metod. Działa lepiej niż sama akupunktura w przywracaniu sprawności ruchowej u osób z bólami krzyża. Masaż leczniczy pomaga też osobom zmagającym się z lękiem i napięciem – głęboki relaks, który wywołuje, sam w sobie ma wartość terapeutyczną. Najlepsze rezultaty przynosi jako część szerszego planu leczenia, łączonego z ćwiczeniami i zmianą nawyków. To bezpieczna, nieinwazyjna alternatywa lub uzupełnienie farmakoterapii w leczeniu bólu przewlekłego.`,
  },
  {
    name: "Masaż tkanek głębokich",
    description: `Masaż tkanek głębokich dociera tam, gdzie inne techniki nie sięgają – pracuje na głębokich warstwach mięśni i powięzi, które są często źródłem przewlekłego bólu i sztywności. Badania kliniczne potwierdzają, że skutecznie redukuje przewlekły ból krzyża – w stopniu porównywalnym do połączenia masażu z lekami przeciwzapalnymi, co oznacza, że często można go stosować zamiast tabletek. Przynosi ulgę osobom starszym zmagającym się z bólami kręgosłupa, poprawiając nie tylko samopoczucie, ale też codzienną sprawność. Technika obejmuje naciski ukośne, powolne ruchy wzdłuż włókien mięśniowych i rozciąganie tkanek – może być intensywna, ale jej efekty są trwałe. Szczególnie polecana osobom, które siedzą długo przy biurku, uprawiają sport lub zmagają się z napięciami trudnymi do rozluźnienia innymi metodami. Jest bezpieczną alternatywą dla farmakoterapii przy bólach przeciążeniowych i pourazowych.`,
  },
  {
    name: "Masaż relaksacyjny",
    description: `Masaż relaksacyjny to znacznie więcej niż przyjemny odpoczynek – to terapia z realnym, mierzalnym wpływem na zdrowie. Badania pokazują, że regularnie stosowany obniża poziom kortyzolu, czyli hormonu stresu, a jednocześnie podnosi poziom serotoniny i dopaminy, odpowiedzialnych za dobre samopoczucie. Jest szczególnie polecany kobietom w ciąży – łagodzi ból pleców i nóg, zmniejsza lęk i napięcie, a badania wskazują, że może wpływać korzystnie nawet na przebieg porodu i zdrowie noworodka. Osoby starsze, które regularnie korzystają z masażu relaksacyjnego, odnotowują poprawę nastroju, większą energię i lepszy sen. Świetnie sprawdza się też w przypadku zaburzeń snu – szczególnie u osób po poważnych chorobach, kiedy farmakologiczne środki nasenne są niepożądane. To bezpieczna interwencja bez skutków ubocznych, odpowiednia dla szerokiego grona pacjentów.`,
  },
  {
    name: "Masaż przeciwbólowy",
    description: `Masaż przeciwbólowy to technika skrojona pod jeden cel: skuteczną i trwałą ulgę w bólu, bez sięgania po tabletki. Jego działanie jest potwierdzone przez liczne niezależne przeglądy badań naukowych – we wszystkich wniosek był ten sam: masaż działa korzystnie na ból u dorosłych, niezależnie od jego przyczyny. Pomaga przy bólach stawów i kości, przewlekłym bólu krzyża, napięciowych bólach głowy i bólach szyi. Mechanizm jest wielokierunkowy: masaż dosłownie zamyka furtkę dla sygnałów bólowych w rdzeniu kręgowym, jednocześnie pobudzając organizm do wytwarzania własnych, naturalnych substancji uśmierzających ból. U osób z chorobami reumatologicznymi regularne sesje pozwalają istotnie zmniejszyć zużycie leków przeciwbólowych. To bezpieczne, nieinwazyjne wsparcie dla terapii bólu – zarówno jako metoda samodzielna, jak i uzupełnienie leczenia.`,
  },
  {
    name: "Masaż kręgosłupa",
    description: `Masaż kręgosłupa i pleców to jedna z tych technik, której pozytywne efekty daleko wykraczają poza samo rozluźnienie napiętych mięśni. Regularne sesje mają udowodnione działanie obniżające ciśnienie krwi – seria kilku wizyt w ciągu kilku tygodni wystarczy, by osiągnąć mierzalne rezultaty u osób z nadciśnieniem. Masaż pleców wyraźnie poprawia jakość snu – skraca czas zasypiania, wydłuża fazy głębokiego snu i zmniejsza nocne przebudzenia. Pomaga też osobom żyjącym w przewlekłym stresie: obniża poziom kortyzolu, zwalnia tętno i przywraca spokój, który trudno osiągnąć inaczej. Nawet krótka, dziesięciominutowa sesja przynosi odczuwalną ulgę w napięciu i lęku. To technika wyjątkowo wszechstronna – równie korzystna dla kogoś, kto zmaga się z bólem kręgosłupa, jak i dla osoby, która po prostu chce lepiej spać i mniej się stresować.`,
  },
  {
    name: "Masaż limfatyczny",
    description: `Drenaż limfatyczny to delikatna, rytmiczna technika, która wspomaga naturalny system oczyszczania organizmu – układ limfatyczny. Poprzez łagodne, precyzyjne ruchy terapeuta stymuluje odpływ limfy z tkanek, redukując obrzęki i uczucie ciężkości. Jest szczególnie cenny po operacjach onkologicznych, zwłaszcza raku piersi – badania pokazują, że stosowany profilaktycznie od wczesnego etapu rekonwalescencji znacząco zmniejsza ryzyko wystąpienia obrzęku limfatycznego. Świetnie sprawdza się też po urazach i operacjach ortopedycznych, przyspieszając wchłanianie obrzęku, zmniejszając ból i poprawiając zakres ruchu. Działa najlepiej w połączeniu z innymi metodami fizjoterapeutycznymi – razem tworzą kompletną terapię, której efekty są trwałe. Masaż limfatyczny jest delikatny i nieinwazyjny, co sprawia, że jest dobrze tolerowany nawet przez osoby w trakcie lub po leczeniu onkologicznym.`,
  },
  {
    name: "Masaż prenatalny",
    description: `Masaż prenatalny jest w pełni bezpieczną terapią dla kobiet w ciąży i ma o wiele więcej do zaoferowania niż tylko chwilowy relaks. Badania naukowe potwierdzają, że regularne sesje skutecznie łagodzą ból pleców i nóg, które towarzyszą ciąży szczególnie w drugim i trzecim trymestrze. Masaż działa też na poziomie hormonalnym: podnosi poziom serotoniny i dopaminy, a obniża kortyzol – czyli dosłownie poprawia nastrój i zmniejsza stres w sposób mierzalny. U kobiet z depresją prenatalną regularne sesje masażu zmniejszały objawy tak samo skutecznie jak joga, stanowiąc bezpieczną alternatywę dla farmakoterapii w ciąży. Co szczególnie ważne, badania wskazują na korzystny wpływ na przebieg ciąży: dzieci matek korzystających z masażu częściej rodziły się o czasie i z prawidłową masą ciała. Masaż prenatalny jest polecany przez fizjoterapeutów jako naturalne wsparcie dobrostanu psychicznego i fizycznego przez cały czas trwania ciąży.`,
  },
  {
    name: "Kobido",
    description: `Kobido to licząca ponad pięćset lat japońska sztuka masażu twarzy, która łączy precyzję pracy manualnej z głęboką znajomością anatomii twarzy i szyi. Technika obejmuje kilkadziesiąt rodzajów ruchów angażujących mięśnie mimiczne, powięzie i punkty energetyczne – efektem jest widoczne rozluźnienie rysów, poprawa napięcia skóry i modelowanie owalu twarzy. Delikatny drenaż limfatyczny wbudowany w protokół Kobido pomaga odprowadzić nadmiar płynu z tkanek, redukując opuchliznę szczególnie widoczną rano wokół oczu i policzków. Sesja przynosi głęboki relaks – stymulacja punktów na twarzy uspokaja układ nerwowy w sposób, który odczuwalny jest w całym ciele. Kobido jest traktowane jako nieinwazyjna alternatywa dla zabiegów estetycznych: nie wymaga igieł, laserów ani żadnych substancji chemicznych. To doskonały wybór dla osób, które chcą zadbać o wygląd i kondycję skóry twarzy, jednocześnie głęboko się relaksując.`,
  },
  {
    name: "Japoński masaż twarzy",
    description: `Japoński masaż twarzy łączy dwa światy: precyzję zachodniej anatomii i mądrość wschodniej medycyny, która od wieków pracuje z punktami energetycznymi twarzy i szyi. Technika polega na stymulacji konkretnych punktów na meridianie energetycznym twarzy, pracy z mięśniami mimicznymi oraz delikatnym drenażu limfatycznym – wszystko w jednej sesji. Regularne stosowanie pomaga rozluźnić chroniczne napięcia mięśniowe twarzy, które często są przyczyną bólów głowy, szczęki i okolicy skroniowej. Drenaż limfatyczny zawarty w technice wspomaga odprowadzanie nadmiaru płynów z tkanek twarzy, co zmniejsza opuchliznę i poprawia koloryt skóry. Podobnie jak Kobido, japoński masaż twarzy wywiera wyraźny efekt relaksacyjny na cały układ nerwowy – wiele osób odczuwa po sesji spokój porównywalny z medytacją. To zabieg łączący troskę o wygląd z realną terapią napięć i bólów w obrębie głowy i szyi.`,
  },
];

const Dodatkowe = () => {
  const { ref, isVisible } = useScrollAnimation(0.05);

  return (
    <section id="dodatkowe" className="pt-[61px] pb-[76px] md:py-24 bg-secondary/15">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Masaże
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-6"></div>
        </div>
        <div
          ref={ref}
          className="mx-auto"
          style={{ maxWidth: "1150px" }}
        >
          <div className="space-y-6">
            {massageTypes.map((massage, index) => (
              <div
                key={index}
                className={`bg-background/50 backdrop-blur-sm p-6 rounded-lg border border-border/50 hover:border-primary/50 transition-all duration-700 hover:shadow-md ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                }`}
                style={{ transitionDelay: `${index * 60}ms` }}
              >
                <h3 className="text-xl font-semibold mb-2 text-foreground">
                  {massage.name}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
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
