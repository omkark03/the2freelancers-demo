import type { CSSProperties } from "react";

/* [columns, rows] per building: exactly 100 windows, one for each lead */
const blocks = [[2, 6], [3, 8], [2, 5], [4, 6], [2, 7], [2, 8]] as const;
const visits = new Set([4, 17, 29, 41, 53, 68, 77, 90]);
const converted = 62;
const W = 24, H = 28, GX = 14, GY = 17, PAD = 16, BASE = 452;

/** 100 windows at night: nine light up for site visits, one of them turns crimson for a conversion. */
export function Skyline() {
  let x = 0, n = 0;
  return (
    <div className="city" data-anim="city">
      <svg viewBox="0 0 744 470" role="img" aria-label="Out of 100 leads, 9 came for a site visit and 1.44 converted on average">
        <defs>
          <linearGradient id="block" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2f8fc6" /><stop offset="1" stopColor="#0a3f61" /></linearGradient>
          <linearGradient id="block-side" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity=".22" /><stop offset=".25" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#021a2b" stopOpacity=".45" /></linearGradient>
        </defs>
        {blocks.map(([cols, rows], b) => {
          const w = cols * W + (cols - 1) * GX + PAD * 2, h = rows * (H + GY) + 30, left = x, top = BASE - h;
          x += w + 12;
          return (
            <g key={b} className="block" style={{ "--b": b } as CSSProperties}>
              {b % 2 === 1 && <path d={`M${left + w / 2} ${top}v-26`} stroke="#5db4e2" strokeWidth="3" strokeLinecap="round" />}
              <rect x={left} y={top} width={w} height={h} rx="9" fill="url(#block)" />
              <rect x={left} y={top} width={w} height={h} rx="9" fill="url(#block-side)" />
              {Array.from({ length: cols * rows }, (_, k) => {
                const i = n++;
                const kind = i === converted ? "won" : visits.has(i) ? "visit" : "";
                return <rect key={k} className={`win ${kind}`} style={{ "--i": i } as CSSProperties} x={left + PAD + (k % cols) * (W + GX)} y={top + 18 + Math.floor(k / cols) * (H + GY)} width={W} height={H} rx="4" />;
              })}
            </g>
          );
        })}
        <path d={`M-40 ${BASE}h824`} stroke="#8fd3f7" strokeWidth="3" strokeLinecap="round" />
      </svg>
    </div>
  );
}
