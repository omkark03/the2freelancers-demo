import type { CSSProperties } from "react";
import Image from "next/image";
import { LinkedinLogo } from "@phosphor-icons/react/dist/ssr";
import { ClientValue } from "@/components/sections/ClientValue";
import { HeroInbox } from "@/components/sections/HeroInbox";
import { LeadCheck } from "@/components/sections/LeadCheck";
import { Process } from "@/components/sections/Process";
import { Arrow } from "@/components/ui/Arrow";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { T } from "@/components/ui/T";
import { ext, links } from "@/content/site";

const proof = [
  ["12,000+", "followers for an entrepreneur who started at 4,200"],
  ["2x", "conversions for the same client"],
  ["1,000+", "real estate leads from Meta Ads"],
  ["5 / 5", "on Topmate, from 5 ratings"],
];

const cases = [
  {
    who: "Woman entrepreneur",
    result: "Conversions doubled",
    from: 4200, to: 12000, toLabel: "12,000+",
    how: "Better writing, better design and a clear content plan.",
  },
  {
    who: "Luxury jewellery brand",
    result: "Over 5x the audience in a year",
    from: 1200, to: 6700, toLabel: "6,700",
    how: "Consistent posts and thoughtful design, week after week.",
  },
];

const reviews = [
  ["Talking and discussing about my vision get me more clarity on what, how and from where to begin. Kudos to you!", "Topmate review, December 2025"],
  ["Ravinder has very good knowledge about how to write content and also good listener", "Seema, February 2026"],
  ["The VC was great, Amazing Founders & Friendly nature that’s what I liked....", "Ritwik, October 2025"],
];

const faqs = [
  ["Will you promise me 100 leads in 30 days?", "No. Some months are slow and some campaigns flop. When something isn’t working we change it, and when something is, we do more of it. That is what the 90 days are for."],
  ["How much of my time does it take?", "The questionnaire is the big one. Some clients finish it in a day and some take a week. After that we write, design and run the outreach, and you take the calls."],
  ["Why only three posts a week?", "If your ideal client sees three posts a day from you, they’ll assume you spent ten minutes on each. Posts published too close together also compete with each other for reach."],
  ["Can’t AI write my posts?", "We use AI for research and first drafts. It can’t know how you handled the client who said no last week. That story is what builds trust, so we get it from you."],
  ["Is this social media management?", "No. The posts are there to make the outreach work. We agree the scope on day one, so the time goes into prospects and conversations."],
];

const founders = [
  {
    name: "Ravinder Ahlawat", first: "Ravinder", img: "/ravinder.webp", href: links.ravinder,
    text: "Left everything three years ago to start over, and built this business from there. Wrote the questionnaire, and will tell you straight when something flops.",
  },
  {
    name: "Sakshi Negi", first: "Sakshi", img: "/sakshi.webp", href: links.sakshi,
    text: "Knew in college that a 9 to 5 wasn’t the plan. Believes LinkedIn is a database of decision-makers and not a billboard, and once closed a client from the mountains.",
  },
];

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

export default function Page() {
  return (
    <>
      <section className="hero">
        <i aria-hidden className="disc disc-1" />
        <i aria-hidden className="disc disc-2" />
        <i aria-hidden className="disc disc-3" />
        <div className="container-site hero-grid">
          <div>
            <h1>
              <span>Likes don&rsquo;t</span>
              <span>pay invoices.</span>
              <span><em className="chip not-italic">Conversations</em> do.</span>
            </h1>
            <p className="mt-6 max-w-[33rem] text-[clamp(1.1rem,1.4vw,1.25rem)] leading-relaxed text-ink-2">
              Get qualified leads in your LinkedIn inbox within 90 days. We handle the profile, posts and outreach.
              You take the calls.
            </p>
            <div className="mt-8 flex flex-col gap-3 whitespace-nowrap sm:flex-row sm:flex-wrap">
              <ButtonLink href={links.call} {...ext} size="lg">Book a free 30-minute call <Arrow /></ButtonLink>
              <ButtonLink href="#check" variant="secondary" size="lg">Find your lead leak</ButtonLink>
            </div>
            <div className="hero-faces">
              <span aria-hidden>
                <i><Image src="/ravinder.webp" alt="" width={120} height={120} priority /></i>
                <i><Image src="/sakshi.webp" alt="" width={120} height={120} priority /></i>
              </span>
              <p><b>You talk to Ravinder and Sakshi.</b><br />Rated 5/5 on Topmate, with 25 bookings.</p>
            </div>
          </div>
          <HeroInbox />
        </div>
      </section>

      <section aria-label="Results in numbers" className="on-dark bg-brand-deep text-white">
        <dl className="container-site grid grid-cols-2 gap-x-6 gap-y-9 py-10 lg:grid-cols-4 lg:py-11">
          {proof.map(([n, t]) => (
            <div key={n} className="flex flex-col-reverse justify-end">
              <dt className="mt-2 max-w-[17em] text-small text-white/85">{t}</dt>
              <dd {...(n.includes("/") ? {} : { "data-count": "" })} className="font-display text-[clamp(1.8rem,3.3vw,2.9rem)] font-semibold leading-none tracking-[-0.03em]">{n}</dd>
            </div>
          ))}
        </dl>
      </section>

      <Process />

      <section id="results" className="pb-[calc(var(--section)*1.7)] pt-[var(--section)]">
        <div className="container-site">
          <SectionHeading strong="Growth you can {{measure.}}" quiet="What two clients got out of it." />
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {cases.map((c, i) => (
              <article key={c.who} data-anim="fade" style={delay(i * 100)} className={`flex flex-col rounded-xl p-6 sm:p-10 ${i ? "bg-bg-alt" : "on-dark bg-brand text-white"}`}>
                <p className={i ? "text-ink-2" : "text-white/90"}>{c.who}</p>
                <h3 className="mt-2 font-display text-[clamp(1.6rem,2.9vw,2.5rem)] font-semibold leading-[1.08] tracking-[-0.03em]">{c.result}</h3>
                <p className={`mb-9 mt-4 ${i ? "text-ink-2" : "text-white/90"}`}>{c.how}</p>
                <div className={`mt-auto ${i ? "text-accent" : ""}`}>
                  <div className="bar"><p className={i ? "text-ink" : ""}><span>LinkedIn followers before</span><b>{c.from.toLocaleString("en-US")}</b></p><i style={{ "--v": c.from / c.to } as CSSProperties} /></div>
                  <div className="bar"><p className={i ? "text-ink" : ""}><span>After</span><b data-count="">{c.toLabel}</b></p><i style={{ "--v": 1 } as CSSProperties} /></div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="worth" className="bg-bg-alt py-[calc(var(--section)*1.6)]">
        <div className="container-site">
          <SectionHeading strong="What is one [[client]] worth?" quiet="Move the sliders and see." />
          <div className="mt-10"><ClientValue /></div>
        </div>
      </section>

      <section id="real-estate" className="on-dark bg-brand text-white">
        <div className="container-site grid items-center gap-12 py-[calc(var(--section)*1.9)] lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <h2 data-anim="rise" className="font-display text-h2 font-semibold">
              <span className="block">In real estate?</span>
              <span className="block"><T>{"We bring {{buyers.}}"}</T></span>
            </h2>
            <p className="mt-5 max-w-lg text-lead text-white/90">
              Property needs a different funnel, so we use Meta Ads. We plan the campaign, run the ads and keep the
              cost of every lead under control.
            </p>
            <dl className="mt-8 flex gap-12">
              {[["1,000+", "leads generated"], ["₹300", "or less for each lead"]].map(([n, t]) => (
                <div key={n} className="flex flex-col-reverse justify-end">
                  <dt className="mt-2 text-small text-white/85">{t}</dt>
                  <dd data-count="" className="font-display text-[clamp(1.8rem,3.1vw,2.7rem)] font-semibold leading-none tracking-[-0.03em]">{n}</dd>
                </div>
              ))}
            </dl>
            <ButtonLink href={links.call} {...ext} variant="inverse" size="lg" className="mt-9">Talk about property leads <Arrow /></ButtonLink>
          </div>
          <div>
            <p className="mb-6 font-display text-h3 font-semibold">Out of every 100 leads</p>
            <div aria-hidden className="dots" data-anim="dots">
              {Array.from({ length: 100 }, (_, i) => <i key={i} className={i < 1 ? "c" : i < 9 ? "v" : undefined} style={{ "--i": i } as CSSProperties} />)}
            </div>
            <ul className="mt-7 flex flex-wrap gap-x-9 gap-y-3 text-body">
              <li className="flex items-center gap-3"><i aria-hidden className="size-3.5 rounded-full bg-white" /><span><b>9</b> came for a site visit</span></li>
              <li className="flex items-center gap-3"><i aria-hidden className="size-3.5 rounded-full border-2 border-white bg-win" /><span><b>1.44</b> converted, on average</span></li>
            </ul>
          </div>
        </div>
      </section>

      <section id="check" className="py-[calc(var(--section)*1.7)]">
        <div className="container-site grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
          <SectionHeading strong="Find your {{lead leak.}}" quiet="Four quick questions." intro="Answer them and we’ll show you what to fix first. No email needed." />
          <LeadCheck />
        </div>
      </section>

      <section id="us" className="bg-bg-alt py-[calc(var(--section)*1.7)]">
        <div className="container-site">
          <SectionHeading strong="You work with {{the two of us.}}" quiet="Ravinder and Sakshi." />
          <div className="mt-12 grid gap-4 lg:grid-cols-2">
            {founders.map((f) => (
              <article key={f.name} className="glow-card grid rounded-lg border border-line bg-surface shadow-sm sm:grid-cols-[210px_1fr]">
                <div className="photo"><Image src={f.img} alt={f.name} width={730} height={730} sizes="320px" /></div>
                <div className="p-6 sm:p-7">
                  <h3 className="font-display text-h3 font-semibold">{f.name}</h3>
                  <p className="mt-2.5 text-body text-ink-2">{f.text}</p>
                  <a href={f.href} {...ext} className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold underline decoration-line decoration-2 underline-offset-4 hover:decoration-accent">
                    <LinkedinLogo aria-hidden className="size-5 text-ink-3" />{f.first} on LinkedIn
                  </a>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {reviews.map(([q, by], i) => (
              <figure key={by} data-anim="fade" style={delay(i * 80)} className="glow-card flex flex-col rounded-lg border border-line bg-surface p-6 shadow-sm">
                <svg viewBox="0 0 92 16" className="h-4 w-[92px] text-accent" role="img" aria-label="5 out of 5">
                  {[0, 1, 2, 3, 4].map((s) => <path key={s} transform={`translate(${s * 19})`} fill="currentColor" d="m8 .8 2.2 4.7 5 .7-3.6 3.6.9 5.2L8 12.5 3.5 15l.9-5.2L.8 6.2l5-.7z" />)}
                </svg>
                <blockquote className="mt-4 text-body">{q}</blockquote>
                <figcaption className="mt-auto pt-5 text-small text-ink-3">{by}</figcaption>
              </figure>
            ))}
          </div>
          <a href={links.topmate} {...ext} className="mt-7 inline-flex min-h-11 items-center gap-2 font-semibold underline decoration-line decoration-2 underline-offset-4 hover:decoration-accent">
            Read all reviews on Topmate <Arrow />
          </a>
        </div>
      </section>

      <section id="faq" className="py-[calc(var(--section)*1.7)]">
        <div className="container-site grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <SectionHeading strong="{{Fair questions,}}" quiet="straight answers." />
          <div className="divide-y divide-line border-y border-line">
            {faqs.map(([q, a]) => (
              <details key={q} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-[18px] font-semibold tracking-[-0.015em] transition-colors hover:text-accent-text [&::-webkit-details-marker]:hidden">
                  {q}
                  <span aria-hidden className="relative grid size-8 shrink-0 place-items-center rounded-full border border-line transition-colors group-hover:border-ink-3">
                    <span className="absolute h-px w-3 bg-current" />
                    <span className="absolute h-3 w-px bg-current transition-transform duration-200 group-open:rotate-90 group-open:scale-0" />
                  </span>
                </summary>
                <p className="max-w-2xl pb-6 text-body text-ink-2">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}
