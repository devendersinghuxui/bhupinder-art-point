import Image from "next/image";
import Link from "next/link";
import { services, waLink } from "@/lib/site";
import { WhatsAppIcon } from "./Icons";

export default function Services({ showHeader = true }: { showHeader?: boolean }) {
  return (
    <section id="services" className="py-20 md:py-24">
      <div className="container-site flex flex-col gap-10">
        {showHeader && <div data-reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow mb-2">Services</p>
            <h2 className="h2">What we make</h2>
          </div>
          <p className="max-w-[420px] text-muted">
            From a name plate to a district-wide campaign: we design, print, make and install, all under one roof.
          </p>
        </div>}

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              data-reveal
              style={{ "--d": `${(i % 3) * 90}ms` } as React.CSSProperties}
              className="card-lift group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface hover:border-accent-line"
            >
              <div className="relative h-[210px] overflow-hidden border-b border-line">
                <Image
                  src={s.img}
                  alt={s.name}
                  fill
                  sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col gap-2 p-6">
                <h3 className="font-display text-[21px] font-semibold leading-snug">{s.name}</h3>
                <p className="text-[15px] text-muted">{s.line}</p>
                <span className="mt-auto pt-1.5 text-[15px] font-semibold text-accent-text">View details <span className="arrow">→</span></span>
              </div>
            </Link>
          ))}
          {/* Fills the last row of the 3-column grid */}
          <div
            data-reveal
            style={{ "--d": "90ms" } as React.CSSProperties}
            className="flex flex-col justify-between gap-6 rounded-2xl border border-accent-line bg-accent-tint p-8 sm:col-span-2"
          >
            <div>
              <h3 className="font-display text-[26px] font-semibold leading-tight">Not sure what you need?</h3>
              <p className="mt-2 max-w-[440px] text-soft">
                Send a photo of the spot on WhatsApp. We&apos;ll suggest the right board, size and material, free.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={waLink("Hi, I'm not sure which board I need. Here's a photo of the spot:")} target="_blank" rel="noopener" className="btn-primary">
                <WhatsAppIcon /> Send a photo
              </a>
              <Link href="/contact" className="btn-ghost bg-bg">Get a quote</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
