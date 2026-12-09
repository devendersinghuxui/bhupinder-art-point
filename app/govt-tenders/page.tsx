import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import TenderForm from "@/components/TenderForm";
import { business, govtHandles, govtWork } from "@/lib/site";

export const metadata: Metadata = {
  title: "Govt & Tenders",
  description: "GST and Udyam registered advertising agency for govt departments: hoardings, signage, campaign branding and quotations for tenders.",
};

export default function GovtPage() {
  return (
    <>
      <PageHero
        eyebrow="Govt & Tenders"
        title={<>A reliable partner for <span className="text-accent-text">government advertising work</span></>}
        hindi="सरकारी विज्ञापन कार्यों के लिए भरोसेमंद पार्टनर"
        intro="Registered, documented and experienced with govt departments. Everything a tender committee needs to verify us is on this page."
        crumbs={[{ href: "/govt-tenders", label: "Govt & Tenders" }]}
      >
        <div className="mt-2 flex flex-wrap gap-3">
          <a href="#quotation" className="btn-primary">Request a quotation</a>
          {/* Put the PDF at /public/company-profile.pdf */}
          <a href="/company-profile.pdf" className="btn-ghost">Download company profile (PDF)</a>
        </div>
      </PageHero>

      <section className="py-20 md:py-24">
        <div data-reveal className="container-site flex flex-col gap-8">
          <h2 className="h2">Registrations</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-2xl border border-line bg-surface p-6">
              <p className="text-[13px] text-muted">GSTIN</p>
              <p className="mt-1 font-display text-[20px] font-semibold">{business.gstin}</p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <p className="text-[13px] text-muted">Udyam / MSME</p>
              <p className="mt-1 font-display text-[20px] font-semibold">{business.udyam}</p>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <p className="text-[13px] text-muted">Experience</p>
              <p className="mt-1 font-display text-[20px] font-semibold">{business.agencyYears} years as an agency</p>
            </div>
          </div>
          <p className="text-[14px] text-muted">Certificates and PAN are shared on request with the quotation.</p>
        </div>
      </section>

      <section className="pb-20 md:pb-24">
        <div data-reveal className="container-site flex flex-col gap-8">
          <h2 className="h2">Past govt work</h2>
          <div className="overflow-x-auto rounded-2xl border border-line">
            <table className="w-full min-w-[640px] text-left text-[15px]">
              <thead className="bg-surface-2 text-[13px] text-muted">
                <tr>
                  <th scope="col" className="p-4 font-medium">Department</th>
                  <th scope="col" className="p-4 font-medium">Work</th>
                  <th scope="col" className="p-4 font-medium">Place</th>
                  <th scope="col" className="p-4 font-medium">Year</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line bg-surface">
                {govtWork.map((r) => (
                  <tr key={r.dept + r.work}>
                    <td className="p-4 font-semibold">{r.dept}</td>
                    <td className="p-4 text-soft">{r.work}</td>
                    <td className="p-4 text-soft">{r.place}</td>
                    <td className="p-4 text-soft">{r.year}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="bg-surface-2 py-20 md:py-24">
        <div data-reveal className="container-site grid gap-10 lg:grid-cols-2">
          <div>
            <p className="eyebrow mb-2">What we handle</p>
            <h2 className="h2">From one notice board to a district-wide campaign</h2>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {govtHandles.map((h) => (
              <li key={h} className="rounded-xl border border-line bg-bg p-4 text-soft">{h}</li>
            ))}
          </ul>
        </div>
      </section>

      <section id="quotation" className="py-20 md:py-24">
        <div data-reveal className="container-site grid gap-12 lg:grid-cols-2">
          <div className="flex flex-col gap-4">
            <p className="eyebrow">Quotation</p>
            <h2 className="h2">Send us the tender details</h2>
            <p className="text-soft">
              Share the department, items and last date. We reply with a quotation on letterhead, with GST, before your
              deadline.
            </p>
            <p className="text-soft">
              Or call <a href={`tel:${business.phoneTel}`} className="font-semibold text-accent-text">{business.phoneDisplay}</a>
            </p>
          </div>
          <TenderForm />
        </div>
      </section>
    </>
  );
}
