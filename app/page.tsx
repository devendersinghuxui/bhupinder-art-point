import Hero from "@/components/Hero";
import ClientStrip from "@/components/ClientStrip";
import Services from "@/components/Services";
import Stats from "@/components/Stats";
import Process from "@/components/Process";
import Work from "@/components/Work";
import Govt from "@/components/Govt";
import Events from "@/components/Events";
import Reviews from "@/components/Reviews";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <ClientStrip />
      <Services />
      <Stats />
      <Process />
      <Work limit={6} />
      <Govt />
      <Events />
      <Reviews />
      <Contact />
    </>
  );
}
