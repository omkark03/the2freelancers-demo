"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Arrow } from "@/components/ui/Arrow";
import { ButtonLink } from "@/components/ui/Button";
import { ext, links, nav } from "@/content/site";

export function Logo({ size = 46 }: { size?: number }) {
  return (
    <a href="#top" className="flex items-center gap-2.5" aria-label="The2Freelancers, back to top">
      <Image src="/logo.png" alt="" width={size} height={size} priority />
      <span className="font-display text-[18px] font-bold tracking-[-0.03em]">The2Freelancers</span>
    </a>
  );
}

/** One floating bar: logo, links, rating, call to action. Panel menu on small screens. */
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);

  // Mobile menu: focus first link on open, close on Esc and return focus
  useEffect(() => {
    if (!open) return;
    menuRef.current?.querySelector("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      btnRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 pt-3 sm:pt-4">
      <div className="container-wide">
        <div
          className={`flex h-[66px] items-center justify-between gap-4 rounded-[20px] border border-ink/[0.06] pl-3.5 pr-2.5 transition-[background-color,box-shadow] duration-300 sm:pl-5 ${
            scrolled || open ? "bg-surface/95 shadow-[0_18px_40px_-24px_rgb(18_41_74/0.4)] backdrop-blur-md" : "bg-surface/80 shadow-[0_10px_30px_-24px_rgb(18_41_74/0.3)]"
          }`}
        >
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {nav.map((l) => (
              <a key={l.href} href={l.href} className="rounded-full px-4 py-2.5 text-[15px] font-medium text-ink-2 transition-colors hover:text-ink">
                {l.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-5">
            <a href={links.topmate} {...ext} className="hidden font-mono text-[12px] uppercase tracking-[0.14em] text-ink-3 transition-colors hover:text-ink xl:block">
              5/5 on Topmate
            </a>
            <a href={links.call} {...ext} className="cta-glow hidden h-12 items-center gap-3 rounded-full bg-brand pl-6 pr-1.5 text-[15px] font-semibold text-white hover:bg-brand-deep lg:inline-flex">
              Book a free call
              <span aria-hidden className="grid size-9 place-items-center rounded-full bg-white/15"><Arrow /></span>
            </a>
            <button
              ref={btnRef}
              type="button"
              className="grid size-11 place-items-center rounded-full bg-brand text-white lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden>
                <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 9h16M4 15h16"} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="container-wide absolute inset-x-0 mt-3 lg:hidden">
          <nav ref={menuRef} aria-label="Mobile" className="panel flex flex-col p-5">
            {nav.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block border-b border-line py-3.5 font-display text-2xl font-semibold">
                {l.label}
              </a>
            ))}
            <div className="mt-4 flex flex-col gap-3">
              <ButtonLink href={links.call} {...ext} onClick={() => setOpen(false)}>Book a free call</ButtonLink>
              <ButtonLink href="#check" variant="secondary" onClick={() => setOpen(false)}>Find your lead leak</ButtonLink>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
