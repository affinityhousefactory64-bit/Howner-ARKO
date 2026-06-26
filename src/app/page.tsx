import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { Promesse } from "@/components/site/Promise";
import { RevealScrub } from "@/components/site/RevealScrub";
import { Views } from "@/components/site/Views";
import { Visit } from "@/components/site/Visit";
import { Models } from "@/components/site/Models";
import { Process } from "@/components/site/Process";
import { Eclate } from "@/components/site/Eclate";
import { Specs } from "@/components/site/Specs";
import { Price } from "@/components/site/Price";
import { Included } from "@/components/site/Included";
import { Configurator } from "@/components/site/Configurator";
import { LandTool } from "@/components/site/LandTool";
import { AvantPremiere } from "@/components/site/AvantPremiere";
import { Reassurance } from "@/components/site/Reassurance";
import { Reservation } from "@/components/site/Reservation";
import { Faq } from "@/components/site/Faq";
import { Footer } from "@/components/site/Footer";
import { StickyCta } from "@/components/site/StickyCta";
import { ConfigProvider } from "@/components/site/config-store";

export default function Home() {
  return (
    <ConfigProvider>
      <Nav />
      <main>
        <Hero />
        <RevealScrub />
        <Promesse />
        <Views />
        <Visit />
        <Models />
        <Process />
        <Eclate />
        <Specs />
        <Price />
        <Included />
        <Configurator />
        <LandTool />
        <AvantPremiere />
        <Reassurance />
        <Reservation />
        <Faq />
      </main>
      <Footer />
      <StickyCta />
    </ConfigProvider>
  );
}
