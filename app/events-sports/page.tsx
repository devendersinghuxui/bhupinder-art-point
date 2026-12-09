import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import { eventItems, eventKits, eventTypes, images, waLink, work } from "@/lib/site";
import { WhatsAppIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Events & Sports branding",
  description: "Stage backdrops, entry arches, boundary boards, sponsor walls and flags, set up on site for tournaments, melas and functions.",
};

export default function EventsPage() {
  const eventWork = work.filter((w) => (w.tag as string) === "Events & Sports") // none yet; add event photos to lib/site.ts;

  return (
    <>
      <PageHero
        eyebrow="Events & Sports"
        title={<>Branding ready <span className="text-accent-text">before the first whistle</span></>}
        hindi="इवेंट और स्पोर्ट्स ब्रांडिंग — समय पर, पूरी तैयारी के साथ"
        intro="Tournaments, sports days, melas and functions run on deadlines. We print fast in-house and set everything up on site."
        crumbs={[{ href: "/events-sports", label: "Events & Sports" }]}
      >
        <div className="mt-2 flex flex-wrap items-center gap-4 rounded-[14px] border border-accent-line bg-accent-tint p-5">
          <div>
            <p className="text-[18px] font-semibold">Event in 3 days?</p>
            <p className="text-[14px] text-muted">Message us now and we&apos;ll tell you what&apos;s possible.</p>
          </div>
          <a href={waLink("Hi, I have an event coming up and need branding.")} target="_blank" rel="noopener" className="btn-primary">
            <WhatsAppIcon /> WhatsApp now
          </a>
        </div>
      </PageHero>

      <section className="py-20 md:py-24">
        <div data-reveal className="container-site grid items-center gap-12 lg:grid-cols-2">
          <div className="relative h-[320px] overflow-hidden rounded-[20px] border border-line md:h-[420px]">
            <Image src={images.events} alt="Stadium ready for a match" fill sizes="(min-width: 1024px) 568px, 100vw" className="object-cover" />
          </div>
          <div className="flex flex-col gap-6">
            <h2 className="h2">What we set up</h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {eventItems.map((i) => (
                <li key={i} className="flex items-center gap-3 rounded-xl border border-line bg-surface p-4">
                  <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent" />
                  {i}
                </li>
              ))}
            </ul>
            <div>
              <p className="mb-3 text-[14px] text-muted">Events we work on</p>
              <div className="flex flex-wrap gap-2">
                {eventTypes.map((t) => (
                  <span key={t} className="rounded-full border border-line px-3.5 py-1.5 text-[14px] text-soft">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface-2 py-20 md:py-24">
        <div data-reveal className="container-site flex flex-col gap-10">
          <div>
            <p className="eyebrow mb-2">Event kits</p>
            <h2 className="h2">Pick a kit, we adjust it to your event</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {eventKits.map((k, i) => (
              <div key={k.name} className={`flex flex-col gap-4 rounded-2xl border bg-bg p-7 ${i === 1 ? "border-accent" : "border-line"}`}>
                <div>
                  <h3 className="font-display text-[24px] font-semibold">{k.name}</h3>
                  <p className="text-[14px] text-muted">{k.for}</p>
                </div>
                <ul className="flex flex-col gap-2 text-soft">
                  {k.items.map((it) => <li key={it}>✓ {it}</li>)}
                </ul>
                <a href={waLink(`Hi, I want a quote for the ${k.name} event kit.`)} target="_blank" rel="noopener" className="btn-ghost mt-auto">
                  Ask for a quote
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {eventWork.length > 0 && (
        <section className="pt-20 md:pt-24">
          <div data-reveal className="container-site">
            <h2 className="h2">Recent event work</h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {eventWork.map((w) => (
                <article key={w.name} className="flex flex-col gap-3">
                  <div className="relative h-[240px] overflow-hidden rounded-[14px] border border-line">
                    <Image src={w.img} alt={w.name} fill sizes="(min-width: 1024px) 380px, 100vw" className="object-cover" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{w.name}</h3>
                    <p className="text-[14px] text-muted">{w.meta}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand title="Sponsors to brand too?" text="We also make and install boards for your event's sponsors." waText="Hi, I need event and sponsor branding." />
    </>
  );
}
