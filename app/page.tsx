import type { CSSProperties } from "react";
import Image from "next/image";
import { LinkedinLogo } from "@phosphor-icons/react/dist/ssr";
import { LeadCheck } from "@/components/sections/LeadCheck";
import { Process } from "@/components/sections/Process";
import { Arrow } from "@/components/ui/Arrow";
import { ButtonLink } from "@/components/ui/Button";
import { SectionDivider } from "@/components/ui/SectionDivider";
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
      <section className="pt-3">
        <div className="container-wide">
          <div className="on-dark glow-spot relative isolate overflow-hidden rounded-xl bg-brand-deep text-white">
            <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(60%_70%_at_75%_100%,rgb(11_94_147/0.75),transparent_70%),radial-gradient(45%_50%_at_10%_0%,rgb(11_94_147/0.35),transparent_70%)]" />
            <div className="relative z-10 grid items-end gap-x-6 px-5 pt-14 sm:px-10 lg:min-h-[min(640px,calc(100svh-110px))] lg:grid-cols-[1.12fr_1fr] lg:pl-[clamp(40px,5vw,84px)] lg:pr-6 lg:pt-10">
              <div className="lg:self-center lg:pb-14">
                <h1 className="font-display text-[clamp(1.85rem,8.3vw,3.6rem)] font-semibold leading-[1.05] tracking-[-0.035em] lg:text-[clamp(2.7rem,4.15vw,4rem)]">
                  <span className="block">Likes don&rsquo;t</span>
                  <span className="block">pay invoices.</span>
                  <span className="block whitespace-nowrap"><T>{"{{Conversations do.}}"}</T></span>
                </h1>
                <p className="mt-6 max-w-[34rem] text-lead text-white/80">
                  We bring qualified leads to your LinkedIn inbox within 90 days. Profile, posts, design and outreach:
                  we handle all of it, and you take the calls.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <ButtonLink href={links.call} {...ext} variant="inverse" size="lg">Book a free 30-minute call <Arrow /></ButtonLink>
                  <a href="#check" className="inline-flex min-h-14 items-center justify-center rounded-full border border-white/25 px-7 font-semibold transition-colors hover:border-white/60 hover:bg-white/10">
                    Find your lead leak
                  </a>
                </div>
                <p className="mt-6 max-w-[34rem] text-small text-white/70">For founders, coaches and sales teams who&rsquo;d rather be talking to clients.</p>
              </div>
              <div className="duo">
                <Image className="duo-r" src="/ravinder.webp" alt="Ravinder Ahlawat" width={730} height={730} sizes="460px" priority />
                <Image className="duo-s" src="/sakshi.webp" alt="Sakshi Negi" width={730} height={730} sizes="400px" priority />
                <p className="duo-names"><span>Ravinder Ahlawat</span><span>Sakshi Negi</span></p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Results in numbers" className="py-[var(--section)]">
        <dl className="container-site grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
          {proof.map(([n, t], i) => (
            <div key={n} data-anim="fade" style={delay(i * 80)} className="flex flex-col-reverse justify-end border-l border-line pl-5">
              <dt className="mt-1.5 max-w-[17em] text-small text-ink-2">{t}</dt>
              <dd {...(n.includes("/") ? {} : { "data-count": "" })} className="font-display text-[clamp(1.7rem,3.2vw,2.75rem)] font-semibold leading-none tracking-[-0.03em]">{n}</dd>
            </div>
          ))}
        </dl>
      </section>

      <Process />

      <section id="results" className="py-[var(--section)]">
        <div className="container-site">
          <SectionHeading strong="Growth you can {{measure.}}" quiet="What two clients got out of it." />
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {cases.map((c, i) => (
              <article key={c.who} data-anim="fade" style={delay(i * 100)} className="glow-card rounded-lg border border-line bg-surface p-6 shadow-sm sm:p-9">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-text">{c.who}</p>
                <h3 className="mt-3 font-display text-[clamp(1.35rem,2.1vw,1.8rem)] font-semibold leading-tight tracking-[-0.02em]">{c.result}</h3>
                <div className="mb-6 mt-8">
                  <p className="mb-2.5 text-small text-ink-2">LinkedIn followers</p>
                  <div className="bar"><span>Before</span><div><i className="b0" style={{ "--v": c.from / c.to } as CSSProperties} /><b>{c.from.toLocaleString("en-US")}</b></div></div>
                  <div className="bar"><span>After</span><div><i className="b1" style={{ "--v": 1 } as CSSProperties} /><b>{c.toLabel}</b></div></div>
                </div>
                <p className="text-body text-ink-2">{c.how}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="real-estate" className="py-[var(--section)]">
        <div className="container-wide">
          <div className="on-dark glow-spot relative isolate overflow-hidden rounded-xl bg-brand text-white">
            <div aria-hidden className="absolute -right-24 -top-24 -z-10 size-96 rounded-full bg-accent opacity-60 blur-[90px]" />
            <div className="relative z-10 grid items-center gap-12 px-6 py-14 sm:px-12 lg:grid-cols-[1.15fr_1fr] lg:gap-20 lg:px-[clamp(40px,5vw,84px)] lg:py-20">
              <div>
                <h2 data-anim="rise" className="font-display text-h2 font-semibold">
                  <span className="block">In real estate?</span>
                  <span className="block"><T>{"We bring {{buyers.}}"}</T></span>
                </h2>
                <p className="mt-5 max-w-lg text-lead text-white/80">
                  Property needs a different funnel, so we use Meta Ads. We plan the campaign, run the ads and keep the
                  cost of every lead under control.
                </p>
                <ButtonLink href={links.call} {...ext} variant="inverse" className="mt-8">Talk about property leads <Arrow /></ButtonLink>
              </div>
              <dl className="grid grid-cols-2 gap-x-8">
                {[["1,000+", "leads generated"], ["₹300", "or less for each lead"], ["9%", "came for a site visit"], ["1.44%", "converted"]].map(([n, t]) => (
                  <div key={n} className="flex flex-col-reverse justify-end border-t border-white/20 py-6">
                    <dt className="mt-2 text-small text-white/75">{t}</dt>
                    <dd data-count="" className="font-display text-[clamp(1.8rem,3.5vw,3.1rem)] font-semibold leading-none tracking-[-0.03em]">{n}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section id="check" className="py-[var(--section)]">
        <div className="container-site grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
          <SectionHeading strong="Find your {{lead leak.}}" quiet="Four quick questions." intro="Answer them and we’ll show you what to fix first. No email needed." />
          <LeadCheck />
        </div>
      </section>

      <SectionDivider />

      <section id="us" className="py-[var(--section)]">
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

      <SectionDivider />

      <section id="faq" className="py-[var(--section)]">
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

      <SectionDivider />
    </>
  );
}
