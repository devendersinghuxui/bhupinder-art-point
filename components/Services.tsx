import Image from "next/image";
import Link from "next/link";
import { services } from "@/lib/site";

export default function Services({ showHeader = true }: { showHeader?: boolean }) {
  return (
    <section id="services" className="py-20 md:py-24">
      <div className="container-site flex flex-col gap-10">
        {showHeader && <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow mb-2">Services</p>
            <h2 className="h2">What we make</h2>
          </div>
          <p className="max-w-[420px] text-muted">
            From a name plate to a district-wide campaign: we design, print, make and install, all under one roof.
          </p>
        </div>}

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {services.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-colors hover:border-accent-line"
            >
              <div className="relative h-[170px] overflow-hidden border-b border-line">
                <Image
                  src={s.img}
                  alt={s.name}
                  fill
                  sizes="(min-width: 1280px) 230px, (min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col gap-2 p-5">
                <h3 className="font-display text-[19px] font-semibold leading-snug">{s.name}</h3>
                <p className="text-[15px] text-muted">{s.line}</p>
                <span className="mt-auto pt-1.5 text-[15px] font-semibold text-accent-text">View details →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
