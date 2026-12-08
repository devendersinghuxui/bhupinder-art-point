import Link from "next/link";
import { business, nav } from "@/lib/site";


// Add the real social profile URLs here
const social = [
  { href: "#", label: "Instagram" },
  { href: "#", label: "Facebook" },
  { href: "#", label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="border-t border-line pt-12 pb-24 md:pb-10">
      <div className="container-site flex flex-col gap-7">
        <div className="flex flex-wrap justify-between gap-8">
          <div className="max-w-[360px]">
            <p className="mb-2 font-display text-[19px] font-bold">{business.name}</p>
            <p className="text-[14px] text-muted">{business.address} · Open {business.hours}</p>
            <p className="mt-1 text-[14px] text-muted">{business.phoneDisplay} · {business.phone2Display}</p>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-6 text-[14px]">
            {nav.map((l) => <Link key={l.href} href={l.href} className="text-soft hover:text-ink">{l.label}</Link>)}
          </nav>
          <div className="flex gap-4.5 text-[14px]">
            {social.map((s) => <a key={s.label} href={s.href} className="text-soft hover:text-ink">{s.label}</a>)}
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-4 border-t border-line pt-5 text-[13px] text-muted">
          <span>© {new Date().getFullYear()} {business.name} · GSTIN {business.gstin}</span>
          <span>Privacy · Terms</span>
        </div>
      </div>
    </footer>
  );
}
