"use client";

import { useState, type CSSProperties } from "react";
import { Arrow } from "@/components/ui/Arrow";
import { ButtonLink } from "@/components/ui/Button";
import { ext, links } from "@/content/site";

const values = [10000, 25000, 50000, 75000, 100000, 150000, 200000, 300000, 500000, 1000000];
const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/** The visitor's own numbers, multiplied. No claims about what we would deliver. */
export function ClientValue() {
  const [v, setV] = useState(3);
  const [n, setN] = useState(2);
  const year = values[v] * n * 12;
  const fill = (x: number, min: number, max: number) => ({ "--p": `${((x - min) / (max - min)) * 100}%` }) as CSSProperties;

  return (
    <div className="grid overflow-hidden rounded-xl border border-line bg-surface lg:grid-cols-[1.05fr_1fr]">
      <div className="grid content-center gap-10 p-6 sm:p-10 lg:p-14">
        <label className="slide">
          <span>One client pays you <b>{inr(values[v])}</b></span>
          <input type="range" min={0} max={values.length - 1} value={v} style={fill(v, 0, values.length - 1)} aria-valuetext={inr(values[v])} onChange={(e) => setV(+e.target.value)} />
        </label>
        <label className="slide">
          <span>New clients you want each month <b>{n}</b></span>
          <input type="range" min={1} max={10} value={n} style={fill(n, 1, 10)} onChange={(e) => setN(+e.target.value)} />
        </label>
      </div>
      <div className="on-dark flex flex-col justify-center bg-win p-6 text-white sm:p-10 lg:p-14">
        <p className="text-lead text-white/90">That&rsquo;s worth</p>
        <output className="mt-1 block font-display text-[clamp(2.1rem,4.6vw,4rem)] font-semibold leading-none tracking-[-0.04em]">{inr(year)}</output>
        <p className="mt-3 text-lead text-white/90">a year to your business.</p>
        <div className="mt-8"><ButtonLink href={links.call} {...ext} variant="inverse" size="lg">Plan how to get there <Arrow /></ButtonLink></div>
        <p className="mt-5 text-small text-white/80">This is your own maths and not a promise from us.</p>
      </div>
    </div>
  );
}
