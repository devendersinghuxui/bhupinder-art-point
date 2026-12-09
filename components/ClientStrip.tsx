import Image from "next/image";

export default function ClientStrip() {
  return (
    <section aria-label="Clients" className="border-y border-line py-7">
      <div data-reveal className="container-site flex flex-wrap items-center gap-x-10 gap-y-4">
        <span className="text-[14px] text-muted">Trusted by</span>
        {/* White logo: inverted to black in light mode */}
        <Image
          src="/images/clients/yspu-nauni-white.png"
          alt="Dr. Y.S. Parmar University of Horticulture & Forestry, Nauni, Solan"
          width={682}
          height={144}
          className="h-11 w-auto invert dark:invert-0"
        />
        <span className="font-display text-[17px] font-semibold">Mini Secretariat, Solan</span>
        {/* Add more client logos here, in /public/images/clients */}
      </div>
    </section>
  );
}
