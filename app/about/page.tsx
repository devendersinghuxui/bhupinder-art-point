import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import Process from "@/components/Process";
import CtaBand from "@/components/CtaBand";
import { business, reasons, govtClients } from "@/lib/site";

export const metadata: Metadata = {
  title: "About us",
  description: `${business.agencyYears} years of signage and advertising work from Solan, Himachal Pradesh, for clients across India.`,
};

export default function AboutPage() {
  const facts = [
    { v: business.agencyYears, l: "years as an agency" },
    { v: business.ownerYears, l: "years of owner experience" },
    { v: business.projects, l: "projects delivered" },
    { v: "All India", l: "service area, based in Solan" },
  ];

  return (
    <>
      <PageHero
        eyebrow="About us"
        title={<>Solan&apos;s sign and branding workshop, <span className="text-accent-text">working across India</span></>}
        hindi="सोलन से पूरे भारत तक — 10+ साल का भरोसा"
        intro={`${business.name} designs, prints and installs hoardings, sign boards and event branding. What started as one person's craft ${business.ownerYears} years ago is now a full agency serving govt departments, businesses and event organisers.`}
        crumbs={[{ href: "/about", label: "About" }]}
      />

      <section className="py-20 md:py-24">
        <div data-reveal className="container-site grid items-center gap-12 lg:grid-cols-2">
          <div className="mx-auto w-full max-w-[440px]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[20px] border border-line">
              <Image src="/images/bhupender-panth.jpg" alt={`${business.owner}, founder of ${business.name}`} fill sizes="(min-width: 1024px) 440px, 100vw" className="object-cover" />
            </div>
          </div>
          <div className="flex flex-col gap-5">
            <p className="eyebrow">Our story</p>
            <h2 className="h2">Built on one rule: the board must be read</h2>
            {/* Story to be refined in the owner's own words */}
            <p className="text-soft">
              {business.owner} has worked in signage and advertising for {business.ownerYears} years. For the last{" "}
              {business.agencyYears} years he has run {business.name} from Solan, making name plates, honour boards, shop
              boards, LED signs and campaign hoardings for govt departments, institutions and local businesses.
            </p>
            <p className="text-soft">
              Today we handle everything under one roof: site visit, design, in-house printing and installation by our own
              team. That is why clients in Solan and across India trust us with work that has a deadline.
            </p>
            <div className="mt-2 rounded-2xl border border-line bg-surface p-5">
              <p className="font-display text-[18px] font-semibold">{business.owner}</p>
              <p className="text-[14px] text-muted">Founder · {business.ownerYears} years in signage and advertising</p>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Facts" className="pb-20 md:pb-24">
        <div data-reveal className="container-site grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((f, i) => (
            <div key={f.l} className={`border-t-2 pt-5 ${i === 0 ? "border-accent" : "border-line"}`}>
              <p className="font-display text-[44px] font-bold leading-tight">{f.v}</p>
              <p className="text-muted">{f.l}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="pb-20 md:pb-24">
        <div data-reveal className="container-site flex flex-col gap-10">
          <div>
            <p className="eyebrow mb-2">Why clients choose us</p>
            <h2 className="h2">One team from measurement to installation</h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map((r) => (
              <div key={r.t} className="rounded-2xl border border-line bg-surface p-6">
                <h3 className="font-display text-[19px] font-semibold">{r.t}</h3>
                <p className="mt-2 text-muted">{r.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Process />

      <section className="py-20 md:py-24">
        <div data-reveal className="container-site grid gap-10 lg:grid-cols-2">
          <div>
            <p className="eyebrow mb-2">Registered and trusted</p>
            <h2 className="h2">Ready for govt and institutional work</h2>
            <p className="mt-4 text-soft">
              GST and Udyam registered, with past work for govt departments and institutions. Every job comes with a proper
              GST invoice.
            </p>
          </div>
          <div className="flex flex-col gap-3.5">
            <div className="rounded-xl border border-line bg-surface p-4.5">
              <p className="text-[13px] text-muted">GSTIN</p>
              <p className="mt-1 font-display font-semibold">{business.gstin}</p>
            </div>
            {govtClients.map((c) => (
              <div key={c.name} className="rounded-xl border border-line bg-surface p-4.5">
                <p className="font-semibold">{c.name}</p>
                <p className="text-[14px] text-muted">{c.meta}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
