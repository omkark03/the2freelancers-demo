"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const leads = [
  {
    name: "Priya", role: "Dental clinic owner", when: "Thursday, 4:00 pm",
    out: "Hi Priya, saw you’re opening a second clinic. Happy to share what filled our first one.",
    in: "I read your post about that on Wednesday! Are you free on Thursday?",
  },
  {
    name: "Arjun", role: "Physio clinic owner", when: "Friday, 11:30 am",
    out: "Hi Arjun, your post about no-shows was spot on. How are you handling them now?",
    in: "Badly, honestly. Can you show me what you’d do?",
  },
  {
    name: "Neha", role: "Skin clinic owner", when: "Monday, 6:00 pm",
    out: "Hi Neha, following up on my note from last week. Still worth a chat?",
    in: "Glad you followed up, it slipped my mind. Yes, let’s talk.",
  },
];

/* Steps of one conversation: 0 message sent, 1 typing, 2 reply, 3 call booked */
const wait = [1100, 1500, 1700, 2600];
const BOOKED = 3;

/** An example inbox that plays by itself: message, reply, call booked, next lead. */
export function HeroInbox() {
  const root = useRef<HTMLDivElement>(null);
  const [{ lead, step }, setAt] = useState({ lead: 0, step: 0 });
  const [playing, setPlaying] = useState(true);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPlaying(false);
      setAt({ lead: leads.length - 1, step: BOOKED });
    }
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    if (root.current) io.observe(root.current);
    return () => io.disconnect();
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
    <div className="inbox" ref={root} role="group" aria-label="Example of an inbox we run">
      <div className="inbox-top">
        <span className="inbox-faces" aria-hidden>
          <i><Image src="/ravinder.webp" alt="" width={96} height={96} /></i>
          <i><Image src="/sakshi.webp" alt="" width={96} height={96} /></i>
        </span>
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

      {step === BOOKED && (
        <div className="inbox-booked" key={`b${lead}`}>
          <svg viewBox="0 0 16 16" aria-hidden><path d="m3.5 8.5 3 3L12.5 5" /></svg>
          <p><b>Call with {now.name}</b><small>{now.when}</small></p>
        </div>
      )}

      <div className="inbox-foot">
        <span>Example conversations</span>
        <button type="button" onClick={() => setPlaying((p) => !p)}>{playing ? "Pause" : "Play"}</button>
      </div>
    </div>
  );
}
