import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Services from "@/components/Services";
import Gallery from "@/components/Gallery";
import BmiCalculator from "@/components/BmiCalculator";
import Location from "@/components/Location";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-900 text-white selection:bg-[var(--color-neon)] selection:text-neutral-900">
      <Navbar />
      <Hero />
      <Features />
      <Services />
      <Gallery />
      <BmiCalculator />
      <Location />
      <Footer />
    </main>
  );
}
