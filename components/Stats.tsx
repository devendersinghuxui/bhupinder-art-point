import { business } from "@/lib/site";

export default function Stats() {
  const stats = [
    { v: business.agencyYears, l: "years as an agency" },
    { v: business.ownerYears, l: "years of owner experience" },
    { v: business.projects, l: "projects delivered" },
  ];
  return (
    <section aria-label="Key numbers" className="pb-20 md:pb-24">
      <div className="container-site grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <div key={s.l} data-reveal style={{ "--d": `${i * 70}ms` } as React.CSSProperties} className={`border-t-2 pt-5 ${i === 0 ? "border-accent" : "border-line"}`}>
            <p className="font-display text-[52px] font-bold leading-tight">{s.v}</p>
            <p className="text-muted">{s.l}</p>
          </div>
        ))}
        <div data-reveal style={{ "--d": "210ms" } as React.CSSProperties} className="border-t-2 border-line pt-5">
          <p className="font-display text-[52px] font-bold leading-tight">
            {business.googleRating} <span className="text-[22px] text-star" aria-hidden="true">★</span>
          </p>
          <p className="text-muted">
            Google rating · <a href="#reviews" className="text-accent-text">{business.googleReviews} reviews</a>
          </p>
        </div>
      </div>
    </section>
  );
}
