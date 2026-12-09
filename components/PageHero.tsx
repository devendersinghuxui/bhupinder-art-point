import Link from "next/link";

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  hindi?: string;
  intro?: string;
  crumbs?: { href: string; label: string }[];
  children?: React.ReactNode;
};

export default function PageHero({ eyebrow, title, hindi, intro, crumbs, children }: Props) {
  return (
    <section className="border-b border-line pt-10 pb-14 md:pt-14 md:pb-18">
      <div className="container-site enter flex flex-col gap-5">
        <nav aria-label="Breadcrumb" className="text-[14px] text-muted">
          <Link href="/" className="hover:text-ink">Home</Link>
          {crumbs?.map((c) => (
            <span key={c.href}>
              <span className="mx-2" aria-hidden="true">/</span>
              <Link href={c.href} className="hover:text-ink">{c.label}</Link>
            </span>
          ))}
        </nav>
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="max-w-[860px] font-display text-[38px] font-bold leading-[1.06] tracking-[-0.03em] md:text-[56px]">
          {title}
        </h1>
        {hindi && <p lang="hi" className="font-hindi text-muted">{hindi}</p>}
        {intro && <p className="max-w-[680px] text-[18px] text-soft">{intro}</p>}
        {children}
      </div>
    </section>
  );
}
