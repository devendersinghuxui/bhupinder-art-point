import Image from "next/image";
import Link from "next/link";
import { images, waLink } from "@/lib/site";

export default function Events() {
  return (
    <section id="events" className="pb-20 md:pb-24">
      <div className="container-site grid items-center gap-12 lg:grid-cols-2">
        <div data-reveal className="relative h-[300px] overflow-hidden rounded-[20px] border border-line md:h-[400px]">
          <Image src={images.events} alt="Stadium ready for a match" fill sizes="(min-width: 1024px) 568px, 100vw" className="object-cover" />
        </div>
        <div data-reveal style={{ "--d": "120ms" } as React.CSSProperties} className="flex flex-col gap-4.5">
          <p className="eyebrow">Events &amp; Sports</p>
          <h2 className="h2">Branding ready before the first whistle</h2>
          <p className="text-soft">
            Stage backdrops, entry arches, boundary boards, sponsor walls, flags and standees for tournaments, melas, school
            sports days and functions. We set it all up on site.
          </p>
          <Link href="/events-sports" className="font-semibold text-accent-text">See event kits and work <span className="arrow">→</span></Link>
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-[14px] border border-accent-line bg-accent-tint p-5">
            <div>
              <p className="text-[18px] font-semibold">Event in 3 days?</p>
              <p className="text-[14px] text-muted">Message us now and we&apos;ll tell you what&apos;s possible.</p>
            </div>
            <a href={waLink("Hi, I have an event coming up and need branding.")} target="_blank" rel="noopener" className="btn-primary !min-h-11 !px-5">
              WhatsApp now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
