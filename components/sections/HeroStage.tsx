"use client";

import Image from "next/image";
import { LinkedinLogo } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
import { Avatar } from "@/components/ui/Avatar";

const leads = [
  {
    name: "Priya", role: "Dental clinic owner", when: "Thursday, 4:00 pm",
    out: "Hi Priya, saw you’re opening a second clinic. Happy to share what filled our first one.",
    in: "I read your post about that! Are you free on Thursday?",
  },
  {
    name: "Arjun", role: "Physio clinic owner", when: "Friday, 11:30 am",
    out: "Hi Arjun, your post about no-shows was spot on. How are you handling them now?",
    in: "Badly, honestly. Can you show me what you’d do?",
  },
  {
    name: "Neha", role: "Skin clinic owner", when: "Monday, 6:00 pm",
    out: "Hi Neha, following up on my note from last week. Still worth a chat?",
    in: "Glad you did, it slipped my mind. Yes, let’s talk.",
  },
];

/* Steps of one conversation: 0 message sent, 1 typing, 2 reply, 3 call booked */
const wait = [1100, 1500, 1700, 2600];
const BOOKED = 3;

/** Hero visual: a blue disc, the founders, and an example inbox that plays by itself. */
export function HeroStage() {
  const root = useRef<HTMLDivElement>(null);
  const [{ lead, step }, setAt] = useState({ lead: 0, step: 0 });
  const [playing, setPlaying] = useState(true);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(el);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPlaying(false);
      setAt({ lead: leads.length - 1, step: BOOKED });
      return () => io.disconnect();
    }
    // Layers follow the mouse at different depths. The CSS reads --px and --py (-1 to 1).
    const hero = el.closest<HTMLElement>(".hero");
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
      if (e.pointerType !== "mouse") return;
      aim((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1);
    };
    const leave = () => aim(0, 0);
    hero?.addEventListener("pointermove", move);
    hero?.addEventListener("pointerleave", leave);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      hero?.removeEventListener("pointermove", move);
      hero?.removeEventListener("pointerleave", leave);
    };
  }, []);

  useEffect(() => {
    if (!playing || !visible) return;
    const last = lead === leads.length - 1 && step === BOOKED;
    const t = setTimeout(
      () => setAt(step < BOOKED ? { lead, step: step + 1 } : { lead: (lead + 1) % leads.length, step: 0 }),
      last ? 4500 : wait[step],
    );
    return () => clearTimeout(t);
  }, [lead, step, playing, visible]);

  const now = leads[lead];
  const booked = lead + (step === BOOKED ? 1 : 0);

  return (
    <div className="stage" ref={root}>
      <div aria-hidden className="layer orb-layer">
        <div className="orb" />
      </div>

      <div className="layer duo-layer">
        <Image className="duo-r" src="/ravinder.webp" alt="Ravinder Ahlawat" width={730} height={730} sizes="(min-width: 1000px) 560px, 80vw" priority />
        <Image className="duo-s" src="/sakshi.webp" alt="Sakshi Negi" width={730} height={730} sizes="(min-width: 1000px) 460px, 70vw" priority />
      </div>

      <div aria-hidden className="layer float-layer">
        <p className="float float-1" key={`a${lead}`}>
          <span className="face"><Avatar name={now.name} /><LinkedinLogo weight="fill" /></span>
          <span><b>{now.name}</b> accepted<br />your invitation<small>2m ago</small></span>
        </p>
        {step >= 2 && (
          <p className="float float-2" key={`r${lead}`}>
            <span className="face"><Avatar name={now.name} /><LinkedinLogo weight="fill" /></span>
            <span><b>{now.name}</b> sent<br />you a message<small>Just now</small></span>
          </p>
        )}
      </div>

      <div className="layer inbox-layer">
        <div className="inbox" role="group" aria-label="Example of an inbox we run">
          <div className="inbox-top">
            <p><b>Your LinkedIn inbox</b><small>Run by Ravinder and Sakshi</small></p>
            <span className="inbox-count"><b key={booked}>{booked}</b> booked</span>
          </div>
          <div className="inbox-body">
            <ul className="inbox-list">
              {leads.map((l, i) => (
                <li key={l.name}>
                  <button type="button" aria-pressed={i === lead} onClick={() => setAt({ lead: i, step: playing ? 0 : BOOKED })}>
                    <span className="who" aria-hidden>{l.name[0]}</span>
                    <span className="meta"><b>{l.name}</b><small>{l.role}</small></span>
                    {i < booked && (
                      <svg viewBox="0 0 16 16" className="tick" role="img" aria-label="Call booked"><path d="m3.5 8.5 3 3L12.5 5" /></svg>
                    )}
                  </button>
                </li>
              ))}
            </ul>
            <div className="inbox-chat" key={now.name}>
              <p className="msg out">{now.out}</p>
              {step === 1 && <p className="msg in typing" aria-label={`${now.name} is typing`}><i /><i /><i /></p>}
              {step >= 2 && <p className="msg in">{now.in}</p>}
            </div>
          </div>
          <div className="inbox-foot">
            <span>Example conversations</span>
            <button type="button" onClick={() => setPlaying((p) => !p)}>{playing ? "Pause" : "Play"}</button>
          </div>
        </div>
        {step === BOOKED && (
          <div className="inbox-booked" key={`b${lead}`}>
            <span className="burst" aria-hidden>{Array.from({ length: 10 }, (_, i) => <i key={i} style={{ ["--a" as string]: `${i * 36}deg` }} />)}</span>
            <svg viewBox="0 0 16 16" aria-hidden><path d="m3.5 8.5 3 3L12.5 5" /></svg>
            <p><b>Call with {now.name}</b><small>{now.when}</small></p>
          </div>
        )}
      </div>
    </div>
  );
}
