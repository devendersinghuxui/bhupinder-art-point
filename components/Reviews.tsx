import { reviews } from "@/lib/site";

export default function Reviews() {
  return (
    <section id="reviews" className="bg-surface-2 py-20 md:py-24">
      <div className="container-site flex flex-col gap-9">
        <div data-reveal className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="h2">What clients say</h2>
          {/* Replace with the Google Business Profile reviews link */}
          <a href="https://www.google.com/search?q=Bhupinder+Art+Point+Solan" target="_blank" rel="noopener" className="font-semibold text-accent-text">
            Read all reviews on Google <span className="arrow">→</span>
          </a>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {reviews.map((r, i) => (
            <figure key={i} data-reveal style={{ "--d": `${i * 90}ms` } as React.CSSProperties} className="card-lift flex flex-col gap-4 rounded-2xl border border-line bg-bg p-6.5">
              <span className="tracking-[2px] text-star" role="img" aria-label="5 out of 5 stars">★★★★★</span>
              <blockquote className="text-soft">{r.text}</blockquote>
              <figcaption className="text-[14px] text-muted">{r.who}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
