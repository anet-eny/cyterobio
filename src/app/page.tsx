import About from "@/components/about";
import Cta from "@/components/cta";
import Footer from "@/components/footer";
import Hero from "@/components/hero";
import HowWeWork from "@/components/how-we-work";
import Navbar from "@/components/navbar";
import Portfolio from "@/components/portfolio";
import Services from "@/components/services";
import WaveDivider from "@/components/ui/wave-divider";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <WaveDivider />
        <Portfolio />
        <About />
        <HowWeWork />
        <Cta />
        <WaveDivider mirrored />
      </main>
      <Footer />
    </>
  );
}
