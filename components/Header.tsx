"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { business, nav } from "@/lib/site";
import ThemeToggle from "./ThemeToggle";
import { CloseIcon, MenuIcon, PhoneIcon } from "./Icons";

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur">
      <div className="container-site flex h-[76px] items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-accent font-display text-[17px] font-bold text-on-accent">
            BA
          </span>
          <span className="whitespace-nowrap font-display text-[19px] font-bold tracking-tight">{business.name}</span>
        </Link>

        <nav aria-label="Main" className="hidden xl:flex gap-6 text-[15px]">
          {nav.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? "page" : undefined}
              className={`whitespace-nowrap transition-colors ${isActive(l.href) ? "font-semibold text-accent-text" : "text-soft hover:text-ink"}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden md:inline whitespace-nowrap rounded-full border border-line px-3 py-1.5 text-[13px] text-muted" title="Hindi version coming soon">
            EN | <span className="font-hindi">हिं</span>
          </span>
          <a
            href={`tel:${business.phoneTel}`}
            aria-label={`Call ${business.phoneDisplay}`}
            className="hidden sm:flex w-11 h-11 rounded-full border border-line items-center justify-center hover:border-accent-text transition-colors"
          >
            <PhoneIcon size={17} />
          </a>
          <ThemeToggle />
          <Link href="/contact" className="btn-primary hidden sm:inline-flex whitespace-nowrap !min-h-11 !px-5 text-[15px]">
            Get a Quote
          </Link>
          <button
            type="button"
            className="xl:hidden w-11 h-11 flex items-center justify-center"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {open && (
        <nav aria-label="Mobile" className="xl:hidden border-t border-line bg-bg">
          <div className="container-site flex flex-col py-3">
            {nav.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`py-3 text-[17px] border-b border-line last:border-0 ${isActive(l.href) ? "font-semibold text-accent-text" : "text-soft"}`}
              >
                {l.label}
              </Link>
            ))}
            <a href={`tel:${business.phoneTel}`} className="btn-ghost mt-4">
              <PhoneIcon size={16} /> {business.phoneDisplay}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
