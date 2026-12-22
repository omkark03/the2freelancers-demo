"use client";

import { useState } from "react";
import { Arrow } from "@/components/ui/Arrow";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Funnel } from "./Funnel";
import { ext, links } from "@/content/site";

const questions = [
  {
    ask: "Can a stranger tell who you help from your LinkedIn headline?",
    leak: "Your profile",
    fix: "Visitors can’t tell if you’re for them, so they leave. We’d start with your headline and about section.",
  },
  {
    ask: "Did you post something useful in the last seven days?",
    leak: "Your content",
    fix: "People who look you up find nothing recent to trust. Three good posts a week fixes that.",
  },
  {
    ask: "Do you message new people who fit your ideal client every week?",
    leak: "Your outreach",
    fix: "You’re waiting to be discovered. We’d build a list of the right people and start talking to them.",
  },
  {
    ask: "Do you follow up when someone goes quiet?",
    leak: "Your follow-up",
    fix: "Warm leads are going cold in your inbox. A simple follow-up routine brings some of them back.",
  },
];

export function LeadCheck() {
  const [answers, setAnswers] = useState<boolean[]>([]);
  const step = answers.length;
  const done = step === questions.length;
  const leaks = questions.filter((_, i) => answers[i] === false);

  return (
    <div className="check">
    <Funnel answers={answers} />
    <div className="check-card" aria-live="polite">
      {!done ? (
        <>
          <div className="flex min-h-6 items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-3">Question {step + 1} of {questions.length}</span>
            {step > 0 && (
              <button type="button" onClick={() => setAnswers(answers.slice(0, -1))} className="cursor-pointer text-small font-semibold text-accent-text underline underline-offset-4">Back</button>
            )}
          </div>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-bg-alt">
            <div className="h-full rounded-full bg-[linear-gradient(90deg,#46a6db,#0f5a87)] transition-[width] duration-500" style={{ width: `${((step + 1) / questions.length) * 100}%` }} />
          </div>
          <h3 key={step} className="check-q mt-8 font-display text-[clamp(1.3rem,2vw,1.7rem)] font-semibold leading-tight tracking-[-0.02em]">{questions[step].ask}</h3>
          <div className="mt-auto grid gap-3 pt-8 sm:grid-cols-2">
            <Button variant="secondary" size="lg" onClick={() => setAnswers([...answers, true])}>Yes</Button>
            <Button variant="secondary" size="lg" onClick={() => setAnswers([...answers, false])}>No, not really</Button>
          </div>
        </>
      ) : (
        <>
          <h3 className="font-display text-[clamp(1.3rem,2vw,1.7rem)] font-semibold leading-tight tracking-[-0.02em]">
            {leaks.length === 0
              ? "Your basics are in place."
              : `You’re losing leads in ${["", "one place", "two places", "three places", "four places"][leaks.length]}.`}
          </h3>
          {leaks.length === 0 ? (
            <p className="mt-4 text-body text-ink-2">If leads are still slow, the problem is probably positioning. That’s what our questionnaire is for.</p>
          ) : (
            <dl className="mt-5 divide-y divide-line border-y border-line">
              {leaks.map((l) => (
                <div key={l.leak} className="py-3.5"><dt className="font-semibold">{l.leak}</dt><dd className="mt-0.5 text-small text-ink-2">{l.fix}</dd></div>
              ))}
            </dl>
          )}
          <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-6">
            <ButtonLink href={links.call} {...ext}>Fix this on a free call <Arrow /></ButtonLink>
            <button type="button" onClick={() => setAnswers([])} className="min-h-11 cursor-pointer text-small font-semibold text-accent-text underline underline-offset-4">Start again</button>
          </div>
        </>
      )}
    </div>
    </div>
  );
}
