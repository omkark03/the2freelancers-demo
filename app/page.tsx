const topmate = "https://topmate.io/the2freelancers";
const linkedinRavinder = "https://www.linkedin.com/in/ravinder-ahlawat1/";
const linkedinSakshi = "https://www.linkedin.com/in/sakshi-negi-848b3225b/";

const outcomes = [
  { value: "4.2k → 12k+", label: "followers for a woman entrepreneur", note: "Conversions doubled" },
  { value: "1.3k → 6.7k", label: "followers for a premium jewellery brand", note: "Grown over one year" },
  { value: "< ₹300", label: "cost per real estate lead", note: "Campaign results shared by the team" },
];

const services = [
  { n: "01", eyebrow: "LINKEDIN · ORGANIC", title: "Make LinkedIn work like a pipeline.", body: "Build a clear point of view, reach the right prospects, and turn the conversations you start into real opportunities.", chips: ["Positioning", "Content", "Profile", "Prospecting", "Outreach"] },
  { n: "02", eyebrow: "REAL ESTATE · PAID", title: "Bring better-fit buyers into view.", body: "Run Meta Ads and lead funnels designed to attract qualified enquiries and keep campaign costs in focus.", chips: ["Meta Ads", "Funnel strategy", "Lead capture", "Optimization"] },
];
const journey = [
  ["01", "Get clear", "Define your offer, ideal customer, and what a qualified lead looks like."],
  ["02", "Build the system", "Bring positioning, content, outreach, or paid campaigns together around that goal."],
  ["03", "Keep improving", "Learn from responses and campaign data, then refine what happens next."],
];
const faq = [
  ["Who do you work with?", "The team works with founders and sales professionals on LinkedIn lead generation, and with real estate businesses on Meta Ads lead funnels."],
  ["Can you guarantee a set number of leads?", "No. Results depend on your offer, market, audience, and follow-up. The work is focused on building and improving a repeatable process."],
  ["What happens on a discovery call?", "You can share what you sell, who you want to reach, and what you have tried so far. The call is free and helps clarify a useful next step."],
];

export default function Home() {
  return <>
    <header className="site-header"><a className="wordmark" href="#top" aria-label="The2Freelancers home"><span className="mark-icon">2<span>F</span></span><span>the2<span className="word-dot">.</span>freelancers</span></a><nav><a href="#services">Services</a><a href="#results">Results</a><a href="#team">The team</a></nav><a className="header-cta" href={topmate}>Let’s talk <span>↗</span></a></header>
    <main id="top">
      <section className="hero-section">
        <div className="hero-glow glow-a"/><div className="hero-glow glow-b"/>
        <div className="hero-inner">
          <p className="hero-label"><span className="live-dot"/> LINKEDIN LEAD GENERATION · REAL ESTATE GROWTH</p>
          <h1>Get in front of<br/>the <span>right people.</span></h1>
          <p className="hero-sub">Then give them a reason to start a conversation.</p>
          <p className="hero-copy">The2Freelancers builds practical lead generation systems for founders, sales teams, and real estate businesses.</p>
          <div className="hero-actions"><a className="primary-cta" href={topmate}>Book a free discovery call <span>↗</span></a><a className="quiet-link" href="#services">See how we help <span>↓</span></a></div>
          <div className="hero-social-proof"><div className="avatar-stack"><span>R</span><span>S</span></div><span>Strategy and execution from the people doing the work.</span></div>
        </div>
        <div className="hero-dashboard" aria-label="Illustrated lead pipeline dashboard">
          <div className="dash-top"><div><span className="dash-eyebrow">YOUR GROWTH SYSTEM</span><strong>Pipeline overview</strong></div><span className="dash-menu">•••</span></div>
          <div className="dash-number"><div><span>Qualified conversations</span><strong>Moving forward<span className="dash-spark">↗</span></strong></div><span className="dash-pill"><i/> IN MOTION</span></div>
          <div className="mini-chart"><div className="chart-guides"><i/><i/><i/></div><svg viewBox="0 0 520 155" role="img" aria-label="Illustrative upward pipeline trend"><defs><linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1b9bff" stopOpacity=".34"/><stop offset="1" stopColor="#1b9bff" stopOpacity="0"/></linearGradient></defs><path className="chart-area" d="M0 130 C45 127 68 104 102 111 S167 93 207 98 S272 62 310 73 S376 49 414 57 S477 21 520 18 V155 H0Z"/><path className="chart-line" d="M0 130 C45 127 68 104 102 111 S167 93 207 98 S272 62 310 73 S376 49 414 57 S477 21 520 18"/><circle cx="520" cy="18" r="6"/></svg><div className="chart-months"><span>PLAN</span><span>POSITION</span><span>REACH</span><span>CONVERT</span></div></div>
          <div className="pipeline-flow"><span className="flow-node done">01</span><i/><span className="flow-node done">02</span><i/><span className="flow-node active">03</span><i/><span className="flow-node">04</span><div className="flow-labels"><span>Position</span><span>Connect</span><span>Converse</span><span>Convert</span></div></div>
          <div className="dash-foot"><span><b/> BUILT AROUND YOUR OFFER</span><span>NOT VANITY METRICS</span></div>
          <div className="float-note"><span className="note-icon">✳</span><span><small>THE FOCUS</small><b>Right-fit leads</b></span><span className="note-arrow">↗</span></div>
        </div>
        <div className="hero-bottom"><span>Organic LinkedIn</span><b>+</b><span>Paid lead funnels</span><b>+</b><span>Human follow-through</span><span className="scroll-hint">SCROLL TO EXPLORE ↓</span></div>
      </section>
      <section className="intro-band reveal"><div className="section-kicker">THE OPPORTUNITY</div><h2>Likes are nice.<br/><em>Conversations grow business.</em></h2><p>LinkedIn is full of potential buyers. A focused message and a consistent process help you reach the right ones and turn attention into action.</p></section>
      <section className="services-section" id="services"><div className="section-heading reveal"><div><p className="section-kicker">WHAT WE DO</p><h2>Two ways to build<br/>your next opportunity.</h2></div><p>Choose the channel that fits your business. We bring the strategy and the day-to-day work together.</p></div><div className="service-list">{services.map((s) => <article className="service-panel reveal" key={s.n}><div className="service-index">{s.n}<span> / 0{services.length}</span></div><div className="service-body"><p className="service-eyebrow">{s.eyebrow}</p><h3>{s.title}</h3><p className="service-copy">{s.body}</p><div className="chips">{s.chips.map((c)=><span key={c}>{c}</span>)}</div><a href={topmate} className="service-link">Explore this service <span>↗</span></a></div><div className="service-art" aria-hidden="true"><div className="art-orbit orbit-1"/><div className="art-orbit orbit-2"/><div className="art-core">{s.n === "01" ? "in" : "↗"}</div><span className="art-tag tag-top">{s.n === "01" ? "YOUR VOICE" : "RIGHT AUDIENCE"}</span><span className="art-tag tag-bottom">{s.n === "01" ? "RIGHT PEOPLE" : "REAL ENQUIRIES"}</span><i className="art-star">✳</i></div></article>)}</div></section>
      <section className="results-section" id="results"><div className="results-intro reveal"><p className="section-kicker">WORK THAT MOVES THE NEEDLE</p><h2>Make the numbers<br/><span>mean something.</span></h2><p>Selected outcomes shared by The2Freelancers. Every business starts from a different place.</p><a className="outline-cta" href={topmate}>Talk about your goals <span>↗</span></a></div><div className="result-cards">{outcomes.map((item,i)=><article className={`result-card result-${i+1} reveal`} key={item.value}><span className="result-number">0{i+1} / CLIENT OUTCOME</span><strong>{item.value}</strong><p>{item.label}</p><div className="result-divider"/><span className="result-note"><i/> {item.note}</span><div className="result-decoration"/></article>)}</div><p className="disclaimer">Performance examples are reported by The2Freelancers on Topmate. Results vary with offer, audience, market, and execution.</p></section>
      <section className="journey-section"><div className="journey-heading reveal"><p className="section-kicker">A SIMPLE, SHARED PROCESS</p><h2>From first impression<br/>to next conversation.</h2><p>Work in a clear sequence. Keep learning at every step.</p></div><div className="journey-steps">{journey.map(([n,title,body])=><article className="journey-step reveal" key={n}><div className="journey-marker"><span>{n}</span><i/></div><div><p className="step-label">STEP {n}</p><h3>{title}</h3><p>{body}</p></div></article>)}</div><div className="journey-outcome reveal"><span className="outcome-icon">↗</span><div><small>THE GOAL</small><strong>Relevant business conversations.</strong></div></div></section>
      <section className="team-section" id="team"><div className="team-visual reveal"><div className="team-initials"><span>R</span><span>S</span></div><div className="team-orbit"/><span className="team-label">CONTENT · DESIGN · LEAD GEN</span><div className="team-card"><span className="team-card-icon">✳</span><span><small>SMALL TEAM</small><b>Close to the work</b></span></div></div><div className="team-copy reveal"><p className="section-kicker">THE PEOPLE BEHIND THE WORK</p><h2>Good growth starts with a real conversation.</h2><p>Ravinder Ahlawat and Sakshi Negi bring content, design, and lead generation together at The2Freelancers.</p><div className="team-links"><a href={linkedinRavinder}>Meet Ravinder <span>↗</span></a><a href={linkedinSakshi}>Meet Sakshi <span>↗</span></a></div><blockquote>“Talking and discussing about my vision got me more clarity on what, how and from where to begin.”<cite>— Client feedback shared on Topmate</cite></blockquote></div></section>
      <section className="faq-section"><div className="faq-heading reveal"><p className="section-kicker">GOOD QUESTIONS</p><h2>Before we get started.</h2></div><div className="faq-list">{faq.map(([q,a],i)=><details className="reveal" key={q}><summary><span>0{i+1}</span>{q}<b>+</b></summary><p>{a}</p></details>)}</div></section>
      <section className="closing-section"><div className="closing-orb"/><div className="closing-content reveal"><p className="section-kicker">YOUR NEXT STEP</p><h2>Let’s build a better<br/><span>way to grow.</span></h2><p>Tell us who you want to reach. We’ll talk through a practical path to get there.</p><a href={topmate} className="primary-cta">Book a free discovery call <span>↗</span></a><small>FREE · 30 MIN · NO PRESSURE</small></div><div className="closing-stamp">THE<br/>2F<br/><span>✳</span></div></section>
    </main>
    <footer className="site-footer"><a className="wordmark" href="#top"><span className="mark-icon">2<span>F</span></span><span>the2<span className="word-dot">.</span>freelancers</span></a><span>LinkedIn lead generation · Real estate lead funnels</span><div><a href={linkedinRavinder}>LinkedIn</a><a href={topmate}>Book a call ↗</a></div><small>© The2Freelancers</small></footer>
  </>;
}
