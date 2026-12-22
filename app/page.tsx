import type { CSSProperties } from "react";
import Image from "next/image";
import { LinkedinLogo, ThumbsUp } from "@phosphor-icons/react/dist/ssr";
import { ClientValue } from "@/components/sections/ClientValue";
import { GrowthCard } from "@/components/sections/GrowthCard";
import { HeroStage } from "@/components/sections/HeroStage";
import { LeadCheck } from "@/components/sections/LeadCheck";
import { Process } from "@/components/sections/Process";
import { Reviews } from "@/components/sections/Reviews";
import { Skyline } from "@/components/sections/Skyline";
import { Arrow } from "@/components/ui/Arrow";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stars } from "@/components/ui/Stars";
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
    tone: "blue" as const, from: "4,200", to: "12,000+",
    how: "Better writing, better design and a clear content plan.",
  },
  {
    who: "Luxury jewellery brand",
    result: "Over 5x the audience in a year",
    tone: "crimson" as const, from: "1,200", to: "6,700",
    how: "Consistent posts and thoughtful design, week after week.",
  },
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
      <section className="hero grain">
        <div aria-hidden className="hero-light"><i /><i /><i /></div>
        <div className="container-site hero-grid">
          <div className="hero-copy">
            <h1>
              <span className="relative">
                Likes don&rsquo;t
                <span aria-hidden className="likes">{[0, 1, 2, 3].map((n) => <ThumbsUp key={n} weight="fill" />)}</span>
              </span>
              <span>pay invoices.</span>
              <span><em className="chip not-italic">Conversations</em> do.</span>
            </h1>
            <p className="hero-lead">
              Get qualified leads in your LinkedIn inbox within 90 days. We handle the profile, posts and outreach.
              You take the calls.
            </p>
            <div className="hero-cta">
              <ButtonLink href={links.call} {...ext} size="lg">Book a free 30-minute call <Arrow /></ButtonLink>
              <ButtonLink href="#check" variant="secondary" size="lg">Find your lead leak</ButtonLink>
            </div>
            <a href={links.topmate} {...ext} className="hero-rating"><Stars /> <span>Rated 5/5 on Topmate</span></a>
          </div>
          <HeroStage />
        </div>
      </section>

      <section aria-label="Results in numbers" className="container-site pb-[calc(var(--section)*1.2)] pt-[var(--section)]">
        <dl className="numbers grain on-dark" data-anim="fade">
          {proof.map(([n, t]) => (
            <div key={n}>
              <dt>{t}</dt>
              <dd {...(n.includes("/") ? {} : { "data-count": "" })}>{n}</dd>
            </div>
          ))}
        </dl>
      </section>

      <Process />

      <section id="results" className="results pb-[calc(var(--section)*1.7)] pt-[var(--section)]">
        <div className="container-site">
          <SectionHeading strong="Growth you can {{measure.}}" quiet="What two clients got out of it." wide />
          <div className="mt-16 grid gap-x-6 gap-y-12 lg:grid-cols-2">
            {cases.map((c) => <GrowthCard key={c.who} {...c} />)}
          </div>
          <p className="mt-6 text-small text-ink-3">Each line joins the count before and after. It doesn&rsquo;t show the months in between.</p>
        </div>
      </section>

      <section id="worth" className="worth-sec">
        <div className="container-site">
          <SectionHeading strong="What is one [[client]] worth?" quiet="Move the sliders and see." />
          <div className="mt-16"><ClientValue /></div>
        </div>
      </section>

      <section id="real-estate" className="night on-dark grain">
        <div aria-hidden className="night-sky"><i /><i /></div>
        <div className="container-site relative z-[4] grid items-center gap-12 py-[calc(var(--section)*2.1)] lg:grid-cols-[1fr_1.1fr] lg:gap-20">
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
            <Skyline />
            <ul className="city-key">
              <li><i aria-hidden /><span><b>9 in 100</b> leads came for a site visit</span></li>
              <li><i aria-hidden /><span><b>1.44 in 100</b> converted</span></li>
            </ul>
          </div>
        </div>
      </section>

      <section id="check" className="check-sec">
        <div className="container-site">
          <SectionHeading strong="Find your {{lead leak.}}" quiet="Four quick questions." intro="Answer them and watch where your funnel leaks. No email needed." />
          <LeadCheck />
        </div>
      </section>

      <section id="us" className="us-sec">
        <div className="container-site">
          <SectionHeading strong="You work with {{the two of us.}}" quiet="Ravinder and Sakshi." />
          <div className="mt-16 grid gap-x-6 gap-y-12 lg:grid-cols-2">
            {founders.map((f, i) => (
              <article key={f.name} data-anim="fade" style={delay(i * 120)} className={`founder founder-${i ? "crimson" : "blue"} on-dark grain tilt`}>
                <i aria-hidden className="founder-orb" />
                <Image src={f.img} alt={f.name} width={730} height={730} sizes="(min-width: 640px) 440px, 90vw" />
                <div className="founder-card">
                  <h3>{f.name}</h3>
                  <p>{f.text}</p>
                  <a href={f.href} {...ext}><LinkedinLogo aria-hidden weight="fill" className="size-5" />{f.first} on LinkedIn</a>
                </div>
              </article>
            ))}
          </div>
        </div>
        <Reviews />
      </section>

      <section id="faq" className="faq-sec">
        <div className="container-site grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <SectionHeading strong="{{Fair questions,}}" quiet="straight answers." />
          <div className="faq">
            {faqs.map(([q, a]) => (
              <details key={q} name="faq">
                <summary>{q}<i aria-hidden /></summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
