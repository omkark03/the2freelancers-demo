import type { ReactNode } from "react";

/* The line only joins the two real counts. Both cards share the same curve. */
const curve = "M0 214 C 150 206, 250 188, 330 132 S 470 34, 600 22";
/* Points on that curve, in % of the plot, where people join */
const joins = [[13, 85, "A"], [28, 78, "S"], [43, 66, "R"], [57, 46, "M"], [71, 25, "K"], [85, 12, "D"]] as const;

export function GrowthCard({ tone, who, result, how, from, to, children }: {
  tone: "blue" | "crimson"; who: string; result: string; how: string; from: string; to: string; children?: ReactNode;
}) {
  return (
    <article className={`growth growth-${tone} grain on-dark tilt`} data-anim="growth">
      <div className="growth-copy">
        <p className="growth-who">{who}</p>
        <h3>{result}</h3>
        <p>{how}</p>
      </div>
      <div className="growth-plot">
        <svg viewBox="0 0 600 240" preserveAspectRatio="none" aria-hidden>
          <defs>
            <linearGradient id={`area-${tone}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#fff" stopOpacity=".42" /><stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <g className="growth-area"><path d={`${curve} V240 H0Z`} fill={`url(#area-${tone})`} /></g>
          <path className="growth-line glow" d={curve} pathLength={1} />
          <path className="growth-line" d={curve} pathLength={1} />
        </svg>
        {joins.map(([x, y, n], i) => (
          <i aria-hidden key={n} className="join" style={{ left: `${x}%`, top: `${y}%`, ["--i" as string]: i }}>{n}</i>
        ))}
        <span aria-hidden className="growth-end" />
      </div>
      <dl>
        <div><dt>LinkedIn followers before</dt><dd>{from}</dd></div>
        <div><dt>After</dt><dd data-count="">{to}</dd></div>
      </dl>
      {children}
    </article>
  );
}
