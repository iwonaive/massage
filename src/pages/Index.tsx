import Navigation from "@/components/Navigation";
import MassageHero from "@/components/MassageHero";
import About from "@/components/About";
import Services from "@/components/Services";
import Pricing from "@/components/Pricing";
import Dodatkowe from "@/components/Dodatkowe";
import Contact from "@/components/Contact";
import MassageFooter from "@/components/MassageFooter";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <MassageHero />
      <About />
      <Services />
      <Pricing />
      <Dodatkowe />
      <Contact />
      <MassageFooter />
    </div>
  );
};

export default Index;
