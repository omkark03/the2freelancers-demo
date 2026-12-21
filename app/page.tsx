import Image from "next/image";
import { InboxDemo } from "./inbox-demo";

const CALL = "https://topmate.io/the2freelancers/1697039";
const TOPMATE = "https://topmate.io/the2freelancers";
const RAVINDER = "https://www.linkedin.com/in/ravinder-ahlawat1/";
const SAKSHI = "https://www.linkedin.com/in/sakshi-negi-848b3225b/";

const topics: Record<number, string> = {
  1: "What are you really selling?",
  12: "Who is your ideal client?",
  23: "Who signs off on buying it?",
  26: "What keeps them up at night?",
};

const trust = [
  ["Your profile", "Rewritten so a stranger knows who you help within seconds."],
  ["Three posts a week", "Written from your real work. Three good ones beat fifteen rushed ones."],
  ["Design", "Visuals that look like your business and not like a template."],
];

const talk = [
  ["The right people", "We find the decision-makers who match your ideal client."],
  ["Real conversations", "We connect, open the chat and keep it relevant to them."],
  ["Follow-up", "We stay on it until there is a call in your calendar or a clear no."],
];

const reviews = [
  ["Talking and discussing about my vision get me more clarity on what, how and from where to begin. Kudos to you!", "Topmate review, December 2025"],
  ["Ravinder has very good knowledge about how to write content and also good listener", "Seema, February 2026"],
  ["The VC was great, Amazing Founders & Friendly nature that's what I liked....", "Ritwik, October 2025"],
];

const faqs = [
  ["Will you promise me 100 leads in 30 days?", "No. Some months are slow and some campaigns flop. When something isn’t working we change it, and when something is, we do more of it. That is what the 90 days are for."],
  ["Why only three posts a week?", "If your ideal client sees three posts a day from you, they’ll assume you spent ten minutes on each. Posts published too close together also compete with each other for reach."],
  ["Can’t AI write my posts?", "We use AI for research and first drafts. It can’t know how you handled the client who said no last week. That story is what builds trust, so we get it from you."],
  ["Is this social media management?", "No. Posts are there to make the outreach work. We agree the scope on day one, so the time goes into prospects and conversations, not round fifteen of edits."],
];

function Call({ children = "Book a free 30-minute call" }: { children?: React.ReactNode }) {
  return (
    <a className="btn" href={CALL} target="_blank" rel="noreferrer">
      {children}
    </a>
  );
}

function Portrait({ who, priority }: { who: "ravinder" | "sakshi"; priority?: boolean }) {
  const name = who === "ravinder" ? "Ravinder Ahlawat" : "Sakshi Negi";
  return (
    <span className={`portrait portrait-${who}`}>
      <Image src={`/${who}.webp`} alt={name} width={730} height={730} sizes="340px" priority={priority} />
    </span>
  );
}

export default function Page() {
  return (
    <>
      <header className="top">
        <a className="brand" href="#top" aria-label="The2Freelancers, home">
          <Image src="/logo.png" alt="" width={56} height={56} priority />
          <span>The2Freelancers</span>
        </a>
        <nav aria-label="Main">
          <a href="#how">How it works</a>
          <a href="#results">Results</a>
          <a href="#real-estate">Real estate</a>
          <a href="#us">The two</a>
        </nav>
        <Call>Book a free call</Call>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <h1>
              Likes don&rsquo;t pay invoices. <em>Conversations do.</em>
            </h1>
            <p className="lead">
              We&rsquo;re Ravinder and Sakshi. We fix your profile, write your posts and run your outreach, so the
              right people on LinkedIn end up talking to you. It takes 90 days, start to finish.
            </p>
            <div className="hero-actions">
              <Call />
              <a className="link" href="#how">See how it works</a>
            </div>
            <p className="rating">Rated 5 out of 5 on Topmate, from 5 ratings</p>
          </div>

          <div className="pair">
            <figure className="pair-r">
              <Portrait who="ravinder" priority />
              <blockquote>50,000 views can bring you less business than 500.</blockquote>
            </figure>
            <figure className="pair-s">
              <Portrait who="sakshi" priority />
              <blockquote>LinkedIn isn&rsquo;t a billboard. It&rsquo;s a database of decision-makers.</blockquote>
            </figure>
          </div>
        </section>

        <section className="same" id="how">
          <div className="head">
            <h2>Same message. Same person. Different answer.</h2>
            <p>
              Before anyone replies to you, they look at your profile. What they find there decides whether they write
              back.
            </p>
          </div>
          <InboxDemo />
        </section>

        <section className="hate">
          <div className="hate-copy">
            <h2>Every client hates our questionnaire.</h2>
            <p>
              It has almost 40 questions. Some clients finish it in a day, and some take a week. We send it anyway,
              because you know your business and we know what to ask.
            </p>
            <div className="said">
              <figure>
                <figcaption>At the start</figcaption>
                <blockquote>&ldquo;Ravinder, I hate this. Why are you doing this to me?&rdquo;</blockquote>
              </figure>
              <figure>
                <figcaption>By the end</figcaption>
                <blockquote>&ldquo;This helped me figure out what I actually want to do.&rdquo;</blockquote>
              </figure>
            </div>
            <p className="fine">What clients tell Ravinder, from more than 20 of them so far.</p>
          </div>
          <ol className="forty" aria-label="The questionnaire, about 40 questions">
            {Array.from({ length: 40 }, (_, i) => i + 1).map((n) => (
              <li key={n} className={topics[n] ? "asked" : undefined}>
                <span>{n}</span>
                {topics[n] && <strong>{topics[n]}</strong>}
              </li>
            ))}
          </ol>
        </section>

        <section className="work">
          <div className="head">
            <h2>Then we do two jobs at once.</h2>
            <p>One makes people trust you. The other gets them talking. Most people on LinkedIn only do one.</p>
          </div>
          <div className="jobs">
            <article className="job job-blue">
              <h3>Get you trusted</h3>
              <dl>
                {trust.map(([t, d]) => (
                  <div key={t}><dt>{t}</dt><dd>{d}</dd></div>
                ))}
              </dl>
            </article>
            <article className="job job-red">
              <h3>Get you talking</h3>
              <dl>
                {talk.map(([t, d]) => (
                  <div key={t}><dt>{t}</dt><dd>{d}</dd></div>
                ))}
              </dl>
            </article>
          </div>
        </section>

        <section className="results" id="results">
          <h2>What that did for two of our clients.</h2>
          <div className="grew">
            <p className="nums"><span>4,200 to</span> <b>12,000+</b></p>
            <p>
              <strong>A woman entrepreneur</strong> grew her LinkedIn following with better writing, better design and
              a clear plan. Her conversions doubled.
            </p>
          </div>
          <div className="grew">
            <p className="nums"><span>1,200 to</span> <b>6,700</b></p>
            <p>
              <strong>A luxury jewellery brand</strong> grew its followers in one year with consistent posts and
              thoughtful design.
            </p>
          </div>
        </section>

        <section className="estate" id="real-estate">
          <div>
            <h2>Selling property? We do that with Meta Ads.</h2>
            <p>
              Homes sell differently from services, so we build a different funnel. We plan the campaign, run the ads and
              keep the cost of every lead under control.
            </p>
            <Call>Talk to us about property leads</Call>
          </div>
          <dl>
            <div><dt>leads for real estate clients</dt><dd>1,000+</dd></div>
            <div><dt>cost per lead</dt><dd>Under ₹300</dd></div>
            <div><dt>of leads came for a site visit</dt><dd>9%</dd></div>
            <div><dt>of leads converted</dt><dd>1.44%</dd></div>
          </dl>
        </section>

        <section className="us" id="us">
          <h2>There really are two of us.</h2>
          <div className="people">
            <article>
              <Portrait who="ravinder" />
              <div>
                <h3>Ravinder Ahlawat</h3>
                <p className="place">Rohtak, Haryana</p>
                <p>
                  Three years ago Ravinder left everything to start over. Ask about the questionnaire everybody hates,
                  or about a campaign that flopped. You&rsquo;ll get a straight answer.
                </p>
                <blockquote>&ldquo;Let the work do the talking.&rdquo;</blockquote>
                <a className="link" href={RAVINDER} target="_blank" rel="noreferrer">Ravinder on LinkedIn</a>
              </div>
            </article>
            <article>
              <Portrait who="sakshi" />
              <div>
                <h3>Sakshi Negi</h3>
                <p className="place">Dehradun, Uttarakhand</p>
                <p>
                  Sakshi knew in college that a 9 to 5 wasn&rsquo;t the plan. She keeps the scope clear and the
                  follow-ups going, and once closed a client while working from the mountains.
                </p>
                <blockquote>&ldquo;Conversations create clients.&rdquo;</blockquote>
                <a className="link" href={SAKSHI} target="_blank" rel="noreferrer">Sakshi on LinkedIn</a>
              </div>
            </article>
          </div>
          <div className="reviews">
            {reviews.map(([q, by]) => (
              <figure key={by}>
                <blockquote>{q}</blockquote>
                <figcaption>{by}</figcaption>
              </figure>
            ))}
          </div>
          <a className="link" href={TOPMATE} target="_blank" rel="noreferrer">Read all the reviews on Topmate</a>
        </section>

        <section className="faq">
          <h2>Fair questions, straight answers.</h2>
          <div>
            {faqs.map(([q, a], i) => (
              <details key={q} open={i === 0}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="close">
          <h2>Hate lead generation? Good. That&rsquo;s the part we do.</h2>
          <p>Tell us what you sell and who buys it. The call is free, takes 30 minutes and happens on video.</p>
          <Call />
        </section>
      </main>

      <footer>
        <span>The2Freelancers</span>
        <span className="concept">
          Design concept by <a href="https://altostudio.in" target="_blank" rel="noreferrer">Alto Studio</a>. Not the
          official website of The2Freelancers.
        </span>
      </footer>
    </>
  );
}
