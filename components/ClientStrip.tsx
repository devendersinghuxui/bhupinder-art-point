export default function ClientStrip() {
  return (
    <section aria-label="Clients" className="border-y border-line py-7">
      <div className="container-site flex flex-wrap items-center gap-x-10 gap-y-3">
        <span className="text-[14px] text-muted">Trusted by</span>
        <span className="font-display text-[17px] font-semibold">Dr. Y.S. Parmar University, Nauni</span>
        <span className="font-display text-[17px] font-semibold">Mini Secretariat, Solan</span>
        {/* Add real client names or logos here */}
        <span className="text-[15px] text-muted">[Client]</span>
        <span className="text-[15px] text-muted">[Client]</span>
      </div>
    </section>
  );
}
