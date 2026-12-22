import { Clock, VideoCamera } from "@phosphor-icons/react/dist/ssr";
import { Arrow } from "@/components/ui/Arrow";
import { Pen } from "@/components/ui/Pen";
import { ext, links } from "@/content/site";
import { Duo } from "./Duo";

/** Full-screen finish: the founders, and the one thing to do next. */
export function Closing() {
  return (
    <section className="closing on-dark">
      <div className="container-site closing-grid">
        <div className="closing-copy">
          <h2 data-anim="rise">
            <span>Hate lead generation?</span>
            <span>Good. That&rsquo;s <Pen mark="under">our job.</Pen></span>
          </h2>
          <p data-anim="fade">Tell us what you sell and who buys it. You leave the call with a plan.</p>
          <a href={links.call} {...ext} className="closing-cta cta-win">Book a free 30-minute call <Arrow className="size-5" /></a>
        </div>

        <div className="stage closing-stage">
          <Duo />
          <div className="ticket">
            <p className="ticket-top"><b>Your discovery call</b><em>Free</em></p>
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
