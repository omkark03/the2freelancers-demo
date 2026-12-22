import type { CSSProperties } from "react";

const names = ["Profile", "Content", "Outreach", "Follow-up"];
/* half-width of the funnel at each edge */
const edge = [190, 156, 122, 88, 54];
const H = 74, GAP = 8, CX = 220;

/** Four layers, one per question. A "No" cracks the layer and leads start leaking out of its side. */
export function Funnel({ answers }: { answers: boolean[] }) {
  return (
    <svg className="funnel" viewBox="0 0 440 440" aria-hidden>
      <defs>
        <linearGradient id="f-blue" x1="0" x2="1"><stop offset="0" stopColor="#2b86ba" /><stop offset=".5" stopColor="#17699b" /><stop offset="1" stopColor="#0f5a87" /></linearGradient>
        <linearGradient id="f-win" x1="0" x2="1"><stop offset="0" stopColor="#b9283f" /><stop offset=".5" stopColor="#a8182d" /><stop offset="1" stopColor="#8d1225" /></linearGradient>
        <radialGradient id="f-ball" cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#8fd0f2" /></radialGradient>
      </defs>
      <ellipse cx={CX} cy="30" rx="190" ry="20" fill="#0b4366" />
      {names.map((name, i) => {
        const y = 30 + i * (H + GAP), a = edge[i], b = edge[i + 1], state = answers[i];
        const side = i % 2 ? 1 : -1;
        return (
          <g key={name} className={`layer-f ${state === false ? "leak" : ""} ${answers.length === i ? "now" : ""} ${state === undefined && answers.length !== i ? "later" : ""}`}>
            <path d={`M${CX - a} ${y} Q${CX} ${y + 24} ${CX + a} ${y} L${CX + b} ${y + H} Q${CX} ${y + H + 20} ${CX - b} ${y + H}Z`} fill={state === false ? "url(#f-win)" : "url(#f-blue)"} />
            <path d={`M${CX - a} ${y} Q${CX} ${y + 24} ${CX + a} ${y}`} fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="2" />
            {state === false && (
              <>
                <path d={`M${CX + side * (a + b) / 2} ${y + 26} l${-side * 16} 9 l${side * 9} 8 l${-side * 15} 11`} fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                {[0, 1, 2].map((k) => <circle key={k} className="drop" style={{ "--k": k, "--s": side } as CSSProperties} cx={CX + side * ((a + b) / 2 + 4)} cy={y + 38} r="8" fill="url(#f-ball)" stroke="#2784bb" strokeOpacity=".5" />)}
              </>
            )}
            <text x={CX} y={y + 51} textAnchor="middle">{name}</text>
          </g>
        );
      })}
      {[0, 1, 2, 3, 4].map((k) => <circle key={k} className="fall" style={{ "--k": k } as CSSProperties} cx={CX + [-90, 40, -30, 95, 5][k]} cy="8" r="9" fill="url(#f-ball)" stroke="#2784bb" strokeOpacity=".4" />)}
      <g className="won-ball"><circle cx={CX} cy="394" r="13" fill="url(#f-win)" /><path d={`M${CX - 5} 394l3.5 3.5 7-7`} fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></g>
      <text className="funnel-end" x={CX} y="430" textAnchor="middle">Client calls</text>
    </svg>
  );
}
