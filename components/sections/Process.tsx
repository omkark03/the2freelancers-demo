"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";

type Stage = { name: string; title: string; text: string; gets: string[]; art: ReactNode };

const stages: Stage[] = [
  {
    name: "Free call",
    title: "We start with a free call",
    text: "Tell us what you sell and who buys it. We look at how LinkedIn is working for you today and where the leads should come from.",
    gets: ["30 minutes on video", "A clear plan to start from"],
    art: (
      <div className="card art-call">
        <div className="faces">
          <span><Image src="/ravinder.webp" alt="" width={120} height={120} /></span>
          <span><Image src="/sakshi.webp" alt="" width={120} height={120} /></span>
        </div>
        <strong>Discovery call</strong>
        <p>30 minutes, video, free</p>
        <ul>
          <li>What you sell</li>
          <li>Who buys it</li>
          <li>Where leads get stuck</li>
        </ul>
      </div>
    ),
  },
  {
    name: "Questionnaire",
    title: "You answer the questionnaire everyone hates",
    text: "It has almost 40 questions. Clients complain at the start, then tell us it helped them work out their own positioning.",
    gets: ["Your positioning", "Your ideal client", "The problems worth talking about"],
    art: (
      <div className="card art-form">
        {["What are you really selling?", "Who is your ideal client?", "What problem keeps them up at night?"].map((q, i) => (
          <div key={q}>
            <strong>{q}</strong>
            <i style={{ width: ["82%", "64%", "38%"][i], ["--i" as string]: i }} />
          </div>
        ))}
        <p>&ldquo;Ravinder, I hate this. Why are you doing this to me?&rdquo;</p>
        <small>What most clients say at the start</small>
      </div>
    ),
  },
  {
    name: "Profile",
    title: "We rebuild your profile",
    text: "People check your profile before they answer you. We rewrite it so a stranger knows who you help within seconds.",
    gets: ["New headline and about section", "Banner and visuals", "A clear next step for visitors"],
    art: (
      <div className="card art-profile">
        <div className="was"><small>Before</small><strong>Founder | Entrepreneur | Dreamer</strong></div>
        <div className="now"><small>After</small><strong>I help dental clinics fill empty slots in 60 days</strong></div>
      </div>
    ),
  },
  {
    name: "Content",
    title: "We post three times a week",
    text: "We write from your real work and design every visual. Three good posts beat fifteen rushed ones.",
    gets: ["Three posts a week, written for you", "Designs that match your brand"],
    art: (
      <div className="card art-week">
        {[
          ["Mon", "The client who said no"],
          ["Tue", ""],
          ["Wed", "How we fixed a slow month"],
          ["Thu", ""],
          ["Fri", "What buyers ask us first"],
        ].map(([d, t], i) => (
          <div key={d} className={t ? "on" : undefined} style={{ ["--i" as string]: i }}><small>{d}</small><strong>{t || "No post"}</strong></div>
        ))}
      </div>
    ),
  },
  {
    name: "Outreach",
    title: "We start the conversations",
    text: "We find the decision-makers who match your ideal client, connect, open the chat and follow up.",
    gets: ["The right people, not everyone", "Messages that sound like you", "Follow-ups that don’t get forgotten"],
    art: (
      <div className="card art-chat">
        <p className="out">Hi Priya, saw you&rsquo;re opening a second clinic. Happy to share what filled our first one.</p>
        <p className="in">I read your post about that on Wednesday! Are you free on Thursday?</p>
      </div>
    ),
  },
  {
    name: "Client call",
    title: "You talk to a qualified lead",
    text: "The lead lands in your inbox already knowing what you do. You take the call. We keep the next ones coming.",
    gets: ["Qualified leads in your inbox", "More of what works, less of what doesn’t"],
    art: (
      <div className="card art-event">
        <small>Thursday</small>
        <strong>Call with Priya</strong>
        <p>4:00 to 4:30 pm</p>
        <span>Booked</span>
      </div>
    ),
  },
];

export function Process() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const el = root.current;
      if (!el) return;
      const box = el.getBoundingClientRect();
      const run = box.height - window.innerHeight;
      const p = run > 0 ? Math.min(1, Math.max(0, -box.top / run)) : 0;
      el.style.setProperty("--fill", String(Math.min(1, (p * stages.length) / (stages.length - 1))));
      setActive(Math.min(stages.length - 1, Math.floor(p * stages.length)));
    };
    const queue = () => { frame ||= requestAnimationFrame(measure); };
    measure();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, []);

  const go = (i: number) => {
    const el = root.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const target = top + ((i + 0.4) / stages.length) * (el.offsetHeight - window.innerHeight);
    if (window.__lenis) window.__lenis.scrollTo(target);
    else window.scrollTo({ top: target });
  };

  return (
    <section className="how" id="how" ref={root}>
      <div className="how-stick">
        <div className="container-site">
          <div className="how-head">
            <SectionHeading strong="From first call" quiet="to [[client call]] in 90 days." />
            <p data-anim="fade" className="text-lead text-ink-2">One system, built in order. Every step makes the next one work better.</p>
          </div>

          <ol className="rail">
            {stages.map((s, i) => (
              <li key={s.name} className={i <= active ? "done" : undefined}>
                <button type="button" onClick={() => go(i)} aria-current={i === active ? "step" : undefined}>
                  <span className="node">
                    {i === stages.length - 1 ? (
                      <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="m3 8.5 3.2 3.2L13 5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    ) : `0${i + 1}`}
                  </span>
                  {s.name}
                </button>
              </li>
            ))}
          </ol>

          <div className="stages">
            {stages.map((s, i) => (
              <article key={s.name} data-on={i === active}>
                <div className="stage-copy">
                  <p className="mono">{i === stages.length - 1 ? "Result" : `Step 0${i + 1}`}</p>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <ul className="ticks">{s.gets.map((g) => <li key={g}>{g}</li>)}</ul>
                </div>
                <div className="stage-art">{s.art}</div>
              </article>
            ))}
          </div>
          <p className="fine">Names, posts and messages shown here are examples.</p>
        </div>
      </div>
    </section>
  );
}
