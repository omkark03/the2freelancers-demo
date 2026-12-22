// Site-wide effects. Each init returns a cleanup. Elements opt in with classes/attributes:
//   data-anim="rise|fade"  reveal once in view (adds .in)
//   data-count             number counts up when in view (text like "212%", "4.9", "$1.2k")
//   .tilt                  card leans towards the mouse (--tx, --ty from -0.5 to 0.5)
//   .glow-card / .glow-spot soft light follows the mouse (cards: border, navy blocks: spotlight)
import { motion, reducedMotion } from "./config";

type Cleanup = () => void;

/** Reveal + count-up for anything with data-anim / data-count not shown yet. */
export function initInView(): Cleanup {
  const els = document.querySelectorAll<HTMLElement>("[data-anim]:not(.in), [data-count]:not([data-counted])");
  if (!els.length) return () => {};
  if (reducedMotion()) {
    els.forEach((el) => el.classList.add("in"));
    return () => {};
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const el = e.target as HTMLElement;
        if (el.hasAttribute("data-count")) countUp(el);
        if (el.hasAttribute("data-anim")) el.classList.add("in");
        io.unobserve(el);
      }
    },
    { rootMargin: "0px 0px -8% 0px" },
  );
  els.forEach((el) => io.observe(el));
  return () => io.disconnect();
}

function countUp(el: HTMLElement) {
  el.setAttribute("data-counted", "");
  const text = el.textContent ?? "";
  const m = text.match(/-?\d[\d,]*(\.\d+)?/);
  if (!m || m.index === undefined) return;
  const target = parseFloat(m[0].replace(/,/g, ""));
  const decimals = m[1] ? m[1].length - 1 : 0;
  const before = text.slice(0, m.index);
  const after = text.slice(m.index + m[0].length);
  const fmt = (v: number) => before + v.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + after;
  el.style.minWidth = `${el.offsetWidth}px`; // no layout jump while digits change
  const start = performance.now();
  const tick = (now: number) => {
    const t = Math.min(1, (now - start) / motion.countMs);
    el.textContent = fmt(target * (1 - Math.pow(1 - t, 3)));
    if (t < 1) requestAnimationFrame(tick);
    else {
      el.textContent = text;
      el.style.minWidth = ""; // free the width again, so the layout can shrink on resize
    }
  };
  requestAnimationFrame(tick);
}

/** Soft glow under the mouse. One delegated listener for the whole site. */
export function initPointer(): Cleanup {
  if (reducedMotion() || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return () => {};
  const onMove = (e: PointerEvent) => {
    const t = e.target as Element | null;
    const glow = t?.closest?.<HTMLElement>(".glow-card, .glow-spot, .tilt");
    if (glow) {
      const r = glow.getBoundingClientRect();
      glow.style.setProperty("--mx", `${e.clientX - r.left}px`);
      glow.style.setProperty("--my", `${e.clientY - r.top}px`);
      glow.style.setProperty("--tx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
      glow.style.setProperty("--ty", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
    }
  };
  document.addEventListener("pointermove", onMove, { passive: true });
  return () => {
    document.removeEventListener("pointermove", onMove);
  };
}
