"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { work, workFilters, type WorkTag } from "@/lib/site";

export default function Work({ limit, showHeader = true }: { limit?: number; showHeader?: boolean }) {
  const [filter, setFilter] = useState<WorkTag>("All");
  const filtered = filter === "All" ? work : work.filter((w) => w.tag === filter);
  const shown = limit ? filtered.slice(0, limit) : filtered;

  return (
    <section id="work" className="py-20 md:py-24">
      <div className="container-site flex flex-col gap-8">
        {showHeader && <div data-reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow mb-2">Selected work</p>
            <h2 className="h2">Seen on the roads of Himachal and beyond</h2>
          </div>
          <Link href="/work" className="font-semibold text-accent-text">See all work <span className="arrow">→</span></Link>
        </div>}

        <div className="flex flex-wrap gap-2.5" role="group" aria-label="Filter projects">
          {workFilters.map((f) => {
            const active = f === filter;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(f)}
                className={`min-h-11 rounded-full px-4.5 text-[14px] font-medium transition-colors ${
                  active ? "bg-accent text-on-accent" : "border border-line text-soft hover:border-accent-text"
                }`}
              >
                {f}
              </button>
            );
          })}
        </div>

        {shown.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-line p-10 text-center text-muted">
            Projects for this category are coming soon.
          </p>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((w, i) => (
              <article key={w.name} data-reveal style={{ "--d": `${(i % 3) * 90}ms` } as React.CSSProperties} className="group flex flex-col gap-3">
                <div className="relative h-[260px] overflow-hidden rounded-[14px] border border-line">
                  <Image src={w.img} alt={w.name} fill sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="flex flex-col items-start gap-1.5">
                  <span className="rounded-full border border-accent-line px-2.5 py-0.5 text-[12px] text-accent-text">{w.tag}</span>
                  <h3 className="font-semibold">{w.name}</h3>
                  <p className="text-[14px] text-muted">{w.meta}</p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
