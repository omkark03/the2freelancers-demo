"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Arrow } from "@/components/ui/Arrow";
import { ButtonLink } from "@/components/ui/Button";
import { ext, links } from "@/content/site";

const values = [10000, 25000, 50000, 75000, 100000, 150000, 200000, 300000, 500000, 1000000];
const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;
const NOTES = 12;

/** Digits roll from the old amount to the new one. */
function useRolling(target: number) {
  const [shown, setShown] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    const start = from.current;
    if (start === target) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      from.current = target;
      setShown(target);
      return;
    }
    const t0 = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - t0) / 550);
      from.current = start + (target - start) * (1 - Math.pow(1 - t, 3));
      setShown(from.current);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target]);
  return shown;
}

/** The visitor's own numbers, multiplied. No claims about what we would deliver. */
export function ClientValue() {
  const [v, setV] = useState(3);
  const [n, setN] = useState(2);
  const year = values[v] * n * 12;
  const shown = useRolling(year);
  // Few notes for small amounts, a full pile near the top of the range
  const notes = Math.max(1, Math.min(NOTES, Math.round((Math.log10(year) - 4.9) * 4)));
  const fill = (x: number, min: number, max: number) => ({ "--p": `${((x - min) / (max - min)) * 100}%` }) as CSSProperties;

  return (
    <div className="worth">
      <div className="worth-in">
        <label className="slide">
          <span>One client pays you <b>{inr(values[v])}</b></span>
          <input type="range" min={0} max={values.length - 1} value={v} style={fill(v, 0, values.length - 1)} aria-valuetext={inr(values[v])} onChange={(e) => setV(+e.target.value)} />
        </label>
        <label className="slide">
          <span>New clients you want each month <b>{n}</b></span>
          <input type="range" min={1} max={10} value={n} style={fill(n, 1, 10)} onChange={(e) => setN(+e.target.value)} />
        </label>
      </div>
      <div className="worth-out on-dark grain">
        <div aria-hidden className="notes">
          {Array.from({ length: NOTES }, (_, i) => <i key={i} data-in={i < notes} style={{ "--i": i, "--r": `${[-5, 4, -2, 6, -7, 2, -4, 5, -1, 3, -6, 4][i]}deg` } as CSSProperties}>₹</i>)}
        </div>
        <p>That&rsquo;s worth</p>
        <output aria-label={inr(year)}>{inr(shown)}</output>
        <p>a year to your business.</p>
        <ButtonLink href={links.call} {...ext} variant="inverse" size="lg" className="mt-7">Plan how to get there <Arrow /></ButtonLink>
        <small>This is your own maths and not a promise from us.</small>
      </div>
    </div>
  );
}
