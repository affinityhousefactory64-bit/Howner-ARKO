import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { Manifesto } from "@/components/site/Manifesto";
import { Discover } from "@/components/site/Discover";
import { Process } from "@/components/site/Process";
import { Configurator } from "@/components/site/Configurator";
import { Specs } from "@/components/site/Specs";
import { Included } from "@/components/site/Included";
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
        <Discover />
        <Process />
        <Configurator />
        <Specs />
        <Included />
        <LandTool />
        <Reservation />
      </main>
      <Footer />
    </>
  );
}
