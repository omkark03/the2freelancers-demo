import type { CSSProperties } from "react";
import { Arrow } from "@/components/ui/Arrow";
import { Stars } from "@/components/ui/Stars";
import { ext, links } from "@/content/site";

const reviews = [
  ["Talking and discussing about my vision get me more clarity on what, how and from where to begin. Kudos to you!", "Topmate review", "December 2025"],
  ["Ravinder has very good knowledge about how to write content and also good listener", "Seema", "February 2026"],
  ["The VC was great, Amazing Founders & Friendly nature that’s what I liked....", "Ritwik", "October 2025"],
];

/** Slow wall of real Topmate reviews. The second set only fills the loop, so it is hidden from screen readers. */
export function Reviews() {
  return (
    <div className="wall">
      <div className="wall-track">
        {[0, 1].map((set) => (
          <div key={set} className="wall-set" aria-hidden={set === 1 || undefined} inert={set === 1}>
            {reviews.map(([q, by, date], i) => (
              <figure key={by} className="review" style={{ "--i": i } as CSSProperties}>
                <Stars />
                <blockquote>{q}</blockquote>
                <figcaption><i aria-hidden>{by[0]}</i><span><b>{by}</b>{date}</span></figcaption>
              </figure>
            ))}
            <a href={links.topmate} {...ext} className="review review-all">
              <b>5 / 5</b><span>on Topmate, from 5 ratings</span><em>Read them all <Arrow /></em>
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
