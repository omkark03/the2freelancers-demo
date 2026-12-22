import Image from "next/image";
import { ArrowUp, LinkedinLogo, MapPin, VideoCamera } from "@phosphor-icons/react/dist/ssr";
import { ButtonLink } from "@/components/ui/Button";
import { Arrow } from "@/components/ui/Arrow";
import { T } from "@/components/ui/T";
import { ext, links, nav } from "@/content/site";
import { Logo } from "./SiteHeader";

const columns = [
  { title: "On this page", links: nav },
  {
    title: "What we do",
    links: [
      { label: "LinkedIn lead generation", href: "#how" },
      { label: "Real estate leads", href: "#real-estate" },
      { label: "Free lead check", href: "#check" },
    ],
  },
  {
    title: "Find us",
    links: [
      { label: "Ravinder on LinkedIn", href: links.ravinder },
      { label: "Sakshi on LinkedIn", href: links.sakshi },
      { label: "Reviews on Topmate", href: links.topmate },
    ],
  },
];

const word = { fontSize: 133, fontWeight: 700, letterSpacing: "-0.045em" } as const;

/** Footer: big call to action, link columns + contact, founders row, giant wordmark, bottom bar. */
export function SiteFooter() {
  return (
    <footer className="relative isolate overflow-hidden bg-bg">
      <div className="on-dark bg-brand text-white">
        <div className="container-site grid gap-x-10 lg:grid-cols-[1.25fr_1fr]">
          <div className="self-center pb-4 pt-16 lg:py-24">
            <h2 data-anim="rise" className="font-display text-h1 font-semibold">
              <span className="block">Hate lead generation?</span>
              <span className="block"><T>{"{{Good. That’s our job.}}"}</T></span>
            </h2>
            <p data-anim="fade" className="mt-6 max-w-xl text-lead text-white/90">Tell us what you sell and who buys it. Thirty minutes on video, free, and you leave with a plan.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={links.call} {...ext} variant="inverse" size="lg">Book a free 30-minute call <Arrow /></ButtonLink>
            </div>
          </div>
          <div className="close-duo">
            <Image src="/ravinder.webp" alt="Ravinder Ahlawat" width={730} height={730} sizes="420px" />
            <Image src="/sakshi.webp" alt="Sakshi Negi" width={730} height={730} sizes="380px" />
          </div>
        </div>
      </div>

      <div className="container-site">
        <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 sm:mt-20 sm:gap-12 lg:grid-cols-[1fr_1.25fr_1.1fr_1.2fr]">
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <p className="text-small font-semibold sm:text-body">{col.title}</p>
              <ul className="mt-4 grid gap-2.5 sm:mt-5 sm:gap-3.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} {...(l.href.startsWith("#") ? {} : ext)} className="text-small text-ink-2 transition-colors hover:text-ink sm:text-body">{l.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div>
            <p className="text-small font-semibold sm:text-body">Where we are</p>
            <ul className="mt-4 grid gap-2.5 text-small text-ink-2 sm:mt-5 sm:gap-3.5 sm:text-body">
              <li className="flex gap-2.5"><MapPin aria-hidden className="mt-1 size-4 shrink-0 text-ink-3" />Rohtak, Haryana</li>
              <li className="flex gap-2.5"><MapPin aria-hidden className="mt-1 size-4 shrink-0 text-ink-3" />Dehradun, Uttarakhand</li>
              <li className="flex gap-2.5"><VideoCamera aria-hidden className="mt-1 size-4 shrink-0 text-ink-3" />Calls on video</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-6 border-t border-ink/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-5">
            <Logo size={52} />
            <p className="max-w-xs text-small text-ink-2">Qualified leads in your LinkedIn inbox, within 90 days.</p>
          </div>
          <ul aria-label="LinkedIn profiles" className="flex flex-wrap gap-2">
            {([["Ravinder", links.ravinder], ["Sakshi", links.sakshi]] as const).map(([name, href]) => (
              <li key={name}>
                <a href={href} {...ext} aria-label={`${name} on LinkedIn`} className="flex h-11 items-center gap-2 rounded-full border border-line bg-surface/70 pl-3.5 pr-5 text-small font-semibold transition-colors hover:border-accent hover:text-accent-text">
                  <LinkedinLogo aria-hidden className="size-5" />{name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Giant wordmark, stretched edge to edge */}
      <div data-anim="wordmark" className="wordmark-rise relative mt-14 px-[clamp(14px,2.2vw,36px)] sm:mt-20">
        <svg aria-hidden viewBox="0 0 1000 100" className="block h-auto w-full select-none overflow-visible">
          <defs>
            <linearGradient id="footer-wordmark" x1="0" x2="1000" y1="0" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="var(--accent)" />
              <stop offset="1" stopColor="var(--accent)" />
            </linearGradient>
            <linearGradient id="footer-sheen" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0.3" stopColor="var(--glow)" stopOpacity="0" />
              <stop offset="0.5" stopColor="var(--glow)" stopOpacity="0.95" />
              <stop offset="0.7" stopColor="var(--glow)" stopOpacity="0" />
            </linearGradient>
            <clipPath id="footer-wordmark-clip">
              <text x="0" y="96" textLength="1000" lengthAdjust="spacingAndGlyphs" className="font-display" style={word}>The2Freelancers</text>
            </clipPath>
          </defs>
          <text x="0" y="96" textLength="1000" lengthAdjust="spacingAndGlyphs" fill="url(#footer-wordmark)" className="font-display" style={word}>The2Freelancers</text>
          <g clipPath="url(#footer-wordmark-clip)">
            <rect className="wordmark-sheen" x="0" y="0" width="420" height="110" fill="url(#footer-sheen)" />
          </g>
        </svg>
      </div>

      <div className="px-[clamp(14px,2.2vw,36px)]">
        <div className="mt-5 flex items-center justify-between gap-4 border-t border-ink/10 py-5 text-tiny text-ink-2 sm:mt-8">
          <p>
            Concept by{" "}
            <a href={links.knotag} {...ext} className="font-semibold text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink">Knotag</a>. Not the official
            website of The2Freelancers.
          </p>
          <a href="#top" aria-label="Back to top" title="Back to top" className="grid size-9 shrink-0 place-items-center rounded-full border border-ink/15 transition-colors hover:border-accent hover:text-accent-text">
            <ArrowUp aria-hidden className="size-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
