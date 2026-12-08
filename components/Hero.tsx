import Image from "next/image";
import Link from "next/link";
import { business, images, waLink } from "@/lib/site";
import { WhatsAppIcon } from "./Icons";

export default function Hero() {
  return (
    <section className="py-14 md:py-22">
      <div className="container-site grid items-center gap-10 md:gap-14 lg:grid-cols-2">
        <div className="flex flex-col gap-6">
          <span className="self-start rounded-full border border-accent-line bg-accent-tint px-3.5 py-1.5 text-[13px] text-accent-text">
            Solan, Himachal Pradesh · Working across India
          </span>
          <h1 className="font-display text-[42px] font-bold leading-[1.04] tracking-[-0.03em] md:text-[64px]">
            Hoardings, sign boards &amp; branding that <span className="text-accent-text">get noticed</span>
          </h1>
          <p className="max-w-[540px] text-[18px] text-soft md:text-[19px]">
            Design, printing and installation under one roof. Trusted by govt departments, local businesses and event
            organisers for {business.agencyYears} years.
          </p>
          <p lang="hi" className="font-hindi text-muted">
            डिज़ाइन, प्रिंटिंग और इंस्टॉलेशन — सब एक ही जगह।
          </p>
          <div className="mt-2 flex flex-wrap gap-3.5">
            <Link href="/contact" className="btn-primary">Get a Free Quote</Link>
            <a href={waLink("Hi, I need a quote for signage / printing.")} className="btn-ghost" target="_blank" rel="noopener">
              <WhatsAppIcon className="text-accent-text" /> WhatsApp Us
            </a>
          </div>
          <div className="mt-2 flex flex-wrap gap-x-7 gap-y-2 text-[14px] text-muted">
            <span><b className="text-ink">{business.agencyYears}</b> years as an agency</span>
            <span><b className="text-ink">{business.ownerYears}</b> years owner experience</span>
            <span><b className="text-ink">GST &amp; Udyam</b> registered</span>
          </div>
        </div>

        <div className="relative h-[320px] overflow-hidden rounded-[20px] border border-line md:h-[520px]">
          <Image
            src={images.hero}
            alt="College of Horticulture entrance sign at Dr. Y.S. Parmar University, made by Bhupinder Art Point"
            fill
            priority
            sizes="(min-width: 1024px) 568px, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
