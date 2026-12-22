import type { ReactNode } from "react";

const marks = {
  under: { box: "0 0 300 24", d: "M4 15C58 7 128 4 296 8C214 9 132 13 74 20" },
  strike: { box: "0 0 300 40", d: "M4 25C70 15 160 12 296 14C190 18 110 23 34 33" },
  circle: { box: "0 0 300 120", d: "M196 9C104-3 10 20 7 62C4 104 98 116 170 112C248 108 296 86 292 54C288 22 210 6 118 14" },
};

/** A mark drawn over words with a pen. It draws itself once when its heading comes into view. */
export function Pen({ mark, children }: { mark: keyof typeof marks; children: ReactNode }) {
  return (
    <span className={`pen pen-${mark}`}>
      {children}
      <svg aria-hidden viewBox={marks[mark].box} preserveAspectRatio="none"><path pathLength={1} d={marks[mark].d} /></svg>
    </span>
  );
}
