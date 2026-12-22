import Image from "next/image";
import { CalendarCheck, Clock, VideoCamera } from "@phosphor-icons/react/dist/ssr";
import { Arrow } from "@/components/ui/Arrow";
import { ext, links } from "@/content/site";

/** Full-screen finish: moving light, the founders, and the one thing to do next. */
export function Closing() {
  return (
    <section className="closing on-dark grain">
      <div aria-hidden className="closing-light"><i /><i /><i /></div>
      <div className="container-site closing-grid">
        <div className="closing-copy">
          <h2 data-anim="rise">
            <span>Hate lead generation?</span>
            <span className="shine">Good. That&rsquo;s our job.</span>
          </h2>
          <p data-anim="fade">Tell us what you sell and who buys it. You leave the call with a plan.</p>
          <a href={links.call} {...ext} className="closing-cta cta-win">Book a free 30-minute call <Arrow className="size-5" /></a>
        </div>

        <div className="stage closing-stage">
          <div aria-hidden className="layer">
            <div className="orb orb-win" />
            <div className="halo halo-1"><i /></div>
            <div className="halo halo-2"><i /><i /></div>
          </div>
          <div className="layer duo-layer">
            <Image className="duo-r" src="/ravinder.webp" alt="Ravinder Ahlawat" width={730} height={730} sizes="(min-width: 1000px) 520px, 80vw" />
            <Image className="duo-s" src="/sakshi.webp" alt="Sakshi Negi" width={730} height={730} sizes="(min-width: 1000px) 420px, 70vw" />
          </div>
          <div className="ticket">
            <p className="ticket-top"><CalendarCheck weight="fill" aria-hidden /><b>Your discovery call</b><em>Free</em></p>
            <ul>
              <li><Clock aria-hidden />30 minutes</li>
              <li><VideoCamera aria-hidden />On video</li>
            </ul>
            <ol>{["What you sell", "Who buys it", "Where leads get stuck"].map((t) => <li key={t}>{t}</li>)}</ol>
          </div>
        </div>
      </div>
    </section>
  );
}
