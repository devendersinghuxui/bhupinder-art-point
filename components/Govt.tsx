import Link from "next/link";
import { business, govtClients, waLink } from "@/lib/site";

export default function Govt() {
  return (
    <section id="govt" className="pb-20 md:pb-24">
      <div className="container-site">
        <div data-reveal className="grid gap-12 rounded-3xl border border-line bg-surface p-7 md:p-14 lg:grid-cols-2">
          <div className="flex flex-col gap-4.5">
            <p className="eyebrow">Govt &amp; Tenders</p>
            <h2 className="h2">A reliable partner for government advertising work</h2>
            <p lang="hi" className="font-hindi text-muted">सरकारी विज्ञापन कार्यों के लिए भरोसेमंद पार्टनर</p>
            <p className="text-soft">
              Campaign hoardings, awareness banners, office signage and scheme branding, with every document a tender
              committee asks for.
            </p>
            <div className="mt-2 flex flex-wrap gap-3">
              <a href={waLink("Hello, I want a quotation for a government tender.")} target="_blank" rel="noopener" className="btn-primary">
                Request a tender quotation
              </a>
              {/* Put the PDF at /public/company-profile.pdf */}
              <Link href="/govt-tenders" className="btn-ghost">Registrations &amp; past work</Link>
            </div>
          </div>

          <div className="flex flex-col gap-3.5">
            <div className="grid gap-3.5 sm:grid-cols-2">
              <div className="rounded-xl border border-line bg-bg p-4.5">
                <p className="text-[13px] text-muted">GSTIN</p>
                <p className="mt-1 font-display font-semibold">{business.gstin}</p>
              </div>
              <div className="rounded-xl border border-line bg-bg p-4.5">
                <p className="text-[13px] text-muted">Udyam / MSME</p>
                <p className="mt-1 font-display font-semibold">{business.udyam}</p>
              </div>
            </div>
            <p className="mt-2.5 text-[14px] text-muted">Recent govt work</p>
            {govtClients.map((c) => (
              <div key={c.name} className="rounded-xl border border-line bg-bg p-4.5">
                <p className="font-semibold">{c.name}</p>
                <p className="text-[14px] text-muted">{c.meta}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
