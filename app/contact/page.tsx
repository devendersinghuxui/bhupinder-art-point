import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Contact from "@/components/Contact";
import { business } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact & quote",
  description: `Call or WhatsApp ${business.phoneDisplay}, or visit us at Shilly Road, Solan. Get a free quote for hoardings, boards and branding.`,
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's talk about your board, hoarding or event"
        hindi="संपर्क करें — 2 घंटे में जवाब"
        crumbs={[{ href: "/contact", label: "Contact" }]}
      />
      <Contact />
      <section className="pb-20 md:pb-24">
        <div data-reveal className="container-site">
          <div className="overflow-hidden rounded-[20px] border border-line">
            <iframe
              title="Bhupinder Art Point on Google Maps"
              src="https://www.google.com/maps?q=Bhupinder+Art+Point,+Shilly+Road,+Solan&output=embed"
              className="block h-[380px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
