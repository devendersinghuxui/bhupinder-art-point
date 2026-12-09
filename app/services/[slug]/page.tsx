import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import { getService, services, steps, waLink, work } from "@/lib/site";
import { WhatsAppIcon } from "@/components/Icons";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const s = getService((await params).slug);
  return s ? { title: s.name, description: s.intro } : {};
}

// Which work tag belongs to which service page
const tagFor: Record<string, string> = {
  hoardings: "Hoardings",
  "shop-sign-boards": "Shop boards",
  "glow-led-boards": "Glow / LED",
  "vehicle-branding": "Vehicles",
  "events-sports-branding": "Events & Sports",
  "name-plates-honour-boards": "Name plates & honour boards",
};

export default async function ServicePage({ params }: Params) {
  const s = getService((await params).slug);
  if (!s) notFound();

  const related = work.filter((w) => w.tag === tagFor[s.slug] || (s.slug === "shop-sign-boards" && w.tag === "Shop boards"));
  const others = services.filter((o) => o.slug !== s.slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow="Service"
        title={s.name}
        intro={s.intro}
        crumbs={[{ href: "/services", label: "Services" }, { href: `/services/${s.slug}`, label: s.name }]}
      >
        <div className="mt-2 flex flex-wrap gap-3">
          <Link href="/contact" className="btn-primary">Get a quote</Link>
          <a href={waLink(`Hi, I need a quote for ${s.name}.`)} target="_blank" rel="noopener" className="btn-ghost">
            <WhatsAppIcon className="text-accent-text" /> WhatsApp
          </a>
        </div>
      </PageHero>

      <section className="py-20 md:py-24">
        <div data-reveal className="container-site grid gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div className="relative h-[300px] overflow-hidden rounded-[20px] border border-line md:h-[420px]">
            <Image src={s.img} alt={s.name} fill priority sizes="(min-width: 1024px) 620px, 100vw" className="object-cover" />
          </div>
          <div className="flex flex-col gap-6">
            <div>
              <h2 className="font-display text-[24px] font-semibold">Options</h2>
              <ul className="mt-4 divide-y divide-line rounded-2xl border border-line bg-surface">
                {s.options.map((o) => (
                  <li key={o.name} className="flex flex-col gap-0.5 p-4 sm:flex-row sm:justify-between sm:gap-4">
                    <span className="font-semibold">{o.name}</span>
                    <span className="text-[15px] text-muted sm:text-right">{o.use}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[14px] text-muted">Prices depend on size, material and site. Ask for a free quote.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-line bg-surface p-5">
                <p className="text-[13px] text-muted">Good for</p>
                <ul className="mt-2 flex flex-col gap-1 text-[15px]">
                  {s.forWho.map((f) => <li key={f}>{f}</li>)}
                </ul>
              </div>
              <div className="rounded-2xl border border-line bg-surface p-5">
                <p className="text-[13px] text-muted">Typical turnaround</p>
                <p className="mt-2 font-display text-[18px] font-semibold">{s.turnaround}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface-2 py-16 md:py-20">
        <div data-reveal className="container-site">
          <h2 className="font-display text-[24px] font-semibold">How it works</h2>
          <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map((st, i) => (
              <li key={st.t} className="rounded-[14px] border border-line bg-bg p-5">
                <span className="text-[13px] font-semibold text-accent-text">Step {i + 1}</span>
                <p className="mt-1 font-semibold">{st.t}</p>
                <p className="text-[14px] text-muted">{st.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {related.length > 0 && (
        <section className="pt-20 md:pt-24">
          <div data-reveal className="container-site">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="h2">Our {s.name.toLowerCase()} work</h2>
              <Link href="/work" className="font-semibold text-accent-text">See all work <span className="arrow">→</span></Link>
            </div>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((w) => (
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

      <section className="py-20 md:py-24">
        <div data-reveal className="container-site grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <h2 className="h2">Common questions</h2>
          <div className="flex flex-col gap-3">
            {s.faqs.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-line bg-surface p-5">
                <summary className="cursor-pointer list-none font-semibold marker:hidden">
                  <span className="flex items-center justify-between gap-4">
                    {f.q}
                    <span aria-hidden="true" className="text-accent-text transition-transform group-open:rotate-45">+</span>
                  </span>
                </summary>
                <p className="mt-3 text-soft">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-4">
        <div data-reveal className="container-site">
          <p className="mb-4 text-[14px] text-muted">Other services</p>
          <div className="grid gap-4 sm:grid-cols-3">
            {others.map((o) => (
              <Link key={o.slug} href={`/services/${o.slug}`} className="rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-accent-line">
                <p className="font-display text-[18px] font-semibold">{o.name}</p>
                <p className="mt-1 text-[14px] text-muted">{o.line}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title={`Need ${s.name.toLowerCase()}?`} waText={`Hi, I need a quote for ${s.name}.`} />
    </>
  );
}
