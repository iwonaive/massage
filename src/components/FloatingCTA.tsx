import { useEffect, useState } from 'react';
import { Button } from "@/components/ui/button";
import { Calendar } from "lucide-react";

const BOOKSY_URL = "https://booksy.com/pl-pl/228800_massage-therapy-michal-papis_masaz_3_warszawa#ba_s=seo";

const FloatingCTA = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > window.innerHeight * 0.7);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-6 left-1/2 -translate-x-1/2 md:left-auto md:right-6 md:translate-x-0 z-50 transition-all duration-300 ${
        visible ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
    >
      <Button
        size="lg"
        className="shadow-hover font-bold px-6 rounded-full"
        asChild
      >
        <a href={BOOKSY_URL} target="_blank" rel="noopener noreferrer">
          <Calendar className="mr-2 h-5 w-5" />
          Umów wizytę
        </a>
      </Button>
    </div>
  );
};

export default FloatingCTA;
