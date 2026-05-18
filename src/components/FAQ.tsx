import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const faqs = [
  {
    q: "Jak przygotować się do masażu?",
    a: "Przed wizytą zalecam lekki posiłek minimum 1–2 godziny wcześniej oraz odpowiednie nawodnienie. Proszę przybyć kilka minut przed umówionym terminem. Na miejscu zapewniam czyste ręczniki i jednorazowe prześcieradła.",
  },
  {
    q: "Czy masaż może boleć?",
    a: "Masaż leczniczy i głęboki może powodować uczucie dyskomfortu w miejscach silnego napięcia, ale nie powinien być dotkliwie bolesny. Zawsze dostosowuję intensywność do Twoich potrzeb i tolerancji – ważna jest otwarta komunikacja podczas sesji.",
  },
  {
    q: "Jak długo trwa sesja?",
    a: "Sesje trwają 30, 45, 60 lub 90 minut w zależności od wybranego zabiegu. Masaż pleców to 30–45 min, masaż całego ciała lub terapeutyczny – 60–90 min, a masaż twarzy Kobido – około 60 minut.",
  },
  {
    q: "Jak często powinienem/powinnam korzystać z masażu?",
    a: "Zależy od celu. W celach relaksacyjnych wystarczy raz w miesiącu. Przy przewlekłych dolegliwościach bólowych polecam co 1–2 tygodnie na początku, a następnie raz w miesiącu podtrzymująco. Razem ustalamy optymalny plan.",
  },
  {
    q: "Czy masaż jest odpowiedni dla każdego?",
    a: "Większość osób może bezpiecznie korzystać z masażu. Istnieją jednak przeciwwskazania, takie jak gorączka, ostre stany zapalne, zakrzepica czy nowotwory w aktywnej fazie leczenia. W razie wątpliwości warto skonsultować się z lekarzem lub zapytać mnie przed wizytą.",
  },
  {
    q: "Jak umówić wizytę?",
    a: "Najwygodniej przez platformę Booksy – link znajdziesz w przycisku \"Umów wizytę online\". Możesz też zadzwonić pod numer +48 603 058 308. Staram się odpowiadać na wszystkie wiadomości w ciągu 24 godzin.",
  },
  {
    q: "Czy dostępne są pakiety zabiegów?",
    a: "Tak, oferuję korzystne pakiety zabiegów dla stałych pacjentów. Skontaktuj się ze mną telefonicznie lub omów szczegóły podczas wizyty – doberemy pakiet odpowiedni do Twoich potrzeb i celów terapeutycznych.",
  },
];

const FAQ = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="faq" className="pt-[61px] pb-[76px] md:py-24 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Często zadawane pytania
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Odpowiedzi na najczęstsze pytania moich pacjentów
          </p>
        </div>

        <div
          ref={ref}
          className={`max-w-3xl mx-auto transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border border-border rounded-lg px-4 bg-card shadow-soft"
              >
                <AccordionTrigger className="text-left text-base font-semibold py-4 hover:no-underline">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-4 text-base">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
