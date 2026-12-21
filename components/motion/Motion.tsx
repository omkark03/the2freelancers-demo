"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { motion, reducedMotion } from "./config";
import { initInView, initPointer } from "./effects";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

/** Scroll to an element, respecting its scroll-margin-top (sticky header). */
function scrollToEl(el: Element | null) {
  const lenis = window.__lenis;
  const top = el ? el.getBoundingClientRect().top + window.scrollY - (parseFloat(getComputedStyle(el).scrollMarginTop) || motion.anchorOffset) : 0;
  if (lenis) lenis.scrollTo(Math.max(0, top));
  else window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
}

/** Mounted once in the layout: smooth scroll, in-page anchors, reveals, pointer effects. */
export function Motion() {
  // Smooth scroll + pointer effects: once per visit
  useEffect(() => {
    const offPointer = initPointer();
    let lenis: Lenis | undefined;
    if (!reducedMotion()) {
      lenis = new Lenis({ lerp: motion.lerp, autoRaf: true });
      window.__lenis = lenis;
    }
    // Same-page #links glide instead of jumping
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const a = (e.target as Element)?.closest?.("a");
      if (!a) return;
      const href = a.getAttribute("href") ?? "";
      const url = new URL(a.href, location.href);
      if (!href.includes("#") || url.pathname !== location.pathname || url.origin !== location.origin) return;
      const id = decodeURIComponent(url.hash.slice(1));
      const el = id ? document.getElementById(id) : null;
      if (id && !el) return;
      e.preventDefault();
      scrollToEl(el);
      history.replaceState(null, "", id ? `#${id}` : location.pathname);
    };
    document.addEventListener("click", onClick, true);
    return () => {
      offPointer();
      document.removeEventListener("click", onClick, true);
      lenis?.destroy();
      window.__lenis = undefined;
    };
  }, []);

  // Reveal elements as they scroll in
  useEffect(() => initInView(), []);

  return null;
}
