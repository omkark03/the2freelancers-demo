"use client";

import { useEffect, useRef, useState } from "react";
import { Duo } from "./Duo";

const LIKES = 2140;
/* When each line lands: likes, comments, the conversation, the total, the stamp */
const beats = [500, 1700, 2700, 3500, 4100];
const PAID = beats.length;

/** Hero visual: the founders, and an example invoice that likes can't pay. */
export function HeroStage() {
  const root = useRef<HTMLDivElement>(null);
  // The server sends the finished invoice, so it also reads right without JavaScript
  const [step, setStep] = useState(PAID);
  const [likes, setLikes] = useState(LIKES);
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setStep(0);
    const timers = beats.map((ms, i) => setTimeout(() => setStep(i + 1), ms));
    let frame = 0;
    const t0 = performance.now() + beats[0];
    const count = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - t0) / 1100));
      setLikes(Math.round(LIKES * (1 - Math.pow(1 - t, 3))));
      if (t < 1) frame = requestAnimationFrame(count);
    };
    frame = requestAnimationFrame(count);
    return () => { timers.forEach(clearTimeout); cancelAnimationFrame(frame); };
  }, [run]);

  // The founders and the paper follow the mouse a little. The CSS reads --px and --py (-1 to 1).
  useEffect(() => {
    const el = root.current;
    const hero = el?.closest<HTMLElement>(".hero");
    if (!el || !hero || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let x = 0, y = 0, tx = 0, ty = 0, frame = 0;
    const ease = () => {
      x += (tx - x) * 0.08;
      y += (ty - y) * 0.08;
      el.style.setProperty("--px", x.toFixed(4));
      el.style.setProperty("--py", y.toFixed(4));
      frame = Math.abs(tx - x) + Math.abs(ty - y) > 0.002 ? requestAnimationFrame(ease) : 0;
    };
    const aim = (nx: number, ny: number) => { tx = nx; ty = ny; frame ||= requestAnimationFrame(ease); };
    const move = (e: PointerEvent) => {
      if (e.pointerType === "mouse") aim((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1);
    };
    const leave = () => aim(0, 0);
    hero.addEventListener("pointermove", move);
    hero.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", leave);
    };
  }, []);

  const on = (n: number) => ({ "data-on": step >= n });

  return (
    <div className="stage" ref={root}>
      <Duo priority named />

      <div className="slip" role="group" aria-label="Example invoice">
        <div className="slip-paper">
          <p className="slip-top"><b>Invoice</b><span>90 days on LinkedIn</span></p>
          <table>
            <tbody>
              <tr {...on(1)}><td>{likes.toLocaleString("en-IN")} likes</td><td>₹0</td></tr>
              <tr {...on(2)}><td>86 comments saying &ldquo;Great post!&rdquo;</td><td>₹0</td></tr>
              <tr {...on(3)}><td>1 conversation with the right person</td><td>₹75,000</td></tr>
              <tr {...on(4)} className="slip-sum"><td>Total</td><td>₹75,000</td></tr>
            </tbody>
          </table>
          <p className="slip-foot">
            Example
            <button type="button" onClick={() => setRun((r) => r + 1)}>Play again</button>
          </p>
          <span aria-hidden className="stamp" {...on(PAID)}>Paid</span>
        </div>
      </div>
    </div>
  );
}
