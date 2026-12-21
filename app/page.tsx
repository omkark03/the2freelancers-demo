import Image from "next/image";
import { LeadCheck } from "./lead-check";
import { Process } from "./process";

const CALL = "https://topmate.io/the2freelancers/1697039";
const TOPMATE = "https://topmate.io/the2freelancers";
const RAVINDER = "https://www.linkedin.com/in/ravinder-ahlawat1/";
const SAKSHI = "https://www.linkedin.com/in/sakshi-negi-848b3225b/";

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

function Call({ children = "Book a free 30-minute call", light }: { children?: React.ReactNode; light?: boolean }) {
  return (
    <a className={light ? "btn btn-light" : "btn"} href={CALL} target="_blank" rel="noreferrer">
      {children}
    </a>
  );
}

export default function Page() {
  return (
    <>
      <header className="top">
        <div className="wrap">
          <a className="brand" href="#top" aria-label="The2Freelancers, home">
            <Image src="/logo.png" alt="" width={56} height={56} priority />
            <span>The2Freelancers</span>
          </a>
          <nav aria-label="Main">
            <a href="#how">How it works</a>
            <a href="#results">Results</a>
            <a href="#real-estate">Real estate</a>
            <a href="#us">About us</a>
          </nav>
          <Call>Book a free call</Call>
        </div>
      </header>

      <main id="top">
        <section className="hero wrap">
          <div>
            <h1>Likes don&rsquo;t pay invoices. <em>Conversations do.</em></h1>
            <p className="lead">
              We bring qualified leads to your LinkedIn inbox within 90 days. Profile, posts, design and outreach: we
              handle all of it, and you take the calls.
            </p>
            <div className="actions">
              <Call />
              <a className="btn btn-line" href="#check">Find your lead leak</a>
            </div>
            <p className="for">For founders, coaches and sales teams who&rsquo;d rather be talking to clients.</p>
          </div>
          <div className="duo">
            <Image className="duo-r" src="/ravinder.webp" alt="Ravinder Ahlawat" width={730} height={730} sizes="380px" priority />
            <Image className="duo-s" src="/sakshi.webp" alt="Sakshi Negi" width={730} height={730} sizes="380px" priority />
            <div className="duo-names"><span>Ravinder Ahlawat</span><span>Sakshi Negi</span></div>
          </div>
        </section>

        <section className="proof wrap" aria-label="Results in numbers">
          <dl>
            {proof.map(([n, t]) => <div key={n}><dt>{t}</dt><dd>{n}</dd></div>)}
          </dl>
        </section>

        <Process />

        <section className="results" id="results">
          <div className="wrap">
            <div className="head">
              <h2>What clients got out of it.</h2>
              <p>More of the right people watching, and more of them turning into business.</p>
            </div>
            <div className="cases">
              {cases.map((c) => (
                <article key={c.who}>
                  <p className="who">{c.who}</p>
                  <h3>{c.result}</h3>
                  <div className="bars">
                    <p className="bars-title">LinkedIn followers</p>
                    <div className="bar"><span>Before</span><div><i className="b0" style={{ "--v": c.from / c.to } as React.CSSProperties} /><b>{c.from.toLocaleString("en-US")}</b></div></div>
                    <div className="bar"><span>After</span><div><i className="b1" style={{ "--v": 1 } as React.CSSProperties} /><b>{c.toLabel}</b></div></div>
                  </div>
                  <p>{c.how}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="estate" id="real-estate">
          <div className="wrap">
            <div>
              <h2>In real estate? We bring buyers through Meta Ads.</h2>
              <p>
                Property needs a different funnel. We plan the campaign, run the ads and keep the cost of every lead
                under control.
              </p>
              <Call light>Talk about property leads</Call>
            </div>
            <dl>
              <div><dt>leads generated</dt><dd>1,000+</dd></div>
              <div><dt>or less for each lead</dt><dd>₹300</dd></div>
              <div><dt>came for a site visit</dt><dd>9%</dd></div>
              <div><dt>converted</dt><dd>1.44%</dd></div>
            </dl>
          </div>
        </section>

        <section className="check" id="check">
          <div className="wrap">
            <div>
              <h2>Where are your leads getting stuck?</h2>
              <p>
                Answer four quick questions and we&rsquo;ll show you what to fix first. No email needed.
              </p>
            </div>
            <LeadCheck />
          </div>
        </section>

        <section className="us wrap" id="us">
          <div className="head">
            <h2>You work with the two of us.</h2>
            <p>The people on your first call are the people whose name is on the work.</p>
          </div>
          <div className="people">
            <article>
              <span className="photo"><Image src="/ravinder.webp" alt="Ravinder Ahlawat" width={730} height={730} sizes="220px" /></span>
              <div>
                <h3>Ravinder Ahlawat</h3>
                <p>
                  Left everything three years ago to start over, and built this business from there. Wrote the
                  questionnaire, and will tell you straight when something flops.
                </p>
                <a href={RAVINDER} target="_blank" rel="noreferrer">Ravinder on LinkedIn</a>
              </div>
            </article>
            <article>
              <span className="photo"><Image src="/sakshi.webp" alt="Sakshi Negi" width={730} height={730} sizes="220px" /></span>
              <div>
                <h3>Sakshi Negi</h3>
                <p>
                  Knew in college that a 9 to 5 wasn&rsquo;t the plan. Believes LinkedIn is a database of
                  decision-makers and not a billboard, and once closed a client from the mountains.
                </p>
                <a href={SAKSHI} target="_blank" rel="noreferrer">Sakshi on LinkedIn</a>
              </div>
            </article>
          </div>
          <div className="reviews">
            {reviews.map(([q, by]) => (
              <figure key={by}><blockquote>{q}</blockquote><figcaption>{by}</figcaption></figure>
            ))}
          </div>
          <a className="more" href={TOPMATE} target="_blank" rel="noreferrer">Read all reviews on Topmate</a>
        </section>

        <section className="faq wrap">
          <h2>Questions people ask us first.</h2>
          <div>
            {faqs.map(([q, a], i) => (
              <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>
            ))}
          </div>
        </section>

        <section className="close">
          <div className="wrap">
            <h2>Hate lead generation? Good. That&rsquo;s our job.</h2>
            <p>Tell us what you sell and who buys it. Leave the call with a plan.</p>
            <Call light />
          </div>
        </section>
      </main>

      <footer className="wrap">
        <span>The2Freelancers</span>
        <span>
          Design concept by <a href="https://altostudio.in" target="_blank" rel="noreferrer">Alto Studio</a>. Not the
          official website of The2Freelancers.
        </span>
      </footer>
      <div className="dock"><Call>Book a free call</Call></div>
    </>
  );
}
