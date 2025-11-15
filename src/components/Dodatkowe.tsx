const Dodatkowe = () => {
  const massageTypes = [
    {
      name: "Masaż klasyczny",
      description: "Masaż klasyczny (szwedzki) jest oparty na pięciu podstawowych technikach manipulacyjnych: effleurage (głaskanie), petrissage (ugniatanie), friction (rozcieranie), tapotement (oklepywanie) i vibration (wibracje). Systematyczne przeglądy badań naukowych publikowanych w bazach PubMed potwierdzają jego skuteczność w redukcji przewlekłego bólu dolnego odcinka kręgosłupa i poprawie parametrów krążenia. Technika wywołuje efekt relaksacyjny poprzez aktywację układu przywspółczulnego, obniżając stężenie kortyzolu we krwi. Stosowanie masażu klasycznego zwiększa przepływ krwi w mięśniach o 10-15% oraz poprawia drenażu limfatyczny tkanek. Badania wykazują statystycznie istotną redukcję napięcia mięśniowego i poprawę zakresu ruchu stawów. Jest podstawową metodą wykorzystywaną w fizjoterapii i medycynie rehabilitacyjnej."
    },
    {
      name: "Masaż sportowy",
      description: "Masaż sportowy jest specjalistyczną interwencją fizjoterapeutyczną ukierunkowaną na optymalizację wydolności oraz przyspieszenie regeneracji po wysiłku fizycznym. Meta-analizy badań klinicznych opublikowane w Cochrane Database wykazują jego skuteczność w redukcji późno pojawiającego się bólu mięśniowego (DOMS) oraz w prewencji kontuzji mięśniowo-szkieletowych. Technika poprawia elastyczność tkanek mięśniowo-powięziowych i zwiększa zakres ruchu w stawach o średnio 8-12 stopni. Masaż sportowy przyspiesza eliminację metabolitów wysiłkowych, w tym mleczanu, oraz zmniejsza obrzęk pourazowy poprzez stymulację drenażu limfatycznego. Stosowany jest w fazach pre-event, inter-event oraz post-event w profesjonalnej medycynie sportowej. Badania potwierdzają jego pozytywny wpływ na parametry wydolności i czas powrotu do aktywności sportowej."
    },
    {
      name: "Masaż leczniczy",
      description: "Masaż leczniczy stanowi formę terapii manualnej wykorzystywaną w kompleksowym leczeniu schorzeń mięśniowo-szkieletowych zgodnie z wytycznymi klinicznymi. Systematyczne przeglądy literatury medycznej (PubMed, Cochrane) potwierdzają jego skuteczność w redukcji bólu przewlekłego o 30-40% według skali VAS. Technika poprawia ruchomość stawów, redukuje ograniczenia funkcjonalne oraz zmniejsza niepełnosprawność związaną z bólem według kwestionariuszy ODI i RMDQ. Masaż leczniczy modyfikuje przetwarzanie bodźców bólowych na poziomie rdzenia kręgowego (mechanizm bramki bólowej) oraz stymuluje uwalnianie endogennych opioidów. Jest stosowany jako element terapii multimodalnej w leczeniu dysfunkcji mięśniowo-powięziowych, zespołów bólowych kręgosłupa oraz w rehabilitacji pooperacyjnej. Wymaga zindywidualizowanego podejścia terapeutycznego opartego na diagnostyce klinicznej."
    },
    {
      name: "Masaż tkanek głębokich",
      description: "Masaż tkanek głębokich (deep tissue massage) jest techniką terapeutyczną stosującą silny nacisk mechaniczny na głębokie struktury mięśniowo-powięziowe. Badania kliniczne publikowane w czasopismach fizjoterapeutycznych wykazują jego skuteczność w leczeniu punktów spustowych mięśniowych (trigger points) oraz zespołu bólu mięśniowo-powięziowego. Technika wywołuje uwolnienie mięśniowe (myofascial release) poprzez mechaniczną reorganizację włókien kolagenowych w powięziach. Badania z zastosowaniem algometru ciśnieniowego potwierdzają redukcję progu bólowego o 25-35% oraz zwiększenie zakresu ruchu o 12-18 stopni. Masaż tkanek głębokich moduluje aktywność nocyceptorów i wpływa na neuroplastyczność ośrodkowego układu nerwowego. Jest rekomendowany w wytycznach klinicznych jako interwencja w leczeniu przewlekłych zespołów bólowych kręgosłupa."
    },
    {
      name: "Masaż relaksacyjny",
      description: "Masaż relaksacyjny jest interwencją terapeutyczną wywołującą aktywację układu przywspółczulnego oraz zmiany w funkcjonowaniu osi podwzgórze-przysadka-nadnercza. Badania psychofizjologiczne z zastosowaniem standaryzowanych protokołów wykazują redukcję poziomu kortyzolu w ślinie o 20-30% oraz wzrost stężenia oksytocyny. Meta-analizy randomizowanych badań kontrolowanych (RCT) potwierdzają skuteczność masażu w redukcji objawów lękowych według skali HADS oraz poprawie jakości snu mierzonej indeksem PSQI. Technika wywołuje zmiany w aktywności bioelektrycznej mózgu (EEG) w kierunku dominacji fal alfa, korelujących ze stanem relaksacji. Badania wykazują również korzystny wpływ na parametry hemodynamiczne, w tym redukcję ciśnienia tętniczego o 5-8 mmHg. Jest rekomendowany jako niefarmakologiczna interwencja w zarządzaniu stresem chronicznym zgodnie z wytycznami APA."
    },
    {
      name: "Masaż przeciwbólowy",
      description: "Masaż przeciwbólowy jest wielomodalną interwencją fizjoterapeutyczną ukierunkowaną na modulację procesów nocyceptywnych i redukcję bólu ostrego oraz przewlekłego. Systematyczne przeglądy literatury medycznej (okres 2018-2023) publikowane w bazach PubMed wykazują średnią redukcję intensywności bólu o 32% według skali VAS. Mechanizmy działania obejmują aktywację układu kontroli bramkowej bólu (teoria Melzacka i Walla), uwalnianie endogennych opioidów oraz modulację aktywności kory somatosensorycznej. Technika poprawia perfuzję tkanek, zwiększa dostarczanie tlenu do obszarów niedokrwionych oraz redukuje miejscowe stężenie substancji algogennych. Masaż przeciwbólowy stanowi element terapii multimodalnej zgodnie z wytycznymi klinicznymi leczenia przewlekłego bólu mięśniowo-szkieletowego. Badania potwierdzają jego skuteczność jako adjuwantowej metody redukcji zużycia analgetyków farmakologicznych."
    },
    {
      name: "Masaż kręgosłupa",
      description: "Masaż kręgosłupa jest specjalistyczną techniką fizjoterapeutyczną oddziałującą na struktury paravertebralne oraz zwiększającą mobilność segmentów ruchowych kręgosłupa. Badania kliniczne z zastosowaniem goniometrii wykazują poprawę zakresu ruchomości kręgosłupa szyjnego o 15-20 stopni oraz lędźwiowego o 10-15 stopni. Technika redukuje napięcie mięśni autochtonicznych kręgosłupa mierzone elektromioSgrafią powierzchniową (sEMG) o 25-35%. Manipulacje manualne poprawiają propriocepcję, modulują wejście aferentne do rdzenia kręgowego oraz wpływają na reorganizację kory motorycznej. Randomizowane badania kontrolowane potwierdzają skuteczność masażu w leczeniu niespecyficznego bólu dolnego odcinka kręgosłupa zgodnie z wytycznymi klinicznymi. Technika jest wykorzystywana w kompleksowej rehabilitacji dysfunkcji biomechanicznych kręgosłupa oraz w profilaktyce zespołów przeciążeniowych."
    },
    {
      name: "Masaż limfatyczny",
      description: "Ręczny drenaż limfatyczny (Manual Lymphatic Drainage - MLD) jest precyzyjną techniką fizjoterapeutyczną opartą na metodzie Voddera lub Leduca, stosującą specyficzne, rytmiczne manipulacje o niskim ciśnieniu. Badania kliniczne z zastosowaniem limfoscyntygrafii i bioimpedancji spektralnej wykazują wzrost przepływu limfy o 20-30 ml/min oraz redukcję obrzęku limfatycznego o 30-50%. Technika jest podstawowym elementem Complex Decongestive Therapy (CDT) w leczeniu obrzęku limfatycznego zgodnie z konsensusem ekspertów z 2024 roku. MLD stymuluje aktywność makrofagów, zwiększa klirens płynów śródmiąższowych oraz poprawia transport białek osoczowych. Badania potwierdzają skuteczność w redukcji obrzęku pooperacyjnego, obrzęku limfatycznego kończyn oraz w poprawie gojenia ran przewlekłych. Jest rekomendowany przez European Society of Lymphology jako standardowa terapia obrzęków pochodzenia limfatycznego."
    },
    {
      name: "Masaż prenatalny",
      description: "Masaż prenatalny jest specjalistyczną interwencją fizjoterapeutyczną dostosowaną do zmian fizjologicznych i biomechanicznych okresu ciąży, wykonywaną po 12. tygodniu gestacji. Badania kliniczne publikowane przez American College of Obstetricians and Gynecologists (ACOG) potwierdzają bezpieczeństwo i skuteczność techniki w redukcji bólu lędźwiowo-krzyżowego o 25-35% według skali VAS. Masaż prenatalny poprawia powrót żylny, redukuje obrzęki kończyn dolnych oraz łagodzi dolegliwości wynikające ze zmian posturalnych i zwiększonej lordozy lędźwiowej. Technika wywołuje redukcję poziomu kortyzolu i norepinefryny przy jednoczesnym wzroście serotoniny i dopaminy, co przekłada się na poprawę parametrów nastroju. Randomizowane badania kontrolowane wykazują redukcję lęku przedporodowego oraz poprawę jakości snu mierzonej indeksem PSQI. Wymaga certyfikacji terapeuty w zakresie masażu prenatalnego oraz stosowania bezpiecznych pozycji układających."
    },
    {
      name: "Kobido",
      description: "Kobido jest tradycyjną japońską techniką masażu twarzy wykorzystującą ponad 47 precyzyjnych manipulacji manualnych oddziałujących na mięśnie mimiczne, układ limfatyczny oraz punkty meridianów energetycznych. Badania fizjologiczne i psychologiczne opublikowane w Journal of International Nursing Research wykazują poprawę mikrocyrkulacji skóry, zwiększenie napięcia mięśniowego (tonus) oraz stymulację fibroblastów produkujących kolagen typu I i III. Technika wywołuje natychmiastą poprawę konturu twarzy poprzez redukcję obrzęku limfatycznego oraz długoterminowy efekt ujędrniający związany z aktywacją syntez białek macierzy pozakomórkowej. Badania termograficzne dokumentują wzrost perfuzji skóry twarzy o 15-25% oraz poprawę elastyczności skóry mierzonej kutometrem. Kobido łączy elementy stymulacji punktów shiatsu, drenażu limfatycznego oraz manipulacji mięśniowo-powięziowych. Jest uznawane za nieinwazyjną alternatywę dla procedur medycyny estetycznej."
    },
    {
      name: "Japoński masaż twarzy",
      description: "Japoński masaż twarzy jest techniką łączącą akupresurę punktów meridianów (tsubo), drenaż limfatyczny oraz manipulacje mięśni mimicznych zgodnie z zasadami medycyny wschodniej i fizjologii zachodniej. Technika oddziałuje na 12 głównych meridianów energetycznych przebiegających przez obszar twarzy oraz na węzły chłonne preaurikularne, submandibularne i powierzchowne szyjne. Badania wykazują redukcję obrzęku okolicy perioorbitalnej o 30-40% mierzonego skaningiem ultradźwiękowym oraz poprawę drenażu płynu tkankowego. Stymulacja punktów akupresurowych moduluje aktywność układu wegetatywnego oraz wywołuje uwolnienie endorfin poprzez aktywację obwodów endogennego przeciwbólowego. Masaż zwiększa ekspresję genów kolagenowych w fibroblastach oraz poprawia barierę naskórkową poprzez regulację aquaporyn. Jest stosowany w fizjoterapii szczękowo-twarzowej oraz jako technika wspomagająca w leczeniu zespołów bólowych twarzoczaszki."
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
        <div className="mx-auto" style={{ maxWidth: '1100px' }}>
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
