import { useState, useCallback, useEffect } from 'react';
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const galleryImages = [
  {
    src: "https://picsum.photos/seed/spa-room-1/1200/800",
    thumb: "https://picsum.photos/seed/spa-room-1/600/400",
    alt: "Gabinet masażu",
    caption: "Gabinet",
  },
  {
    src: "https://picsum.photos/seed/massage-therapy-2/1200/800",
    thumb: "https://picsum.photos/seed/massage-therapy-2/600/400",
    alt: "Masaż terapeutyczny",
    caption: "Masaż terapeutyczny",
  },
  {
    src: "https://picsum.photos/seed/wellness-3/1200/800",
    thumb: "https://picsum.photos/seed/wellness-3/600/400",
    alt: "Relaks i regeneracja",
    caption: "Relaks i regeneracja",
  },
  {
    src: "https://picsum.photos/seed/stones-spa-4/1200/800",
    thumb: "https://picsum.photos/seed/stones-spa-4/600/400",
    alt: "Kamienie bazaltowe",
    caption: "Kamienie bazaltowe",
  },
  {
    src: "https://picsum.photos/seed/face-massage-5/1200/800",
    thumb: "https://picsum.photos/seed/face-massage-5/600/400",
    alt: "Masaż twarzy Kobido",
    caption: "Kobido",
  },
  {
    src: "https://picsum.photos/seed/therapy-room-6/1200/800",
    thumb: "https://picsum.photos/seed/therapy-room-6/600/400",
    alt: "Sala terapeutyczna",
    caption: "Sala terapeutyczna",
  },
];

const Gallery = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const { ref, isVisible } = useScrollAnimation();

  const goNext = useCallback(() => {
    setSelectedIndex(prev =>
      prev === null ? null : (prev + 1) % galleryImages.length
    );
  }, []);

  const goPrev = useCallback(() => {
    setSelectedIndex(prev =>
      prev === null ? null : (prev - 1 + galleryImages.length) % galleryImages.length
    );
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedIndex, goNext, goPrev]);

  return (
    <section id="gallery" className="pt-[61px] pb-[76px] md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Galeria
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Zapraszam do gabinetu przy ul. Żaryna 7 w Warszawie
          </p>
        </div>

        <div
          ref={ref}
          className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 max-w-5xl mx-auto"
        >
          {galleryImages.map((image, index) => (
            <button
              key={index}
              onClick={() => setSelectedIndex(index)}
              className={`relative group overflow-hidden rounded-lg aspect-[4/3] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
              aria-label={`Otwórz zdjęcie: ${image.alt}`}
            >
              <img
                src={image.thumb}
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
                width={600}
                height={400}
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/35 transition-colors duration-300 flex flex-col items-center justify-center gap-2">
                <ZoomIn className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 h-7 w-7 md:h-8 md:w-8" />
                <span className="text-white text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 hidden md:block">
                  {image.caption}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <Dialog open={selectedIndex !== null} onOpenChange={() => setSelectedIndex(null)}>
        <DialogContent className="max-w-screen-lg p-0 overflow-hidden bg-black border-none gap-0">
          <DialogTitle className="sr-only">
            {selectedIndex !== null ? galleryImages[selectedIndex].alt : 'Galeria zdjęć'}
          </DialogTitle>
          <div className="relative flex items-center justify-center min-h-[50vw] md:min-h-0">
            {selectedIndex !== null && (
              <img
                src={galleryImages[selectedIndex].src}
                alt={galleryImages[selectedIndex].alt}
                className="w-full h-auto max-h-[85vh] object-contain"
              />
            )}

            <button
              onClick={goPrev}
              className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 z-10 text-white bg-black/50 hover:bg-black/70 rounded-full p-2 md:p-3 transition-colors"
              aria-label="Poprzednie zdjęcie"
            >
              <ChevronLeft className="h-5 w-5 md:h-6 md:w-6" />
            </button>

            <button
              onClick={goNext}
              className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 z-10 text-white bg-black/50 hover:bg-black/70 rounded-full p-2 md:p-3 transition-colors"
              aria-label="Następne zdjęcie"
            >
              <ChevronRight className="h-5 w-5 md:h-6 md:w-6" />
            </button>

            {selectedIndex !== null && (
              <div className="absolute bottom-3 left-0 right-0 text-center">
                <span className="text-white/80 text-sm">
                  {galleryImages[selectedIndex].caption} · {selectedIndex + 1} / {galleryImages.length}
                </span>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Gallery;
