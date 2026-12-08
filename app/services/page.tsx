import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Services from "@/components/Services";
import Process from "@/components/Process";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Services",
  description: "Hoardings, shop sign boards, glow and LED boards, flex printing, vehicle branding and event branding.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Everything your brand needs to be seen"
        hindi="होर्डिंग से लेकर इवेंट ब्रांडिंग तक — सब एक जगह"
        intro="Six services, one team. We visit the site, design, print in-house and install, so you deal with one agency from start to finish."
        crumbs={[{ href: "/services", label: "Services" }]}
      />
      <Services showHeader={false} />
      <Process />
      <CtaBand title="Not sure what you need?" text="Send us a photo of the spot on WhatsApp and we'll suggest the right option." />
    </>
  );
}
