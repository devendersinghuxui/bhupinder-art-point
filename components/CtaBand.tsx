import Link from "next/link";
import { waLink } from "@/lib/site";
import { WhatsAppIcon } from "./Icons";

type Props = { title?: string; text?: string; waText?: string };

export default function CtaBand({
  title = "Ready to get noticed?",
  text = "Tell us what you need. We'll call you within 2 hours.",
  waText = "Hi, I need a quote.",
}: Props) {
  return (
    <section className="py-20 md:py-24">
      <div className="container-site">
        <div data-reveal className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-accent-line bg-accent-tint p-8 md:flex-row md:items-center md:p-12">
          <div>
            <h2 className="h2">{title}</h2>
            <p className="mt-2 text-soft">{text}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className="btn-primary">Get a Free Quote</Link>
            <a href={waLink(waText)} target="_blank" rel="noopener" className="btn-ghost bg-bg">
              <WhatsAppIcon className="text-accent-text" /> WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
