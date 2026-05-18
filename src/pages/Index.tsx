import { lazy, Suspense } from "react";
import Navigation from "@/components/Navigation";
import MassageHero from "@/components/MassageHero";
import FloatingCTA from "@/components/FloatingCTA";

const About = lazy(() => import("@/components/About"));
const Services = lazy(() => import("@/components/Services"));
const Pricing = lazy(() => import("@/components/Pricing"));
const Gallery = lazy(() => import("@/components/Gallery"));
const FAQ = lazy(() => import("@/components/FAQ"));
const Dodatkowe = lazy(() => import("@/components/Dodatkowe"));
const Contact = lazy(() => import("@/components/Contact"));
const MassageFooter = lazy(() => import("@/components/MassageFooter"));

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <MassageHero />
      <FloatingCTA />
      <Suspense fallback={<div className="min-h-[200px]" />}>
        <About />
      </Suspense>
      <Suspense fallback={<div className="min-h-[200px]" />}>
        <Services />
      </Suspense>
      <Suspense fallback={<div className="min-h-[200px]" />}>
        <Pricing />
      </Suspense>
      <Suspense fallback={<div className="min-h-[200px]" />}>
        <Gallery />
      </Suspense>
      <Suspense fallback={<div className="min-h-[200px]" />}>
        <FAQ />
      </Suspense>
      <Suspense fallback={<div className="min-h-[200px]" />}>
        <Dodatkowe />
      </Suspense>
      <Suspense fallback={<div className="min-h-[200px]" />}>
        <Contact />
      </Suspense>
      <Suspense fallback={<div className="min-h-[200px]" />}>
        <MassageFooter />
      </Suspense>
    </div>
  );
};

export default Index;
