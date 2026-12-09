import { reasons, steps } from "@/lib/site";

export default function Process() {
  return (
    <section className="bg-surface-2 py-20 md:py-24">
      <div className="container-site flex flex-col gap-12">
        <div data-reveal>
          <p className="eyebrow mb-2">How we work</p>
          <h2 className="h2">From inquiry to installed, in five steps</h2>
        </div>

        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((s, i) => (
            <li key={s.t} data-reveal style={{ "--d": `${i * 70}ms` } as React.CSSProperties} className="flex flex-col gap-2.5 rounded-[14px] border border-line bg-bg p-5.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent-tint font-semibold text-accent-text">
                {i + 1}
              </span>
              <h3 className="font-display text-[18px] font-semibold">{s.t}</h3>
              <p className="text-[14px] text-muted">{s.d}</p>
            </li>
          ))}
        </ol>

        <div data-reveal className="grid gap-4 border-t border-line pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r) => (
            <p key={r.t} className="text-[15px] text-soft">
              <b className="block text-ink">{r.t}</b>
              {r.d}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
