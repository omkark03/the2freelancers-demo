"use client";

import Image from "next/image";
import { CalendarCheck, ChatCircleDots, ListChecks, Microphone, PencilSimpleLine, Phone, PhoneDisconnect, Question, TrendUp, UserCircle, VideoCamera, type Icon } from "@phosphor-icons/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";

type Stage = { name: string; title: string; text: string; gets: string[]; icon: Icon; art: ReactNode };

const stages: Stage[] = [
  {
    name: "Free call",
    icon: Phone,
    title: "We start with a free call",
    text: "Tell us what you sell and who buys it. We look at how LinkedIn is working for you today and where the leads should come from.",
    gets: ["30 minutes on video", "A clear plan to start from"],
    art: (
      <div className="card art-call">
        <div className="call-tiles">
          <span><Image src="/ravinder.webp" alt="" width={360} height={360} /><b>Ravinder</b></span>
          <span><Image src="/sakshi.webp" alt="" width={360} height={360} /><b>Sakshi</b></span>
          <span className="call-you"><i /><i /><i /><i /><i /><b>You</b></span>
        </div>
        <div className="call-bar"><p>Discovery call</p><Microphone weight="fill" /><VideoCamera weight="fill" /><PhoneDisconnect weight="fill" /></div>
      </div>
    ),
  },
  {
    name: "Questionnaire",
    icon: ListChecks,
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
    icon: UserCircle,
    title: "We rebuild your profile",
    text: "People check your profile before they answer you. We rewrite it so a stranger knows who you help within seconds.",
    gets: ["New headline and about section", "Banner and visuals", "A clear next step for visitors"],
    art: (
      <div className="card art-profile">
        <div className="pro-banner" />
        <div className="pro-face"><UserCircle weight="fill" /></div>
        <div className="pro-text">
          <small>Your headline before</small>
          <s>Founder | Entrepreneur | Dreamer</s>
          <small>After</small>
          <strong>I help dental clinics fill empty slots in 60 days</strong>
          <span>Book a call</span>
        </div>
      </div>
    ),
  },
  {
    name: "Content",
    icon: PencilSimpleLine,
    title: "We post three times a week",
    text: "We write from your real work and design every visual. Three good posts beat fifteen rushed ones.",
    gets: ["Three posts a week, written for you", "Designs that match your brand"],
    art: (
      <div className="art-week">
        {[["Mon", "The client who said no", ChatCircleDots], ["Wed", "How we fixed a slow month", TrendUp], ["Fri", "What buyers ask us first", Question]].map(([d, t, icon], i) => {
          const I = icon as Icon;
          return (
            <div key={d as string} className="post" style={{ ["--i" as string]: i }}>
              <small>{d as string}</small>
              <span><I weight="fill" /></span>
              <strong>{t as string}</strong>
              <em /><em />
            </div>
          );
        })}
      </div>
    ),
  },
  {
    name: "Outreach",
    icon: ChatCircleDots,
    title: "We start the conversations",
    text: "We find the decision-makers who match your ideal client, connect, open the chat and follow up.",
    gets: ["The right people, not everyone", "Messages that sound like you", "Follow-ups that don’t get forgotten"],
    art: (
      <div className="art-chat">
        <p className="msg out">Hi Priya, saw you&rsquo;re opening a second clinic. Happy to share what filled our first one.</p>
        <p className="msg in">I read your post about that on Wednesday!</p>
        <p className="msg in late">Are you free on Thursday?</p>
      </div>
    ),
  },
  {
    name: "Client call",
    icon: CalendarCheck,
    title: "You talk to a qualified lead",
    text: "The lead lands in your inbox already knowing what you do. You take the call. We keep the next ones coming.",
    gets: ["Qualified leads in your inbox", "More of what works, less of what doesn’t"],
    art: (
      <div className="art-win">
        <span aria-hidden className="confetti">{Array.from({ length: 26 }, (_, i) => <i key={i} style={{ ["--i" as string]: i, ["--x" as string]: `${((i * 37) % 100) - 50}`, ["--y" as string]: `${((i * 53) % 90) - 60}` }} />)}</span>
        <div className="card art-event">
          <CalendarCheck weight="fill" />
          <small>Thursday, 4:00 pm</small>
          <strong>Call with Priya</strong>
          <span>Booked</span>
        </div>
      </div>
    ),
  },
];

export function Process() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [entered, setEntered] = useState(0);

  useEffect(() => {
    let frame = 0;
    const last = stages.length - 1;
    const measure = () => {
      frame = 0;
      const el = root.current;
      if (!el) return;
      const box = el.getBoundingClientRect();
      const run = box.height - window.innerHeight;
      const at = (run > 0 ? Math.min(1, Math.max(0, -box.top / run)) : 0) * stages.length;
      // Each card rests for a while, then the next one slides up over it
      const step = Math.min(last, Math.floor(at));
      const t = Math.min(1, Math.max(0, (at - step - 0.5) / 0.5));
      const pos = Math.min(last, step + t * t * (3 - 2 * t));
      el.style.setProperty("--fill", String(pos / last));
      el.style.setProperty("--pos", pos.toFixed(4));
      setActive(Math.round(pos));
      setEntered((was) => Math.max(was, Math.ceil(pos - 0.02)));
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
    const target = top + ((i + 0.25) / stages.length) * (el.offsetHeight - window.innerHeight);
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
            <li aria-hidden className="comet" />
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
              <article key={s.name} data-on={i <= entered} style={{ ["--n" as string]: i }}>
                <div className="step-copy">
                  <div className="step-top"><span><s.icon weight="fill" aria-hidden /></span><p className="mono">{i === stages.length - 1 ? "Result" : `0${i + 1} / 05`}</p></div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <ul className="ticks">{s.gets.map((g) => <li key={g}>{g}</li>)}</ul>
                </div>
                <div className="step-art">{s.art}</div>
              </article>
            ))}
          </div>
          <p className="fine">Names, posts and messages shown here are examples.</p>
        </div>
      </div>
    </section>
  );
}
