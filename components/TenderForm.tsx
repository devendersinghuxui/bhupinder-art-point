"use client";

import { useState, type FormEvent } from "react";
import { waLink } from "@/lib/site";

// No backend yet: sends the tender details as a WhatsApp message.
export default function TenderForm() {
  const [error, setError] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const dept = String(f.get("dept") || "").trim();
    const phone = String(f.get("phone") || "").trim();
    if (!dept || phone.replace(/\D/g, "").length < 10) {
      setError("Please enter the department and a 10-digit phone number.");
      return;
    }
    setError("");
    const msg = [
      "Tender / quotation request",
      `Department: ${dept}`,
      `Contact person: ${f.get("person") || "-"}`,
      `Phone: ${phone}`,
      `Tender / reference no.: ${f.get("ref") || "-"}`,
      `Items needed: ${f.get("items") || "-"}`,
      `Last date: ${f.get("date") || "-"}`,
    ].join("\n");
    window.open(waLink(msg), "_blank", "noopener");
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4 rounded-[20px] border border-line bg-surface p-6 sm:grid-cols-2 md:p-8">
      <label className="flex flex-col gap-1.5 text-[14px] text-soft sm:col-span-2">
        Department / office
        <input name="dept" required placeholder="e.g. Office of the Deputy Commissioner, Solan" className="field" />
      </label>
      <label className="flex flex-col gap-1.5 text-[14px] text-soft">
        Contact person
        <input name="person" autoComplete="name" placeholder="Name and designation" className="field" />
      </label>
      <label className="flex flex-col gap-1.5 text-[14px] text-soft">
        Phone
        <input name="phone" required type="tel" inputMode="tel" placeholder="+91" className="field" />
      </label>
      <label className="flex flex-col gap-1.5 text-[14px] text-soft">
        Tender / reference no. (optional)
        <input name="ref" className="field" />
      </label>
      <label className="flex flex-col gap-1.5 text-[14px] text-soft">
        Last date for quotation
        <input name="date" type="date" className="field" />
      </label>
      <label className="flex flex-col gap-1.5 text-[14px] text-soft sm:col-span-2">
        Items needed
        <textarea name="items" rows={3} placeholder="e.g. 20 awareness hoardings, 10 × 20 ft, star flex" className="field resize-none" />
      </label>
      {error && <p role="alert" className="text-[14px] text-red-500 sm:col-span-2">{error}</p>}
      <button type="submit" className="btn-primary sm:col-span-2">Send on WhatsApp</button>
    </form>
  );
}
