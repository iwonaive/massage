import { Card, CardContent } from "@/components/ui/card";
import { Phone, MapPin, Clock } from "lucide-react";

const Contact = () => {

  return (
    <section id="contact" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Kontakt
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Skontaktuj się ze mną, aby umówić wizytę lub zadać pytanie
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-[14px] max-w-6xl mx-auto">
          {/* Left side - Telefon and Adres */}
          <div className="space-y-[14px]">
            <Card className="shadow-soft">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Telefon</h3>
                    <p className="text-muted-foreground">+48 603 058 308</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-soft">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Adres</h3>
                    <p className="text-muted-foreground">
                      Stanisława Żaryna 7 u 3, wejście przez Quality House of Beauty
                      <br className="md:hidden" />
                      <span className="hidden md:inline"><br />wejście przez Quality House of Beauty<br /></span>
                    </p>
                    <p className="text-muted-foreground">02-593 Warszawa</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right side - Udogodnienia */}
          <Card className="shadow-soft">
            <CardContent className="pt-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Udogodnienia</h3>
                  <p className="text-muted-foreground">• Parking dostępny</p>
                  <p className="text-muted-foreground">• Wi-Fi</p>
                  <p className="text-muted-foreground">• Płatności kartą</p>
                  <p className="text-muted-foreground">• Dostęp dla niepełnosprawnych</p>
                  <p className="text-muted-foreground">• Klimatyzacja</p>
                  <p className="text-muted-foreground">• Muzyka relaksacyjna</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Map */}
        <div className="mt-16 max-w-6xl mx-auto">
          <Card className="overflow-hidden shadow-soft">
            <CardContent className="p-0">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2443.5!2d21.0247!3d52.2297!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x471ecc8c0e2d8ed1%3A0x5d3f5e0c7b8c8e8c!2s%C5%BBaryna%207%2C%20Warszawa!5e0!3m2!1spl!2spl!4v1234567890123"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Lokalizacja gabinetu - Żaryna 7, Warszawa"
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;
