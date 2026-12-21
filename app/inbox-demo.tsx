"use client";

import { useState } from "react";

const views = {
  without: {
    label: "Without content",
    facts: ["Headline says “Founder”", "Last post was 8 months ago", "Nothing about how you work"],
    reply: null,
    outcome: "She has no idea who you are, so she doesn't answer.",
  },
  with: {
    label: "With content",
    facts: ["Headline says who you help", "Three useful posts this week", "Client stories she recognises"],
    reply: "Hi! I read your post about this on Tuesday. Are you free on Thursday?",
    outcome: "She already knows what you do, so she books the call.",
  },
} as const;

type View = keyof typeof views;

export function InboxDemo() {
  const [view, setView] = useState<View>("without");
  const current = views[view];

  return (
    <div className="demo" data-view={view}>
      <div className="demo-switch" role="group" aria-label="Compare the same message">
        {(Object.keys(views) as View[]).map((key) => (
          <button key={key} type="button" aria-pressed={view === key} onClick={() => setView(key)}>
            {views[key].label}
          </button>
        ))}
      </div>

      <div className="demo-body" aria-live="polite">
        <div className="demo-profile">
          <h3>What Priya sees on your profile</h3>
          <ul key={view}>
            {current.facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        </div>

        <div className="demo-chat">
          <h3>What happens in the inbox</h3>
          <p className="msg msg-out">
            Hi Priya, I saw you&rsquo;re hiring your first sales lead. Happy to share what worked for us.
          </p>
          <div className="demo-answer" key={view}>
            {current.reply ? (
              <p className="msg msg-in">{current.reply}</p>
            ) : (
              <p className="msg-seen">Seen. No reply.</p>
            )}
          </div>
          <p className="demo-outcome">{current.outcome}</p>
        </div>
      </div>
      <p className="demo-note">Illustration, not a real client chat.</p>
    </div>
  );
}
