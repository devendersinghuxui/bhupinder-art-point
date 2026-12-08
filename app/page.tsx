import Header from "@/components/Header";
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
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <ClientStrip />
        <Services />
        <Stats />
        <Process />
        <Work />
        <Govt />
        <Events />
        <Reviews />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
