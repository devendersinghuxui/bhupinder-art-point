"use client";

import { useState, type FormEvent } from "react";
import { business, serviceOptions, sourceOptions, waLink } from "@/lib/site";

export default function Contact() {
  const [error, setError] = useState("");

  // No backend yet: the form builds a WhatsApp message with the details.
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") || "").trim();
    const phone = String(f.get("phone") || "").trim();
    if (!name || phone.replace(/\D/g, "").length < 10) {
      setError("Please enter your name and a 10-digit phone number.");
      return;
    }
    setError("");
    const lines = [
      "New quote request",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Service: ${f.get("service")}`,
      `Location: ${f.get("location") || "-"}`,
      `Size/quantity: ${f.get("size") || "-"}`,
      `Heard about us: ${f.get("source")}`,
      `Message: ${f.get("message") || "-"}`,
    ];
    window.open(waLink(lines.join("\n")), "_blank", "noopener");
  }

  return (
    <section id="contact" className="py-20 md:py-24">
      <div className="container-site grid gap-14 lg:grid-cols-2">
        <div data-reveal className="flex flex-col gap-5">
          <p className="eyebrow">Get a quote</p>
          <h2 className="h2">Tell us what you need. We&apos;ll call you within 2 hours.</h2>
          <p lang="hi" className="font-hindi text-muted">2 मिनट में कोटेशन पाएं</p>
          <div className="mt-3 flex flex-col gap-3.5 text-soft">
            <p><b className="text-ink">Call / WhatsApp:</b> <a href={`tel:${business.phoneTel}`} className="text-accent-text">{business.phoneDisplay}</a> · <a href={`tel:${business.phone2Tel}`} className="text-accent-text">{business.phone2Display}</a></p>
            <p><b className="text-ink">Visit:</b> <a href={business.mapsUrl} target="_blank" rel="noopener" className="hover:text-ink">{business.address}</a></p>
            <p><b className="text-ink">Open:</b> {business.hours}</p>
          </div>
        </div>

        <form onSubmit={onSubmit} noValidate data-reveal style={{ "--d": "120ms" } as React.CSSProperties} className="grid gap-4 rounded-[20px] border border-line bg-surface p-6 sm:grid-cols-2 md:p-8">
          <label className="flex flex-col gap-1.5 text-[14px] text-soft">
            Name
            <input name="name" required autoComplete="name" placeholder="Your name" className="field" />
          </label>
          <label className="flex flex-col gap-1.5 text-[14px] text-soft">
            Phone / WhatsApp
            <input name="phone" required type="tel" inputMode="tel" autoComplete="tel" placeholder="+91" className="field" />
          </label>
          <label className="flex flex-col gap-1.5 text-[14px] text-soft">
            Service
            <select name="service" className="field">
              {serviceOptions.map((o) => <option key={o}>{o}</option>)}
            </select>
          </label>
          <label className="flex flex-col gap-1.5 text-[14px] text-soft">
            City / site location
            <input name="location" placeholder="e.g. Solan" className="field" />
          </label>
          <label className="flex flex-col gap-1.5 text-[14px] text-soft">
            Size or quantity (optional)
            <input name="size" placeholder="e.g. 10 × 4 ft" className="field" />
          </label>
          <label className="flex flex-col gap-1.5 text-[14px] text-soft">
            How did you hear about us?
            <select name="source" className="field">
              {sourceOptions.map((o) => <option key={o}>{o}</option>)}
            </select>
          </label>
          <label className="flex flex-col gap-1.5 text-[14px] text-soft sm:col-span-2">
            Message (optional)
            <textarea name="message" rows={3} placeholder="Anything we should know" className="field resize-none" />
          </label>
          {error && <p role="alert" className="text-[14px] text-red-500 sm:col-span-2">{error}</p>}
          <button type="submit" className="btn-primary sm:col-span-2">Send request on WhatsApp</button>
          <p className="text-center text-[13px] text-muted sm:col-span-2">
            Prefer a call? <a href={`tel:${business.phoneTel}`} className="text-accent-text">{business.phoneDisplay}</a>
          </p>
        </form>
      </div>
    </section>
  );
}
