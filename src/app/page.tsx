import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { Manifesto } from "@/components/site/Manifesto";
import { CinematicReveal } from "@/components/site/CinematicReveal";
import { Discover } from "@/components/site/Discover";
import { Process } from "@/components/site/Process";
import { Configurator } from "@/components/site/Configurator";
import { Specs } from "@/components/site/Specs";
import { LandTool } from "@/components/site/LandTool";
import { Reservation } from "@/components/site/Reservation";
import { Footer } from "@/components/site/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Manifesto />
        <CinematicReveal />
        <Discover />
        <Process />
        <Configurator />
        <Specs />
        <LandTool />
        <Reservation />
      </main>
      <Footer />
    </>
  );
}
